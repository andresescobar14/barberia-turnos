'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { ChatMessage } from '@/lib/advisor';
import { Icon } from './icon';

const suggestions = [
  'Quiero un corte moderno y fácil de peinar',
  '¿Qué servicio me recomiendas para mi barba?',
  '¿Cómo mantengo el fade impecable en casa?',
];

export function StyleAdvisor() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const controller = useRef<AbortController | null>(null);
  const chat = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (messages.length || pending) {
      chat.current?.scrollTo({ top: chat.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, pending]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    const user: ChatMessage = { role: 'user', content };
    const history = [...messages.slice(-10), user];
    setMessages((previous) => [...previous, user]);
    setInput('');
    setError('');
    setPending(true);
    controller.current = new AbortController();
    try {
      const response = await fetch('/api/asesor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
        signal: controller.current.signal,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'No pudimos conectar con el asesor. Vuelve a intentarlo.');
      }
      if (typeof data.message !== 'string' || !data.message.trim()) {
        throw new Error('La respuesta llegó vacía. Vuelve a intentarlo.');
      }
      setMessages((previous) => [...previous, { role: 'assistant', content: data.message }]);
    } catch (cause) {
      if (controller.current?.signal.aborted) return;
      setMessages((previous) => previous.slice(0, -1));
      setInput(content);
      setError(cause instanceof Error ? cause.message : 'Revisa tu conexión e inténtalo otra vez.');
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="advisor-window">
      <div className="advisor-topline">
        <span className="advisor-avatar">
          <Icon name="spark" size={20} />
        </span>
        <div>
          <strong>NÓRDEN / Asesor de estilo</strong>
          <span>Orientación personalizada antes de la silla</span>
        </div>
        <span className="ai-label">
          <span className="ai-pulse" aria-hidden="true" />
          IA
        </span>
      </div>

      <div
        className="chat-messages"
        ref={chat}
        role="log"
        aria-label="Conversación con el asesor de estilo"
        aria-live="polite"
        aria-relevant="additions"
      >
        <div className="chat-bubble assistant">
          <span className="chat-author">ASESOR NÓRDEN</span>
          Tu próximo look empieza con una buena conversación. Cuéntame cómo es tu cabello, tu rutina
          diaria y qué te gustaría probar.
        </div>
        {messages.map((message, index) => (
          <div className={`chat-bubble ${message.role}`} key={index}>
            <span className="chat-author">
              {message.role === 'user' ? 'TÚ' : 'ASESOR NÓRDEN'}
            </span>
            {message.content}
          </div>
        ))}
        {pending && (
          <div className="chat-thinking" role="status">
            <span />
            <span />
            <span />
            <span className="sr-only">El asesor está preparando tu respuesta.</span>
          </div>
        )}
      </div>

      {messages.length === 0 && (
        <div className="chat-suggestions">
          {suggestions.map((suggestion) => (
            <button
              type="button"
              key={suggestion}
              onClick={() => void send(suggestion)}
              disabled={pending}
            >
              <span>{suggestion}</span>
              <Icon name="diagonal" size={14} />
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="chat-error" role="alert">
          {error}
        </p>
      )}

      <form className="chat-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="consulta-ia">
          Tu pregunta sobre cabello o barba
        </label>
        <input
          ref={inputRef}
          id="consulta-ia"
          placeholder="Cuéntame qué estilo tienes en mente…"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          maxLength={1000}
          disabled={pending}
          required
          autoComplete="off"
        />
        <button type="submit" aria-label="Enviar consulta" disabled={pending || !input.trim()}>
          <Icon name="arrow" size={20} />
        </button>
      </form>
      <p className="chat-note">
        Orientación con IA. Puede equivocarse. Evita compartir datos personales.
      </p>
    </div>
  );
}
