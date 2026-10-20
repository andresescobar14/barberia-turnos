'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { Brand, Icon } from '@/components/icon';
import { BookingForm } from '@/components/booking-form';
import { StyleAdvisor } from '@/components/style-advisor';
import { PREGUNTAS, SERVICIOS } from '@/lib/catalog';

const looks = [
  { title: 'Textura con carácter', category: 'Cortes', image: '/images/barber-hero.jpg', alt: 'Barbero trabajando los contornos de un cabello con textura natural', description: 'Tu textura natural, con intención.', service: 'Corte Ejecutivo', position: '63% center', tag: 'NATURAL / DEFINIDO' },
  { title: 'El clásico, a tu manera', category: 'Cortes', image: '/images/barber-detail.jpg', alt: 'Trabajo de tijera para dar forma a un corte clásico', description: 'Equilibrio que funciona todos los días.', service: 'Corte Ejecutivo', position: '24% center', tag: 'TIJERA / MOVIMIENTO' },
  { title: 'Perfil que define', category: 'Barba', image: '/images/barber-studio.jpg', alt: 'Detalle del perfilado de una barba con tijera', description: 'La diferencia está en los contornos.', service: 'Perfilado de Barba', position: '50% center', tag: 'BARBA / PRECISIÓN' },
];
const categories = ['Todos', 'Cortes', 'Barba'];
const care = [
  { number: '01', title: 'Menos producto.\nMejor acabado.', text: 'Empieza con una pequeña cantidad de producto, repártela en las manos y añade más solo si lo necesitas. Tu cabello debe conservar su movimiento.', tag: 'PEINADO DIARIO', icon: 'spark' as const },
  { number: '02', title: 'Tu barba también\nnecesita una rutina.', text: 'Limpia, seca con suavidad y peina en la dirección de crecimiento. Un producto adecuado a tu tipo de barba ayuda a mantenerla manejable.', tag: 'CUIDADO DE BARBA', icon: 'scissors' as const },
  { number: '03', title: 'El próximo corte\nempieza hoy.', text: 'Guarda una foto del acabado que te gustó y observa cómo crece tu cabello. Esa referencia hará que tu siguiente consulta sea mucho más precisa.', tag: 'ENTRE VISITAS', icon: 'calendar' as const },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState('Todos');
  const [selectedService, setSelectedService] = useState('');
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.fromTo('[data-hero]', { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.13, ease: 'power3.out', clearProps: 'all' });
      gsap.fromTo('.hero-visual', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out', clearProps: 'all' });
    }, root);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    root.current.querySelectorAll('[data-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) element.classList.add('will-reveal');
      observer.observe(element);
    });
    return () => { context.revert(); observer.disconnect(); };
  }, []);

  function book(service?: string) {
    if (service) setSelectedService(service);
    setMenuOpen(false);
    document.getElementById('reservas')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <div ref={root} className="site-root">
    <a className="skip-link" href="#contenido">Ir al contenido</a>
    <header className="site-header">
      <div className="container header-inner">
        <a href="#inicio" aria-label="NÓRDEN, inicio" onClick={() => setMenuOpen(false)}><Brand /></a>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal" id="main-nav">
          {[['Servicios', '#servicios'], ['La experiencia', '#experiencia'], ['Estilos', '#estilos']].map(([name, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}
          <a href="#asesor" className="nav-ai" onClick={() => setMenuOpen(false)}><Icon name="spark" size={15} />Asesor IA</a>
          <a className="mobile-booking" href="#reservas" onClick={() => setMenuOpen(false)}>Reservar mi visita<Icon name="arrow" size={16} /></a>
        </nav>
        <div className="header-actions"><button type="button" className="button button-blue header-booking" onClick={() => book()}>Reserva tu visita<Icon name="diagonal" size={17} /></button><button type="button" className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={25} /></button></div>
      </div>
    </header>

    <main id="contenido">
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow" data-hero><span className="small-line" />BARBERÍA CONTEMPORÁNEA</span>
            <h1 id="hero-title" data-hero>Tu estilo.<br />Tu <em>norte.</em><span className="title-star">✳</span></h1>
            <p className="hero-description" data-hero>Un buen corte cambia cómo te ves.<br />Uno hecho para ti, cómo te sientes.</p>
            <div className="hero-ctas" data-hero><button type="button" className="button button-blue" onClick={() => book()}>Encuentra tu próximo look<Icon name="diagonal" /></button><a className="text-link" href="#servicios">Explora los servicios<Icon name="arrow" size={18} /></a></div>
            <div className="hero-footnote" data-hero><span className="mini-mark"><Icon name="north" size={21} /></span><p>El oficio de siempre.<br /><strong>Una forma distinta de vivirlo.</strong></p></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo"><Image src="/images/barber-hero.jpg" alt="Precisión y atención al detalle durante un corte en una barbería" fill sizes="(max-width: 760px) 100vw, 50vw" preload className="hero-image" /><div className="photo-shade" /><span className="photo-corner">THE NÓRDEN WAY</span><div className="photo-caption"><span>BUEN CORTE. BUENA ENERGÍA.</span><p>Menos rutina.<br />Más ritual.</p></div><span className="photo-cross">+</span></div>
            <div className="hero-seal"><Icon name="scissors" size={26} /><span>HECHO A TU MEDIDA</span></div>
            <span className="photo-index">01 / EL ARTE ESTÁ EN EL DETALLE</span>
          </div>
        </div>
        <div className="container hero-bottom"><span>UNA VERSIÓN MÁS TUYA.</span><a href="#servicios">SIGUE EXPLORANDO<Icon name="arrow" size={16} style={{ transform: 'rotate(90deg)' }} /></a><span>PRECISIÓN / CARÁCTER / CUIDADO</span></div>
      </section>

      <div className="manifesto-strip" aria-label="Nuestra filosofía"><span>BUEN ESTILO</span><Icon name="spark" /><span>SIN COMPLICACIONES</span><Icon name="spark" /><span>SIEMPRE TÚ</span><Icon name="spark" /><span>SIEMPRE NÓRDEN</span><Icon name="spark" /></div>

      <section className="section services-section" id="servicios" aria-labelledby="services-title">
        <div className="container">
          <div className="section-heading" data-reveal><div><span className="eyebrow">01 / EL MENÚ DEL ESTUDIO</span><h2 id="services-title">Buenos cortes.<br /><span className="muted-heading">Mejores detalles.</span></h2></div><p>De un retoque a un cambio completo.<br />Elige lo que necesitas. Del resto,<br />nos ocupamos en la silla.</p></div>
          <div className="services-grid">
            <div className="service-feature" data-reveal><Image src="/images/barber-studio.jpg" alt="Detalle de un perfilado de barba artesanal" fill sizes="(max-width: 760px) 100vw, 35vw" /><div className="photo-shade" /><div className="feature-caption"><span className="eyebrow">EL RITUAL COMPLETO</span><h3>Tu momento.<br />Sin prisas.</h3><button className="round-link" type="button" onClick={() => book('Corte + Barba + Toalla')} aria-label="Elegir Corte más Barba más Toalla"><Icon name="diagonal" size={25} /></button></div></div>
            <div className="services-list" data-reveal>{SERVICIOS.map((service, index) => <button type="button" className="service-row" key={service.id} onClick={() => book(service.nombre)}><span className="service-number">0{index + 1}</span><span className="service-info"><span className="service-name">{service.nombre}{service.id === 'combo' && <span className="service-tag">EL RITUAL</span>}</span><span className="service-description">{service.descripcion}</span><span className="service-duration">{service.duracion}</span></span><span className="service-price">{service.precio}<Icon name="diagonal" size={20} /></span></button>)}<p className="catalog-note">Duraciones orientativas. Consulta los detalles del servicio antes de tu visita.</p></div>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
        <div className="container experience-grid">
          <div className="experience-copy" data-reveal><span className="eyebrow">02 / LA EXPERIENCIA NÓRDEN</span><h2 id="experience-title">Más que sentarte<br />en una <em>silla.</em></h2><p>Un espacio para bajar el ritmo y afinar los detalles. Porque el mejor estilo es el que se siente tuyo, también cuando sales del estudio.</p><a className="text-link" href="#reservas">Regálate ese momento<Icon name="diagonal" size={18} /></a><div className="experience-signature"><Icon name="north" size={60} /><span>OFICIO EN LAS MANOS.<br />INTENCIÓN EN CADA DETALLE.</span></div></div>
          <div className="experience-steps" data-reveal>{[{ title: 'Primero, te escuchamos.', text: 'Tu rutina, tus referencias y lo que buscas. Encontramos un punto de partida contigo, antes de empezar.' }, { title: 'Después, damos forma.', text: 'Textura, proporción y acabado. Un corte que acompaña tu cabello y tu manera de llevarlo.' }, { title: 'Te llevas algo más.', text: 'Ideas sencillas para peinarte y cuidar tu look. Para que ese buen día de cabello dure más de un día.' }].map((step, index) => <div className="experience-step" key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div>
        </div>
      </section>

      <section className="section lookbook-section" id="estilos" aria-labelledby="looks-title">
        <div className="container">
          <div className="section-heading" data-reveal><div><span className="eyebrow">03 / TU PRÓXIMA REFERENCIA</span><h2 id="looks-title">El estilo no se copia.<br /><span className="muted-heading">Se hace tuyo.</span></h2></div><div className="lookbook-intro"><p>Encuentra una idea. Nosotros te ayudamos<br />a adaptarla a tu cabello.</p><div className="filter-tabs" role="group" aria-label="Filtrar referencias de estilo">{categories.map((item) => <button type="button" aria-pressed={category === item} key={item} onClick={() => setCategory(item)}>{item}<span>{item === 'Todos' ? '03' : item === 'Cortes' ? '02' : '01'}</span></button>)}</div></div></div>
          <div className="looks-grid">{looks.filter((look) => category === 'Todos' || look.category === category).map((look, index) => <article className="look-card" key={look.title}><div className="look-photo"><Image src={look.image} alt={look.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw" style={{ objectPosition: look.position }} /><span className="look-number">N / 0{index + 1}</span><button type="button" className="look-select" onClick={() => book(look.service)} aria-label={`Elegir ${look.title}`}><Icon name="diagonal" size={23} /></button><span className="look-tag">{look.tag}</span></div><div className="look-info"><h3>{look.title}</h3><p>{look.description}</p></div></article>)}</div>
          <p className="lookbook-note">Un moodboard de inspiración. Fotografías de referencia; cada resultado se adapta a ti.</p>
        </div>
      </section>

      <section className="advisor-section" id="asesor" aria-labelledby="advisor-title">
        <div className="container advisor-grid">
          <div className="advisor-copy" data-reveal><span className="eyebrow"><Icon name="spark" size={16} />04 / UNA IDEA ANTES DE LA SILLA</span><h2 id="advisor-title">Tu próximo look<br />empieza con<br /><em>una pregunta.</em></h2><p>¿Un cambio de estilo? ¿Una barba más definida? Conversa con nuestro asesor de IA y llega con una idea más clara.</p><ul className="advisor-benefits"><li><Icon name="check" size={16} />Ideas según tu textura y tu rutina</li><li><Icon name="check" size={16} />Orientación sobre nuestros servicios</li><li><Icon name="check" size={16} />Consejos para cuidarte en casa</li></ul><span className="advisor-disclaimer">Tu barbero da el toque final. El asesor no confirma reservas.</span></div>
          <div data-reveal><StyleAdvisor /></div>
        </div>
      </section>

      <section className="section care-section" id="cuidado" aria-labelledby="care-title"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">05 / EL ESTILO CONTINÚA EN CASA</span><h2 id="care-title">Pequeños hábitos.<br /><span className="muted-heading">Una gran diferencia.</span></h2></div><p>Lo que haces entre visitas<br />también es parte del resultado.</p></div><div className="care-grid">{care.map((tip) => <article className="care-card" key={tip.number} data-reveal><div className="care-top"><span>{tip.number} / GUÍA NÓRDEN</span><Icon name={tip.icon} size={26} /></div><h3>{tip.title}</h3><p>{tip.text}</p><span className="care-tag">{tip.tag}<Icon name="plus" size={16} /></span></article>)}</div></div></section>

      <section className="faq-section" id="preguntas" aria-labelledby="faq-title"><div className="container faq-grid"><div data-reveal><span className="eyebrow">06 / TODO CLARO</span><h2 id="faq-title">Antes de<br />tu visita.</h2><p>Las buenas experiencias<br />empiezan sin dudas.</p><span className="faq-mark" aria-hidden="true">?</span></div><div className="faq-list" data-reveal>{PREGUNTAS.map((item, index) => <details key={item.pregunta}><summary><span className="faq-number">0{index + 1}</span><span>{item.pregunta}</span><Icon name="plus" size={20} /></summary><p>{item.respuesta}</p></details>)}</div></div></section>

      <section className="booking-section" id="reservas" aria-labelledby="booking-title"><div className="container booking-grid"><div className="booking-copy" data-reveal><span className="eyebrow">07 / UN MOMENTO PARA TI</span><h2 id="booking-title">Nos vemos<br />en la <em>silla.</em></h2><p>Elige tu ritual, encuentra tu momento<br />y deja que el siguiente paso<br />sea sentirte bien.</p><div className="booking-promises"><span><Icon name="calendar" size={19} />Solicita tu horario online</span><span><Icon name="scissors" size={19} />Un servicio pensado para ti</span><span><Icon name="check" size={19} />Confirmación por el estudio</span></div><div className="booking-reminder"><span className="eyebrow">¿ES TU PRIMERA VEZ?</span><p>Trae una idea, una foto o simplemente ganas de cambiar. Te ayudamos a encontrar tu norte.</p></div><Brand compact /></div><div className="booking-card" data-reveal><BookingForm selectedService={selectedService} onServiceChange={setSelectedService} /></div></div></section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-top"><a href="#inicio" aria-label="NÓRDEN, volver al inicio"><Brand /></a><p>Buen estilo. Sin complicaciones.</p><a className="back-top" href="#inicio">Vuelve al norte<Icon name="arrow" size={17} style={{ transform: 'rotate(-90deg)' }} /></a></div><div className="footer-bottom"><span>NÓRDEN BARBER STUDIO</span><nav aria-label="Enlaces del pie de página"><a href="#servicios">Servicios</a><a href="#asesor">Asesor IA</a><a href="#preguntas">Preguntas frecuentes</a></nav><span>HECHO CON INTENCIÓN.</span></div></div></footer>
  </div>;
}
