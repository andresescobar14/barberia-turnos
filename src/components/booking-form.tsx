'use client';

import { startTransition, useEffect, useState, type FormEvent } from 'react';
import { getSupabase } from '@/supabase';
import { SERVICIOS } from '@/lib/catalog';
import { Icon } from './icon';

const emptyForm = { nombre: '', telefono: '', fecha: '' };

export function BookingForm({
  selectedService,
  onServiceChange,
}: {
  selectedService: string;
  onServiceChange: (service: string) => void;
}) {
  const [form, setForm] = useState(emptyForm);
  const [now, setNow] = useState<Date | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState<{ nombre: string; servicio: string } | null>(null);
  const [error, setError] = useState('');
  const service = SERVICIOS.find((item) => item.nombre === selectedService);

  useEffect(() => {
    const update = () => startTransition(() => setNow(new Date()));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const minDate = now
    ? new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
    : undefined;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError('');
    const date = new Date(form.fecha);
    if (
      !form.nombre.trim() ||
      !form.telefono.trim() ||
      !service ||
      Number.isNaN(date.getTime()) ||
      date.getTime() <= Date.now()
    ) {
      setError('Completa tus datos y elige un servicio y una fecha futura.');
      return;
    }
    const supabase = getSupabase();
    if (!supabase) {
      setError('Las reservas online todavía no están disponibles. Por favor, inténtalo más tarde.');
      return;
    }
    setPending(true);
    try {
      const { error: databaseError } = await supabase.from('turnos').insert([
        {
          nombre: form.nombre.trim(),
          telefono: form.telefono.trim(),
          servicio: service.nombre,
          fecha: date.toISOString(),
        },
      ]);
      if (databaseError) throw databaseError;
      setSent({ nombre: form.nombre.trim(), servicio: service.nombre });
    } catch {
      setError('No pudimos guardar tu solicitud. Revisa tu conexión e inténtalo de nuevo.');
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="booking-success" role="status">
        <span className="success-icon">
          <Icon name="check" size={32} />
        </span>
        <span className="eyebrow">EL PRIMER PASO ESTÁ HECHO</span>
        <h3>
          Nos vemos pronto,
          <br />
          <em>{sent.nombre.split(' ')[0]}.</em>
        </h3>
        <p>
          Recibimos tu solicitud para <strong>{sent.servicio}</strong>. El estudio se pondrá en
          contacto contigo para confirmar la disponibilidad del horario.
        </p>
        <button
          className="button button-dark"
          type="button"
          onClick={() => {
            setForm(emptyForm);
            setSent(null);
          }}
        >
          Solicitar otra visita
          <Icon name="arrow" size={18} />
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={submit} aria-busy={pending}>
      <div className="form-heading">
        <span className="eyebrow">SOLICITUD ONLINE</span>
        <span className="form-step">PASOS 01 — 03</span>
      </div>
      <h3>
        Hagamos espacio
        <br />
        para tu <em>próximo look.</em>
      </h3>
      <fieldset disabled={pending}>
        <span className="form-label" id="servicio-label">
          01 / Elige tu ritual
        </span>
        <div className="service-pills" role="radiogroup" aria-labelledby="servicio-label">
          {SERVICIOS.map((item) => {
            const active = selectedService === item.nombre;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`service-pill${active ? ' is-selected' : ''}`}
                onClick={() => onServiceChange(item.nombre)}
              >
                <span className="service-pill-main">
                  <strong>{item.nombre}</strong>
                  <small>{item.duracion}</small>
                </span>
                <span className="service-pill-price">{item.precio}</span>
              </button>
            );
          })}
        </div>

        <label className="form-label" htmlFor="fecha">
          02 / Encuentra tu momento
        </label>
        <input
          id="fecha"
          type="datetime-local"
          value={form.fecha}
          onChange={(event) => setForm({ ...form, fecha: event.target.value })}
          min={minDate}
          required
        />

        <label className="form-label" htmlFor="nombre">
          03 / Cuéntanos quién viene
        </label>
        <div className="form-person">
          <input
            id="nombre"
            autoComplete="name"
            placeholder="Tu nombre completo"
            aria-label="Nombre completo"
            value={form.nombre}
            onChange={(event) => setForm({ ...form, nombre: event.target.value })}
            maxLength={100}
            required
          />
          <input
            id="telefono"
            type="tel"
            autoComplete="tel"
            placeholder="Tu teléfono / WhatsApp"
            aria-label="Teléfono"
            value={form.telefono}
            onChange={(event) => setForm({ ...form, telefono: event.target.value })}
            maxLength={30}
            required
          />
        </div>
      </fieldset>

      {service && (
        <div className="booking-summary">
          <div>
            <span className="booking-summary-label">{service.detalle}</span>
            <small>{service.duracion}</small>
          </div>
          <strong>{service.precio}</strong>
        </div>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="button button-dark booking-submit" disabled={pending}>
        <span>{pending ? 'Enviando tu solicitud…' : 'Solicitar mi visita'}</span>
        <Icon name={pending ? 'clock' : 'arrow'} size={18} />
      </button>
      <p className="form-note">
        El horario queda sujeto a confirmación del estudio. Usamos tus datos únicamente para
        gestionar tu visita.
      </p>
    </form>
  );
}
