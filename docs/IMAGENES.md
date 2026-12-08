# Colección visual NÓRDEN

Seis fotografías editoriales con estética documental contemporánea en luz natural, diseñadas para armonizar con la identidad azul y blanca de NÓRDEN Barber Studio. Son referencias de estilo y atmósfera del estudio.

## Archivos finales

| Archivo | Uso en el sitio |
| --- | --- |
| `public/images/hero-editorial.webp` | Portada principal: barbero en acción realizando un acabado a tijera y peine con luz natural. |
| `public/images/ritual-towel.webp` | Menú de servicios: ritual de toalla caliente con vapor suave en el estudio. |
| `public/images/low-fade.webp` | Lookbook: low skin fade con degradado limpio y textura natural. |
| `public/images/textured-crop.webp` | Lookbook: textured French crop con mid fade en luz natural. |
| `public/images/curly-taper.webp` | Lookbook: rizos naturales con taper preciso en sienes y nuca. |
| `public/images/sculpted-beard.webp` | Lookbook: barba corta perfilada y corte clásico degradado. |

Todas las imágenes están optimizadas en formato WebP (896 × 1200 px, calidad 88) para un peso combinado aproximado de 638 KB. Next.js genera automáticamente variantes responsivas según el dispositivo.

## Animaciones y tipografía

- `src/components/scroll-effects.tsx`: GSAP con ScrollTrigger — entrada enmascarada de portada, revelación por clip-path, barra de progreso superior, línea vertical sincronizada al scroll en *La experiencia*, parallax multicapa y respeto total a `prefers-reduced-motion`.
- `src/app/layout.tsx`: `Space Grotesk` (titulares arquitectónicos), `Instrument Serif` en cursiva (acentos editoriales), `Manrope` (cuerpo legible) y `Geist Mono` (coordenadas e índices técnicos).
- `src/app/globals.css`: sistema visual azul marino, azul cobalto, azul hielo y blanco porcelana con marquee infinito, tarjetas reactivas de servicios, acordeón fluido y visor modal de estilos.
