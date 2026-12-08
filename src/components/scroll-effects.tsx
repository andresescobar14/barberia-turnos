'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollEffects({
  scope,
  refreshKey,
}: {
  scope: RefObject<HTMLDivElement | null>;
  refreshKey: string;
}) {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const element = scope.current;
      if (!element) return;

      // 1. Hero kinetic masked entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .fromTo(
          '.title-line > span',
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.14, clearProps: 'transform,opacity' },
          0.08
        )
        .fromTo(
          '[data-hero]',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, clearProps: 'transform,opacity' },
          0.2
        )
        .fromTo(
          '[data-hero-photo]',
          { clipPath: 'inset(10% 0% 0% 0% round 26px)', opacity: 0, scale: 1.04 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 26px)',
            opacity: 1,
            scale: 1,
            duration: 1.15,
            ease: 'expo.out',
            clearProps: 'clipPath,transform,opacity',
          },
          0.12
        )
        .fromTo(
          '[data-float]',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, clearProps: 'transform,opacity' },
          0.55
        );

      // 2. Smooth scroll-reveal for major sections
      element.querySelectorAll('[data-reveal]').forEach((target) => {
        if (target.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        gsap.fromTo(
          target,
          { autoAlpha: 0, y: 38 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: { trigger: target, start: 'top 90%', once: true },
          }
        );
      });

      // 3. Staggered reveal for experience steps and care cards
      const stepCards = element.querySelectorAll('[data-step-card]');
      if (stepCards.length) {
        gsap.fromTo(
          stepCards,
          { autoAlpha: 0, x: 28 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: { trigger: '.experience-timeline', start: 'top 84%', once: true },
          }
        );
      }

      const careCards = element.querySelectorAll('[data-stagger-card]');
      if (careCards.length) {
        gsap.fromTo(
          careCards,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'opacity,visibility,transform',
            scrollTrigger: { trigger: '.care-grid', start: 'top 86%', once: true },
          }
        );
      }

      // 4. Scrubbed blueprint progress line in Experience timeline
      const timelineProgress = element.querySelector('[data-timeline-progress]');
      if (timelineProgress) {
        gsap.fromTo(
          timelineProgress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.experience-timeline',
              start: 'top 72%',
              end: 'bottom 68%',
              scrub: 0.6,
            },
          }
        );
      }

      // 5. Subtle multi-layer editorial parallax
      gsap.to('.hero-image', {
        yPercent: 7,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });

      gsap.to('[data-float]', {
        y: -18,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 },
      });

      gsap.fromTo(
        '.service-feature-img',
        { yPercent: -5, scale: 1.1 },
        {
          yPercent: 5,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.service-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // 6. Top reading progress rail
      if (progress.current) {
        gsap.fromTo(
          progress.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
          }
        );
      }

      // Keep ScrollTrigger measurements accurate after fonts & dynamic content resize
      let active = true;
      const refresh = () => {
        if (active) ScrollTrigger.refresh(true);
      };
      void document.fonts.ready.then(refresh);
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
    const id = window.setTimeout(() => ScrollTrigger.refresh(true), 120);
    return () => window.clearTimeout(id);
  }, [refreshKey]);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}
