'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function ScrollEffects({
  scope,
  refreshKey,
}: {
  scope: RefObject<HTMLDivElement | null>;
  refreshKey: string;
}) {
  const progressRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const curtainPercentRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(
      ScrollTrigger,
      SplitText,
      ScrambleTextPlugin,
      DrawSVGPlugin,
      ScrollToPlugin
    );

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // 1. Initialize AOS across both desktop and mobile so Windows OS animation toggles don't disable site animations
    AOS.init({
      duration: 780,
      easing: 'ease-out-cubic',
      once: true,
      offset: 64,
      disable: false,
    });

    // Scroll progress telemetry for the floating studio dock
    const updateTelemetry = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollPercent(Math.round(ratio * 100));
      setShowDock(scrollTop > 420);
    };
    updateTelemetry();
    window.addEventListener('scroll', updateTelemetry, { passive: true });

    const cleanups: Array<() => void> = [];
    let split: SplitText | null = null;
    let failsafeTimer: number | undefined;

    const ctx = gsap.context(() => {
      const element = scope.current;
      if (!element) return;

      // 2. Signature 1-Second Editorial Preloader + SplitText + ScrambleText Hero Entrance
      const titleEl = element.querySelector('[data-hero-title]');
      if (titleEl) {
        split = new SplitText(titleEl, {
          type: 'lines,words',
          linesClass: 'split-line',
        });
      }

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (curtainRef.current) {
        const curtain = curtainRef.current;
        const barFill = curtain.querySelector('.curtain-bar-fill');
        const compassPath = curtain.querySelector('.curtain-compass path');
        const counter = { value: 0 };

        // Failsafe ensures the intro curtain never gets stuck
        failsafeTimer = window.setTimeout(() => {
          curtain.style.display = 'none';
        }, 2600);

        if (compassPath) {
          heroTl.fromTo(
            compassPath,
            { drawSVG: '0%' },
            { drawSVG: '100%', duration: 0.7, ease: 'power2.inOut' },
            0
          );
        }

        if (barFill) {
          heroTl.fromTo(
            barFill,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.85, ease: 'power2.inOut' },
            0.05
          );
        }

        heroTl.to(
          counter,
          {
            value: 100,
            duration: 0.85,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (curtainPercentRef.current) {
                curtainPercentRef.current.textContent = `${String(Math.round(counter.value)).padStart(2, '0')}%`;
              }
            },
          },
          0.05
        );

        heroTl.to(
          curtain,
          {
            yPercent: -104,
            duration: 0.72,
            ease: 'expo.inOut',
            onComplete: () => {
              curtain.style.display = 'none';
              if (failsafeTimer) window.clearTimeout(failsafeTimer);
            },
          },
          0.92
        );
      }

      const heroStart = curtainRef.current ? 1.18 : 0.08;

      if (split?.words?.length) {
        heroTl.fromTo(
          split.words,
          { yPercent: 112, opacity: 0, rotateZ: 1.8 },
          {
            yPercent: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 0.92,
            stagger: 0.085,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
          },
          heroStart
        );
      }

      const scrambleTarget = element.querySelector('[data-scramble]');
      if (scrambleTarget) {
        const finalText =
          scrambleTarget.getAttribute('data-scramble') || scrambleTarget.textContent || '';
        heroTl.to(
          scrambleTarget,
          {
            duration: 1.05,
            scrambleText: {
              text: finalText,
              chars: '0123456789NORDEN°·/',
              revealDelay: 0.15,
              speed: 0.55,
            },
          },
          heroStart + 0.05
        );
      }

      heroTl
        .fromTo(
          '[data-hero]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.09, clearProps: 'transform,opacity' },
          heroStart + 0.18
        )
        .fromTo(
          '[data-hero-photo]',
          { clipPath: 'inset(12% 0% 0% 0% round 24px)', opacity: 0, scale: 1.06 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            scale: 1,
            duration: 1.15,
            ease: 'expo.out',
            clearProps: 'clipPath,transform,opacity',
          },
          heroStart + 0.06
        )
        .fromTo(
          '[data-float]',
          { y: 30, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          },
          heroStart + 0.48
        );

      // 3. DrawSVG animation for architectural compass emblems on scroll
      element.querySelectorAll<SVGPathElement>('[data-draw-svg] path').forEach((path) => {
        gsap.fromTo(
          path,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: path.closest('[data-draw-svg]'),
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // 4. Scrubbed multi-layer parallax & architectural motion
      gsap.to('.hero-image', {
        yPercent: 8,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 },
      });

      gsap.to('[data-float]', {
        y: -26,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.9 },
      });

      gsap.to('.hero-aura', {
        yPercent: 22,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });

      gsap.to('.experience-compass-spin', {
        rotation: 135,
        ease: 'none',
        scrollTrigger: {
          trigger: '.experience-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      // Experience timeline vertical rail + active node lighting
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
              scrub: 0.55,
            },
          }
        );
      }

      element.querySelectorAll('[data-step-card]').forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 68%',
          end: 'bottom 35%',
          toggleClass: 'is-step-active',
        });
      });

      // Services editorial image internal parallax
      gsap.fromTo(
        '.service-showcase-media',
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 5,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.service-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      // Scroll-velocity reactive dual marquee ribbons
      const marqueeForward = element.querySelector('.marquee-track-forward');
      const marqueeReverse = element.querySelector('.marquee-track-reverse');
      let forwardTween: gsap.core.Tween | null = null;
      let reverseTween: gsap.core.Tween | null = null;

      if (marqueeForward) {
        forwardTween = gsap.to(marqueeForward, {
          xPercent: -50,
          repeat: -1,
          duration: 30,
          ease: 'none',
        });
      }
      if (marqueeReverse) {
        reverseTween = gsap.fromTo(
          marqueeReverse,
          { xPercent: -50 },
          { xPercent: 0, repeat: -1, duration: 34, ease: 'none' }
        );
      }

      if (forwardTween || reverseTween) {
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = Math.min(4.2, 1 + Math.abs(self.getVelocity()) / 650);
            if (forwardTween) {
              gsap.to(forwardTween, { timeScale: boost, duration: 0.25, overwrite: true });
              gsap.to(forwardTween, { timeScale: 1, duration: 1.1, delay: 0.15, overwrite: 'auto' });
            }
            if (reverseTween) {
              gsap.to(reverseTween, { timeScale: boost, duration: 0.25, overwrite: true });
              gsap.to(reverseTween, { timeScale: 1, duration: 1.1, delay: 0.15, overwrite: 'auto' });
            }
          },
        });
      }

      // Colossal footer wordmark subtle architectural rise
      const wordmark = element.querySelector('.footer-wordmark');
      if (wordmark) {
        gsap.fromTo(
          wordmark,
          { y: 44, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.site-footer',
              start: 'top 92%',
              end: 'bottom bottom',
              scrub: 0.7,
            },
          }
        );
      }

      // Top reading progress bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          }
        );
      }

      // 5. Desktop fine-pointer interactions: Magnetic buttons, 3D tilt, Pointer spotlight, Custom Cursor Lens
      if (finePointer) {
        element.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((node) => {
          const xTo = gsap.quickTo(node, 'x', { duration: 0.45, ease: 'power3.out' });
          const yTo = gsap.quickTo(node, 'y', { duration: 0.45, ease: 'power3.out' });
          const onMove = (e: MouseEvent) => {
            const rect = node.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            xTo(dx * 0.18);
            yTo(dy * 0.22);
          };
          const onLeave = () => {
            xTo(0);
            yTo(0);
          };
          node.addEventListener('mousemove', onMove);
          node.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            node.removeEventListener('mousemove', onMove);
            node.removeEventListener('mouseleave', onLeave);
          });
        });

        element.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
          const rxTo = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
          const ryTo = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
          const onMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            rxTo(-py * 5.5);
            ryTo(px * 5.5);
          };
          const onLeave = () => {
            rxTo(0);
            ryTo(0);
          };
          card.addEventListener('mousemove', onMove);
          card.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            card.removeEventListener('mousemove', onMove);
            card.removeEventListener('mouseleave', onLeave);
          });
        });

        element.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((surface) => {
          const onMove = (e: MouseEvent) => {
            const rect = surface.getBoundingClientRect();
            surface.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            surface.style.setProperty('--my', `${e.clientY - rect.top}px`);
          };
          surface.addEventListener('mousemove', onMove);
          cleanups.push(() => surface.removeEventListener('mousemove', onMove));
        });

        const cursor = cursorRef.current;
        const label = cursorLabelRef.current;
        if (cursor && label) {
          const xTo = gsap.quickTo(cursor, 'x', { duration: 0.24, ease: 'power3.out' });
          const yTo = gsap.quickTo(cursor, 'y', { duration: 0.24, ease: 'power3.out' });

          const onPointerMove = (e: MouseEvent) => {
            cursor.classList.add('is-visible');
            xTo(e.clientX);
            yTo(e.clientY);

            const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]');
            if (target) {
              const text = target.getAttribute('data-cursor') || '';
              if (label.textContent !== text) label.textContent = text;
              cursor.classList.add('is-expanded');
            } else {
              cursor.classList.remove('is-expanded');
            }
          };
          const onPointerLeave = () => {
            cursor.classList.remove('is-visible', 'is-expanded');
          };

          window.addEventListener('mousemove', onPointerMove, { passive: true });
          document.addEventListener('mouseleave', onPointerLeave);
          cleanups.push(() => {
            window.removeEventListener('mousemove', onPointerMove);
            document.removeEventListener('mouseleave', onPointerLeave);
          });
        }
      }

      // Keep ScrollTrigger & AOS synced after fonts/resizes
      let active = true;
      const refresh = () => {
        if (!active) return;
        ScrollTrigger.refresh(true);
        AOS.refresh();
      };
      void document.fonts.ready.then(refresh);
      const resizeObserver = new ResizeObserver(refresh);
      resizeObserver.observe(element);
      cleanups.push(() => {
        active = false;
        resizeObserver.disconnect();
      });
    }, scope);

    return () => {
      window.removeEventListener('scroll', updateTelemetry);
      if (failsafeTimer) window.clearTimeout(failsafeTimer);
      split?.revert();
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [scope]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh(true);
      AOS.refresh();
    }, 140);
    return () => window.clearTimeout(id);
  }, [refreshKey]);

  function scrollToSection(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: target, offsetY: 82 },
      ease: 'power3.inOut',
    });
  }

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />

      <div className="intro-curtain" ref={curtainRef} aria-hidden="true">
        <div className="curtain-grid" />
        <div className="curtain-inner">
          <svg
            className="curtain-compass"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 3 8 18-8-5-8 5 8-18Zm0 0v13" />
          </svg>
          <span className="curtain-brand">NÓRDEN · BARBER STUDIO</span>
          <div className="curtain-bar">
            <div className="curtain-bar-fill" />
          </div>
          <span className="curtain-percent" ref={curtainPercentRef}>
            00%
          </span>
        </div>
      </div>

      <div className="cursor-lens" ref={cursorRef} aria-hidden="true">
        <span ref={cursorLabelRef} />
      </div>

      <aside
        className={`floating-dock${showDock ? ' is-visible' : ''}`}
        aria-label="Accesos rápidos"
      >
        <span className="dock-progress" aria-label={`Progreso de lectura ${scrollPercent}%`}>
          {String(scrollPercent).padStart(2, '0')}%
        </span>
        <span className="dock-divider" aria-hidden="true" />
        <button
          type="button"
          className="dock-link"
          onClick={() => scrollToSection('asesor')}
        >
          Asesor IA
        </button>
        <button
          type="button"
          className="dock-cta"
          onClick={() => scrollToSection('reservas')}
        >
          Reservar
        </button>
      </aside>
    </>
  );
}
