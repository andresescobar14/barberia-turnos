'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollEffects({ scope, refreshKey }: { scope: RefObject<HTMLDivElement | null>; refreshKey: string }) {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const element = scope.current;
      if (!element) return;

      gsap.fromTo('[data-hero]', { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out', clearProps: 'all' });
      gsap.fromTo('.hero-visual', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', clearProps: 'all' });

      element.querySelectorAll('[data-reveal]').forEach((target) => {
        // Conserva visibles las secciones que ya aparecen al abrir un enlace profundo.
        if (target.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        gsap.fromTo(target, { autoAlpha: 0, y: 42 }, {
          autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', clearProps: 'opacity,visibility,transform',
          scrollTrigger: { trigger: target, start: 'top 92%', once: true },
        });
      });

      gsap.to('.hero-image', { yPercent: 6, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
      gsap.fromTo('.service-feature img', { yPercent: -4, scale: 1.12 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.service-feature', start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.fromTo(progress.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: element, start: 'top top', end: 'bottom bottom', scrub: 0.2 } });

      // Recalcula cuando las fuentes, el chat o el formulario cambian la altura.
      const refresh = () => ScrollTrigger.refresh(true);
      let active = true;
      void document.fonts.ready.then(() => { if (active) refresh(); });
      const resizeObserver = new ResizeObserver(refresh);
      resizeObserver.observe(element);
      return () => {
        active = false;
        resizeObserver.disconnect();
      };
    }, scope);
    return () => media.revert();
  }, [scope]);

  useEffect(() => {
    // El filtro cambia la altura de la galería y los puntos de inicio del scroll.
    ScrollTrigger.refresh(true);
  }, [refreshKey]);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}
