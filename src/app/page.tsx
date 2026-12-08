'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Brand, Icon } from '@/components/icon';
import { BookingForm } from '@/components/booking-form';
import { StyleAdvisor } from '@/components/style-advisor';
import { ScrollEffects } from '@/components/scroll-effects';
import { PREGUNTAS, SERVICIOS } from '@/lib/catalog';

type LookItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  description: string;
  service: string;
  tag: string;
  finish: string;
  tip: string;
};

const looks: LookItem[] = [
  {
    id: 'low-fade',
    title: 'Low skin fade',
    category: 'Fades',
    image: '/images/low-fade.webp',
    alt: 'Retrato editorial de un low skin fade con degradado limpio y textura natural con luz de estudio',
    description:
      'Degradado bajo, contornos limpios y volumen natural. Un equilibrio entre discreción y carácter.',
    service: 'Corte Ejecutivo',
    tag: 'DEGRADADO BAJO',
    finish: 'Acabado natural mate',
    tip: 'Ideal si buscas un corte versátil que crezca de forma limpia y requiera menos de dos minutos al peinar.',
  },
  {
    id: 'textured-crop',
    title: 'Textured crop',
    category: 'Fades',
    image: '/images/textured-crop.webp',
    alt: 'Retrato editorial de un textured crop con mid fade y flequillo corto texturizado',
    description:
      'Textura mate, flequillo corto y un mid fade definido. Un acabado contemporáneo con movimiento.',
    service: 'Corte Ejecutivo',
    tag: 'MID FADE + TEXTURA',
    finish: 'Capas secas con textura',
    tip: 'Funciona muy bien con polvo texturizante o arcilla mate ligera para acentuar el movimiento frontal.',
  },
  {
    id: 'curly-taper',
    title: 'Curly taper',
    category: 'Textura',
    image: '/images/curly-taper.webp',
    alt: 'Retrato editorial de cabello rizado con taper limpio en las sienes y barba corta conectada',
    description:
      'Rizos protagonistas y un taper preciso en sienes y nuca. Tu textura natural en su mejor versión.',
    service: 'Corte Ejecutivo',
    tag: 'RIZOS + TAPER',
    finish: 'Definición sin rigidez',
    tip: 'Aplica crema hidratante en cabello húmedo y seca al aire o con difusor a temperatura media.',
  },
  {
    id: 'sculpted-beard',
    title: 'Barba esculpida',
    category: 'Barba',
    image: '/images/sculpted-beard.webp',
    alt: 'Retrato editorial de una barba corta perfilada con contornos precisos y patillas degradadas',
    description:
      'Líneas definidas, proporción y conexión armónica con el corte. Los detalles completan el look.',
    service: 'Perfilado de Barba',
    tag: 'DISEÑO + PERFILADO',
    finish: 'Contorno a navaja y bálsamo',
    tip: 'Unas gotas de aceite después de la ducha mantienen la piel hidratada y la línea de mejilla nítida.',
  },
];

const categories = ['Todos', 'Fades', 'Textura', 'Barba'];

const craftHighlights = [
  { code: '01', label: 'OFICIO', detail: 'Tijera, navaja y degradado a medida' },
  { code: '02', label: 'RITUAL', detail: 'Toalla caliente y pausa sin prisas' },
  { code: '03', label: 'CRITERIO', detail: 'Asesoría adaptada a tu textura' },
];

const experienceSteps = [
  {
    number: '01',
    label: 'DIAGNÓSTICO',
    title: 'Primero, te escuchamos.',
    text: 'Analizamos tu rutina, el crecimiento natural de tu cabello y tus referencias. Definimos el norte juntos antes de tocar la tijera.',
  },
  {
    number: '02',
    label: 'EJECUCIÓN',
    title: 'Después, damos forma.',
    text: 'Textura, proporción y contornos de precisión. Un corte pensado para acompañarte cuando sales del estudio y también tres semanas después.',
  },
  {
    number: '03',
    label: 'CONTINUIDAD',
    title: 'Te llevas algo más.',
    text: 'Indicaciones claras y realistas para peinarte y cuidar tu barba en casa, para que ese gran resultado dure mucho más que un día.',
  },
];

const careTips = [
  {
    number: '01',
    title: 'Menos producto.\nMejor acabado.',
    text: 'Empieza con una pequeña cantidad de arcilla o crema, distribúyela bien en las manos y añade solo si falta. El cabello debe conservar movimiento natural.',
    tag: 'PEINADO DIARIO',
    icon: 'spark' as const,
  },
  {
    number: '02',
    title: 'Tu barba también\nnecesita una rutina.',
    text: 'Limpia con suavidad, seca sin frotar de más y peina siguiendo la dirección natural del vello. Un aceite ligero evita tirantez y mejora la definición.',
    tag: 'CUIDADO DE BARBA',
    icon: 'scissors' as const,
  },
  {
    number: '03',
    title: 'El próximo corte\nempieza hoy.',
    text: 'Guarda una foto del resultado que más te gustó y observa cómo evoluciona al crecer. Esa referencia hará que tu próxima visita sea aún más precisa.',
    tag: 'ENTRE VISITAS',
    icon: 'calendar' as const,
  },
];

const marqueeItems = [
  'BUEN ESTILO',
  'PRECISIÓN EN CADA LÍNEA',
  'SIN COMPLICACIONES',
  'RITUAL CONTEMPORÁNEO',
  'SIEMPRE TÚ',
  'SIEMPRE NÓRDEN',
];

const navLinks = [
  { id: 'servicios', label: 'Servicios', href: '#servicios' },
  { id: 'experiencia', label: 'Experiencia', href: '#experiencia' },
  { id: 'estilos', label: 'Estilos', href: '#estilos' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [category, setCategory] = useState('Todos');
  const [selectedService, setSelectedService] = useState('');
  const [hoveredServiceIndex, setHoveredServiceIndex] = useState(2);
  const [selectedLook, setSelectedLook] = useState<LookItem | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const root = useRef<HTMLDivElement>(null);

  const featuredService = SERVICIOS[hoveredServiceIndex] ?? SERVICIOS[2];
  const filteredLooks = looks.filter((look) => category === 'Todos' || look.category === category);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['servicios', 'experiencia', 'estilos', 'asesor'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedLook) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedLook(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedLook]);

  function book(service?: string) {
    if (service) setSelectedService(service);
    setSelectedLook(null);
    setMenuOpen(false);
    document.getElementById('reservas')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }

  return (
    <div ref={root} className="site-root">
      <ScrollEffects scope={root} refreshKey={`${category}-${openFaq ?? 'none'}`} />
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#inicio" aria-label="NÓRDEN, inicio" onClick={() => setMenuOpen(false)}>
            <Brand />
          </a>

          <nav
            className={`main-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Navegación principal"
            id="main-nav"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSection === item.id ? 'is-active' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#asesor"
              className={`nav-ai${activeSection === 'asesor' ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <Icon name="spark" size={14} />
              Asesor IA
            </a>
            <a
              className="mobile-booking"
              href="#reservas"
              onClick={() => setMenuOpen(false)}
            >
              Reservar mi visita
              <Icon name="arrow" size={16} />
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="button button-ice header-booking"
              aria-label="Reserva tu visita"
              onClick={() => book()}
            >
              <span className="booking-label">Reserva tu visita</span>
              <span className="booking-label-short">Reservar</span>
              <Icon name="diagonal" size={16} />
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-aura" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-badge" data-hero>
                <span className="status-dot" aria-hidden="true" />
                <span>NÓRDEN · BARBERÍA CONTEMPORÁNEA</span>
              </div>

              <h1 id="hero-title" data-hero-title>
                <span className="title-line">
                  <span>Tu estilo.</span>
                </span>
                <span className="title-line">
                  <span>
                    Tu <em>norte.</em>
                    <span className="title-star" aria-hidden="true">
                      <Icon name="compass" size={44} />
                    </span>
                  </span>
                </span>
              </h1>

              <p className="hero-description" data-hero>
                Degradados limpios, textura con intención y un ritual pensado para bajar el ritmo.
                Un corte moderno que sigue viéndose impecable días después.
              </p>

              <div className="hero-ctas" data-hero>
                <button type="button" className="button button-ice" onClick={() => book()}>
                  <span>Reserva tu visita</span>
                  <Icon name="diagonal" size={17} />
                </button>
                <a className="text-link hero-secondary-link" href="#servicios">
                  Explora el menú
                  <Icon name="arrow" size={17} />
                </a>
              </div>

              <div className="hero-craft-bar" data-hero>
                {craftHighlights.map((item) => (
                  <div className="craft-cell" key={item.code}>
                    <span className="craft-code">
                      {item.code} / {item.label}
                    </span>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-frame">
                <span className="frame-tick tick-tl" aria-hidden="true" />
                <span className="frame-tick tick-tr" aria-hidden="true" />
                <span className="frame-tick tick-bl" aria-hidden="true" />
                <span className="frame-tick tick-br" aria-hidden="true" />

                <div className="hero-photo" data-hero-photo>
                  <Image
                    src="/images/hero-editorial.webp"
                    alt="Barbero realizando un acabado de precisión a tijera y peine en NÓRDEN Barber Studio"
                    fill
                    sizes="(max-width: 760px) 100vw, 48vw"
                    preload
                    className="hero-image"
                  />
                  <div className="photo-shade" />
                  <span className="photo-corner">
                    <span className="status-dot" aria-hidden="true" />
                    EN LA SILLA · ESTUDIO NÓRDEN
                  </span>
                  <div className="photo-caption">
                    <span>OFICIO + PRECISIÓN</span>
                    <p>
                      Corte limpio.
                      <br />
                      <em>Gran presencia.</em>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="photo-cross"
                    onClick={() => book('Corte Ejecutivo')}
                    aria-label="Reservar Corte Ejecutivo"
                  >
                    <Icon name="diagonal" size={22} />
                  </button>
                </div>

                <a href="#estilos" className="hero-floating-card" data-float>
                  <span className="floating-thumb">
                    <Image
                      src="/images/low-fade.webp"
                      alt="Referencia Low skin fade"
                      width={56}
                      height={56}
                    />
                  </span>
                  <span className="floating-meta">
                    <small>LOOK DESTACADO · 01</small>
                    <strong>Low skin fade</strong>
                  </span>
                  <span className="floating-arrow" aria-hidden="true">
                    <Icon name="diagonal" size={16} />
                  </span>
                </a>
              </div>
              <span className="photo-index">N 01 / ARCHIVO EDITORIAL DEL ESTUDIO</span>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>UNA VERSIÓN MÁS TUYA.</span>
            <a href="#servicios" className="scroll-cue">
              SIGUE EXPLORANDO
              <Icon name="arrow" size={15} style={{ transform: 'rotate(90deg)' }} />
            </a>
            <span>PRECISIÓN / CARÁCTER / CUIDADO</span>
          </div>
        </section>

        <div className="manifesto-strip" aria-label="Filosofía NÓRDEN">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
                {marqueeItems.map((item) => (
                  <span className="marquee-item" key={`${dup}-${item}`}>
                    <span>{item}</span>
                    <Icon name="spark" size={14} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section services-section" id="servicios" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  01 / EL MENÚ DEL ESTUDIO
                </span>
                <h2 id="services-title">
                  Buenos cortes.
                  <br />
                  <span className="muted-heading">
                    Mejores <em>detalles.</em>
                  </span>
                </h2>
              </div>
              <p>
                De un retoque preciso a un ritual completo de toalla caliente. Elige tu servicio y
                del resto nos ocupamos en la silla.
              </p>
            </div>

            <div className="services-grid">
              <div className="service-feature" data-reveal>
                <Image
                  src="/images/ritual-towel.webp"
                  alt="Ritual de toalla caliente y cuidado de barba en un estudio de barbería contemporáneo"
                  fill
                  sizes="(max-width: 760px) 100vw, 38vw"
                  className="service-feature-img"
                />
                <div className="photo-shade photo-shade-strong" />
                <div className="feature-top-pill">
                  <Icon name="clock" size={14} />
                  <span>{featuredService.duracion}</span>
                </div>
                <div className="feature-glass-hud">
                  <span className="eyebrow">
                    {featuredService.categoria.toUpperCase()} · {featuredService.precio}
                  </span>
                  <h3>{featuredService.nombre}</h3>
                  <p>{featuredService.detalle}</p>
                  <button
                    className="feature-cta"
                    type="button"
                    onClick={() => book(featuredService.nombre)}
                  >
                    <span>Elegir este servicio</span>
                    <Icon name="diagonal" size={17} />
                  </button>
                </div>
              </div>

              <div className="services-list" data-reveal>
                {SERVICIOS.map((service, index) => {
                  const isActive = hoveredServiceIndex === index;
                  return (
                    <button
                      type="button"
                      className={`service-row${isActive ? ' is-highlighted' : ''}`}
                      key={service.id}
                      onMouseEnter={() => setHoveredServiceIndex(index)}
                      onFocus={() => setHoveredServiceIndex(index)}
                      onClick={() => book(service.nombre)}
                    >
                      <span className="service-accent" aria-hidden="true" />
                      <span className="service-number">0{index + 1}</span>
                      <span className="service-info">
                        <span className="service-name">
                          {service.nombre}
                          {service.id === 'combo' && (
                            <span className="service-tag">EL RITUAL</span>
                          )}
                        </span>
                        <span className="service-description">{service.descripcion}</span>
                        <span className="service-meta">
                          <span className="service-detail-pill">{service.detalle}</span>
                          <span className="service-duration">
                            <Icon name="clock" size={13} />
                            {service.duracion}
                          </span>
                        </span>
                      </span>
                      <span className="service-price">
                        <span>{service.precio}</span>
                        <span className="service-arrow-circle" aria-hidden="true">
                          <Icon name="diagonal" size={17} />
                        </span>
                      </span>
                    </button>
                  );
                })}
                <p className="catalog-note">
                  Duraciones orientativas. Ajustamos cada paso según tu textura y el cambio que
                  busques.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="experience-section"
          id="experiencia"
          aria-labelledby="experience-title"
        >
          <div className="container experience-grid">
            <div className="experience-copy" data-reveal>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                02 / LA EXPERIENCIA NÓRDEN
              </span>
              <h2 id="experience-title">
                Más que sentarte
                <br />
                en una <em>silla.</em>
              </h2>
              <p>
                Un espacio arquitectónico, luminoso y sereno para desconectar del ruido y afinar
                cada detalle. Porque el mejor estilo se siente natural también fuera del estudio.
              </p>
              <a className="text-link experience-link" href="#reservas">
                Regálate ese momento
                <Icon name="diagonal" size={17} />
              </a>

              <div className="experience-signature">
                <span className="signature-seal" aria-hidden="true">
                  <Icon name="north" size={28} />
                </span>
                <div>
                  <strong>OFICIO EN LAS MANOS.</strong>
                  <span>INTENCIÓN EN CADA DETALLE.</span>
                </div>
              </div>
            </div>

            <div className="experience-timeline">
              <div className="timeline-rail" aria-hidden="true">
                <div className="timeline-progress" data-timeline-progress />
              </div>

              <div className="experience-steps">
                {experienceSteps.map((step) => (
                  <article className="experience-step" key={step.number} data-step-card>
                    <div className="step-header">
                      <span className="step-index">{step.number}</span>
                      <span className="step-label">{step.label}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section lookbook-section" id="estilos" aria-labelledby="looks-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  03 / THE STYLE COLLECTION
                </span>
                <h2 id="looks-title">
                  Encuentra tu look.
                  <br />
                  <span className="muted-heading">
                    Dale tu <em>carácter.</em>
                  </span>
                </h2>
              </div>
              <div className="lookbook-intro">
                <p>
                  Degradados limpios, textura orgánica y líneas definidas. Toca cualquier fotografía
                  para ver los detalles o reservar ese estilo.
                </p>
                <div className="filter-tabs" role="group" aria-label="Filtrar referencias de estilo">
                  {categories.map((item) => (
                    <button
                      type="button"
                      aria-pressed={category === item}
                      key={item}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                      <span>
                        {String(
                          looks.filter((look) => item === 'Todos' || look.category === item).length
                        ).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="looks-grid">
              {filteredLooks.map((look) => {
                const indexLabel = String(looks.indexOf(look) + 1).padStart(2, '0');
                return (
                  <article className="look-card" key={look.id} data-look-card>
                    <div className="look-photo">
                      <Image
                        src={look.image}
                        alt={look.alt}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                      />
                      <span className="look-number">N / {indexLabel}</span>
                      <button
                        type="button"
                        className="look-select"
                        onClick={() => setSelectedLook(look)}
                        aria-label={`Ampliar referencia de ${look.title}`}
                      >
                        <Icon name="expand" size={18} />
                      </button>
                      <div className="look-photo-bottom">
                        <span className="look-tag">{look.tag}</span>
                        <span className="look-finish">{look.finish}</span>
                      </div>
                    </div>
                    <div className="look-info">
                      <h3>{look.title}</h3>
                      <p>{look.description}</p>
                      <button
                        type="button"
                        className="look-book"
                        onClick={() => book(look.service)}
                      >
                        <span>Quiero este estilo</span>
                        <Icon name="arrow" size={16} />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="lookbook-note">
              <Icon name="spark" size={15} />
              <span>
                Fotografías editoriales de referencia. Adaptamos cada corte a tu remolino, densidad
                y fisonomía en la consulta inicial.
              </span>
            </p>
          </div>
        </section>

        <section className="advisor-section" id="asesor" aria-labelledby="advisor-title">
          <div className="advisor-rings" aria-hidden="true" />
          <div className="container advisor-grid">
            <div className="advisor-copy" data-reveal>
              <span className="eyebrow">
                <Icon name="spark" size={15} />
                04 / UNA IDEA ANTES DE LA SILLA
              </span>
              <h2 id="advisor-title">
                Tu próximo look
                <br />
                empieza con
                <br />
                <em>una pregunta.</em>
              </h2>
              <p>
                ¿Buscas un cambio sutil o un corte con más textura? Conversa con nuestro asesor de
                estilo IA y llega a tu cita con claridad.
              </p>
              <ul className="advisor-benefits">
                <li>
                  <span className="benefit-check">
                    <Icon name="check" size={14} />
                  </span>
                  <span>Recomendaciones según tu textura y rutina diaria</span>
                </li>
                <li>
                  <span className="benefit-check">
                    <Icon name="check" size={14} />
                  </span>
                  <span>Guía directa sobre nuestros servicios del menú</span>
                </li>
                <li>
                  <span className="benefit-check">
                    <Icon name="check" size={14} />
                  </span>
                  <span>Consejos prácticos para mantener el acabado en casa</span>
                </li>
              </ul>
              <span className="advisor-disclaimer">
                Tu barbero da el toque final en persona. El asesor orienta pero no confirma citas.
              </span>
            </div>
            <div data-reveal>
              <StyleAdvisor />
            </div>
          </div>
        </section>

        <section className="section care-section" id="cuidado" aria-labelledby="care-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  05 / EL ESTILO CONTINÚA EN CASA
                </span>
                <h2 id="care-title">
                  Pequeños hábitos.
                  <br />
                  <span className="muted-heading">
                    Una gran <em>diferencia.</em>
                  </span>
                </h2>
              </div>
              <p>Lo que haces entre visitas también define cómo se ve y se siente tu corte.</p>
            </div>

            <div className="care-grid">
              {careTips.map((tip) => (
                <article className="care-card" key={tip.number} data-stagger-card>
                  <span className="care-ghost-num" aria-hidden="true">
                    {tip.number}
                  </span>
                  <div className="care-top">
                    <span>{tip.number} / GUÍA NÓRDEN</span>
                    <span className="care-icon-box">
                      <Icon name={tip.icon} size={20} />
                    </span>
                  </div>
                  <h3>{tip.title}</h3>
                  <p>{tip.text}</p>
                  <span className="care-tag">
                    {tip.tag}
                    <Icon name="plus" size={15} />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section" id="preguntas" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="faq-intro" data-reveal>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                06 / TODO CLARO
              </span>
              <h2 id="faq-title">
                Antes de
                <br />
                tu <em>visita.</em>
              </h2>
              <p>Las buenas experiencias empiezan sin dudas.</p>
              <span className="faq-mark" aria-hidden="true">
                ?
              </span>
            </div>

            <div className="faq-list" data-reveal>
              {PREGUNTAS.map((item, index) => {
                const isOpen = openFaq === index;
                const panelId = `faq-panel-${index}`;
                return (
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.pregunta}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="faq-number">0{index + 1}</span>
                      <span className="faq-question">{item.pregunta}</span>
                      <span className="faq-toggle-icon" aria-hidden="true">
                        <Icon name="plus" size={18} />
                      </span>
                    </button>
                    <div id={panelId} className="faq-panel" role="region">
                      <div className="faq-panel-inner">
                        <p>{item.respuesta}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="booking-section" id="reservas" aria-labelledby="booking-title">
          <div className="booking-grid-bg" aria-hidden="true" />
          <div className="container booking-grid">
            <div className="booking-copy" data-reveal>
              <span className="eyebrow">07 / UN MOMENTO PARA TI</span>
              <h2 id="booking-title">
                Nos vemos
                <br />
                en la <em>silla.</em>
              </h2>
              <p>
                Elige tu ritual, propón tu horario preferido y deja que el siguiente paso sea
                sentirte impecable.
              </p>

              <div className="booking-promises">
                <span>
                  <Icon name="calendar" size={18} />
                  Solicita tu horario online en menos de un minuto
                </span>
                <span>
                  <Icon name="scissors" size={18} />
                  Consulta personalizada antes de cada corte
                </span>
                <span>
                  <Icon name="check" size={18} />
                  Confirmación directa por parte del estudio
                </span>
              </div>

              <div className="booking-reminder">
                <span className="eyebrow">¿ES TU PRIMERA VEZ?</span>
                <p>
                  Trae una idea, una referencia de nuestra colección o simplemente ganas de renovar
                  tu estilo. Te ayudamos a encontrar tu norte.
                </p>
              </div>
              <Brand compact />
            </div>

            <div className="booking-card" data-reveal>
              <BookingForm
                selectedService={selectedService}
                onServiceChange={setSelectedService}
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a href="#inicio" aria-label="NÓRDEN, volver al inicio">
              <Brand />
            </a>
            <p>
              Buen estilo. <em>Sin complicaciones.</em>
            </p>
            <a className="back-top" href="#inicio">
              <span>Vuelve al norte</span>
              <span className="back-top-icon" aria-hidden="true">
                <Icon name="arrow" size={16} style={{ transform: 'rotate(-90deg)' }} />
              </span>
            </a>
          </div>

          <div className="footer-bottom">
            <span>NÓRDEN BARBER STUDIO</span>
            <nav aria-label="Enlaces del pie de página">
              <a href="#servicios">Servicios</a>
              <a href="#estilos">Estilos</a>
              <a href="#asesor">Asesor IA</a>
              <a href="#preguntas">Preguntas frecuentes</a>
            </nav>
            <span>HECHO CON INTENCIÓN.</span>
          </div>

          <div className="footer-wordmark" aria-hidden="true">
            NÓRDEN
          </div>
        </div>
      </footer>

      {selectedLook && (
        <div
          className="look-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="look-modal-title"
          onClick={() => setSelectedLook(null)}
        >
          <div className="look-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="look-modal-close"
              aria-label="Cerrar vista previa"
              onClick={() => setSelectedLook(null)}
            >
              <Icon name="close" size={20} />
            </button>
            <div className="look-modal-media">
              <Image
                src={selectedLook.image}
                alt={selectedLook.alt}
                fill
                sizes="(max-width: 760px) 100vw, 480px"
              />
            </div>
            <div className="look-modal-body">
              <span className="eyebrow">
                THE STYLE COLLECTION · {selectedLook.tag}
              </span>
              <h3 id="look-modal-title">{selectedLook.title}</h3>
              <p className="look-modal-desc">{selectedLook.description}</p>
              <div className="look-modal-meta">
                <div>
                  <small>ACABADO</small>
                  <strong>{selectedLook.finish}</strong>
                </div>
                <div>
                  <small>SERVICIO SUGERIDO</small>
                  <strong>{selectedLook.service}</strong>
                </div>
              </div>
              <div className="look-modal-tip">
                <Icon name="spark" size={15} />
                <p>{selectedLook.tip}</p>
              </div>
              <button
                type="button"
                className="button button-dark look-modal-cta"
                onClick={() => book(selectedLook.service)}
              >
                <span>Reservar {selectedLook.service}</span>
                <Icon name="diagonal" size={17} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
