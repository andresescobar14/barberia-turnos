# Implementar y activar la IA de NÓRDEN, paso a paso

El proyecto ya incluye la integración. Lo que falta para generar respuestas reales es configurar una clave de OpenAI con acceso al modelo y facturación disponible. No se ha entrenado un modelo desde cero: se utiliza un modelo existente mediante una API.

## 1. Entender el recorrido

```text
Visitante escribe en el chat
       ↓ POST /api/asesor (mensaje + conversación reciente)
Servidor Next.js valida la consulta y añade el catálogo
       ↓ POST https://api.openai.com/v1/responses
Modelo de OpenAI genera la orientación
       ↓ JSON { message: ... }
El chat muestra la respuesta
```

El navegador nunca recibe `OPENAI_API_KEY`. El servidor añade las instrucciones de la barbería; el cliente no puede enviar un rol system o developer.

## 2. Crear tu clave

1. Entra en [OpenAI Platform](https://platform.openai.com/).
2. Selecciona o crea un proyecto para la barbería.
3. Configura la facturación de la API y revisa los controles de uso de ese proyecto. El consumo se cobra según el modelo y los tokens; consulta los importes vigentes en [precios oficiales](https://developers.openai.com/api/docs/pricing).
4. Abre la sección API keys y crea una clave para el proyecto.
5. Guárdala directamente en `.env.local` o en las variables del hosting. No la pegues en el código, GitHub, una captura ni un mensaje del chat.

## 3. Configurar el entorno local

En la raíz del proyecto, añade estas líneas a tu `.env.local` existente, conservando los valores de Supabase:

```dotenv
OPENAI_API_KEY=tu_clave_privada
OPENAI_MODEL=gpt-5.6-terra
```

No uses el prefijo `NEXT_PUBLIC_` en la clave de OpenAI: ese prefijo expondría el valor al navegador. `.env.local` está ignorado por Git. `.env.example` solo contiene nombres y valores vacíos.

El modelo elegido es [GPT-5.6 Terra](https://developers.openai.com/api/docs/models/gpt-5.6-terra), compatible con Responses y configurado con razonamiento bajo. Puedes cambiar `OPENAI_MODEL` por otro modelo compatible con Responses, `reasoning.effort: low` y acceso en tu proyecto. Si el modelo usa parámetros distintos, adapta el cuerpo de la petición en `src/lib/advisor.ts`.

## 4. Reiniciar y conversar

```powershell
npm run dev
```

Si el servidor ya estaba abierto, detenlo y vuelve a iniciarlo para cargar las variables. Abre http://localhost:3000/#asesor y prueba:

- «Tengo cabello ondulado y quiero peinarme en cinco minutos. ¿Qué me recomiendas?»
- «¿Qué incluye Corte + Barba + Toalla?»
- «¿Puedes reservarme mañana?» → debe indicarte el formulario y aclarar que no confirma disponibilidad.

El saludo y las sugerencias iniciales son contenido estático. Las respuestas posteriores vienen del modelo; no hay respuestas simuladas presentadas como IA.

## 5. Entender cada archivo

### La interfaz: `src/components/style-advisor.tsx`

Mantiene los mensajes en memoria mientras la página está abierta, muestra la espera y envía los últimos cinco intercambios junto a la nueva pregunta. Si ocurre un error, recupera el texto para que puedas reintentarlo. La conversación no se escribe en Supabase ni en almacenamiento local.

### La ruta privada: `src/app/api/asesor/route.ts`

Lee las variables del servidor y crea las instrucciones del asesor. Incluye el catálogo de `src/lib/catalog.ts`, por lo que no tienes que mantener dos listas de precios.

El asesor orienta sobre cortes, barba y cuidados. No analiza fotos, consulta la agenda, solicita datos personales, crea reservas ni confirma horarios. Los precios y servicios vienen del catálogo; ubicación, horarios y empleados no se inventan.

### La llamada al modelo: `src/lib/advisor.ts`

Valida el formato, los roles y el tamaño de la conversación antes de llamar al proveedor. Utiliza `fetch` nativo, por lo que no necesitas instalar el SDK de OpenAI. El cuerpo contiene:

```typescript
{
  model: 'gpt-5.6-terra',
  instructions: 'Instrucciones y catálogo definidos en el servidor',
  input: messages,
  max_output_tokens: 900,
  reasoning: { effort: 'low' },
  store: false
}
```

La API devuelve varios elementos en `output`: pueden incluir razonamiento además del mensaje. El código reúne los bloques `output_text` en lugar de asumir que el texto está siempre en el primer elemento. Ver [generación de texto](https://developers.openai.com/api/docs/guides/text).

`store: false` evita almacenar la respuesta como recurso recuperable de Responses. No equivale a afirmar retención cero de todos los datos del proveedor; revisa [controles de datos](https://developers.openai.com/api/docs/guides/your-data) si necesitas requisitos específicos.

## 6. Comprobar errores y límites

```powershell
npm test
npm run lint
npm run build
```

`npm test` utiliza el ejecutor nativo de Node.js 22.18 o superior y un proveedor simulado. Comprueba ausencia de clave, entradas malformadas, origen, roles privilegiados, contexto, respuestas incompletas, errores privados y límites de frecuencia. No consume saldo ni demuestra que tu cuenta tenga acceso al modelo.

| Respuesta | Qué revisar |
| --- | --- |
| 400 / 415 | JSON, roles o tamaño de la conversación. |
| 403 | La consulta debe venir del mismo origen que el sitio. |
| 429 | Espera un minuto; revisa también los límites y saldo del proveedor. |
| 503 | Falta la clave en el servidor. Añádela y reinicia o redespliega. |
| 502 | Revisa acceso al modelo, clave, saldo y estado del proveedor. |
| 504 | Tiempo de espera o fallo de red. Reintenta. |

Se permiten ocho consultas por minuto y dirección en cada instancia del servidor; se limita el historial a once mensajes y el cuerpo a 16 KB. El tiempo de espera es de 25 segundos. El límite de frecuencia vive en memoria y no se comparte entre instancias ni persiste en reinicios. Para una web pública con tráfico, añade un límite compartido o una regla en el firewall del hosting y revisa la confianza de los encabezados de IP del proxy.

## 7. Activar en Vercel

1. Sube los cambios al repositorio conectado al proyecto.
2. En Vercel, abre la configuración del proyecto y sus variables de entorno.
3. Añade `OPENAI_API_KEY` y `OPENAI_MODEL`; conserva las dos variables públicas de Supabase.
4. Selecciona los entornos donde quieres activar la IA (por ejemplo, Production).
5. Ejecuta un nuevo despliegue para que cargue las variables.
6. Prueba el chat en la URL publicada y comprueba una respuesta real y el caso de error.

Los secretos permanecen en la configuración del hosting. Subir el código a GitHub no configura automáticamente una clave ni activa la facturación.

## 8. Personalizar el asesor

Edita las instrucciones en `src/app/api/asesor/route.ts` para cambiar tono o especialidad. Modifica `src/lib/catalog.ts` para actualizar servicios. No añadas afirmaciones comerciales sin verificar. La IA es una orientación; la recomendación final se ajusta con el barbero durante la visita.
