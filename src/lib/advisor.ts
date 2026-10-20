export type ChatMessage = { role: 'user' | 'assistant'; content: string };
type AdvisorOptions = { apiKey?: string; model: string; instructions: string; fetcher?: typeof fetch };
const MAX_BODY_BYTES = 16_384;
const requests = new Map<string, { count: number; expires: number }>();

function reply(error: string, status: number, headers: Record<string, string> = {}) {
  return Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function readMessages(request: Request): Promise<ChatMessage[]> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('empty');
  let size = 0;
  let raw = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error('large');
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } finally {
    reader.releaseLock();
  }
  const body: unknown = JSON.parse(raw);
  if (!body || typeof body !== 'object' || !('messages' in body) || !Array.isArray(body.messages)) throw new Error('messages');
  const messages = body.messages;
  if (!messages.length || messages.length > 11 || messages.length % 2 !== 1) throw new Error('history');
  let characters = 0;
  for (const [index, message] of messages.entries()) {
    if (!message || typeof message !== 'object' || message.role !== (index % 2 === 0 ? 'user' : 'assistant') || typeof message.content !== 'string' || !message.content.trim() || message.content.length > 2000) throw new Error('message');
    characters += message.content.length;
  }
  if (characters > 10_000) throw new Error('large');
  return messages.map(({ role, content }) => ({ role, content: content.trim() }));
}

export async function handleAdvisorRequest(request: Request, options: AdvisorOptions) {
  const origin = request.headers.get('origin');
  const expectedOrigin = new URL(request.url);
  // Next.js puede usar localhost en la URL interna aunque el navegador
  // acceda por 127.0.0.1. Host conserva el destino de la petición pública.
  const host = request.headers.get('host');
  if (host) expectedOrigin.host = host;
  if (origin && origin !== expectedOrigin.origin) return reply('Solicitud no permitida.', 403);
  if (!request.headers.get('content-type')?.includes('application/json')) return reply('Envía tu consulta en formato JSON.', 415);
  let messages: ChatMessage[];
  try {
    messages = await readMessages(request);
  } catch {
    return reply('La consulta no es válida. Usa mensajes breves y vuelve a intentarlo.', 400);
  }
  if (!options.apiKey) return reply('El asesor de IA todavía no está disponible. Puedes explorar nuestros estilos o solicitar tu visita.', 503);

  // Protección básica por instancia. En un despliegue con varias instancias,
  // complementar con un límite compartido o el firewall del proveedor.
  const now = Date.now();
  for (const [key, record] of requests) if (record.expires <= now) requests.delete(key);
  const identity = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const record = requests.get(identity) || { count: 0, expires: now + 60_000 };
  if (record.count >= 8 || (!requests.has(identity) && requests.size >= 1000)) return reply('Has enviado varias consultas. Espera un minuto para continuar.', 429, { 'Retry-After': '60' });
  record.count++;
  requests.set(identity, record);

  try {
    const response = await (options.fetcher || fetch)('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${options.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: options.model, instructions: options.instructions, input: messages, max_output_tokens: 900, reasoning: { effort: 'low' }, store: false }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(25_000)]),
      cache: 'no-store',
    });
    if (!response.ok) {
      console.error('Asesor IA: proveedor no disponible', { status: response.status });
      return reply('El asesor no puede responder en este momento. Inténtalo en unos minutos.', response.status === 429 ? 429 : 502);
    }
    const result: { status?: string; output?: { type: string; content?: { type: string; text?: string }[] }[] } = await response.json();
    const text = result.output?.filter((item) => item.type === 'message').flatMap((item) => item.content || []).filter((item) => item.type === 'output_text').map((item) => item.text || '').join('\n').trim();
    if (!text || result.status === 'incomplete' || result.status === 'failed') return reply('No se pudo completar la respuesta. Prueba con una pregunta más breve.', 502);
    return Response.json({ message: text }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return reply('La respuesta tardó más de lo esperado. Vuelve a intentarlo.', 504);
  }
}
