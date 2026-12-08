# Colección visual y arquitectura de movimiento — NÓRDEN

Seis fotografías editoriales con estética documental contemporánea en luz natural, diseñadas para armonizar con la identidad azul marino, azul cobalto, azul hielo y blanco porcelana de NÓRDEN Barber Studio.

## Archivos visuales

| Archivo | Uso en el sitio |
| --- | --- |
| `public/images/hero-editorial.webp` | Portada principal y vista previa de Tratamiento Royal VIP. |
| `public/images/ritual-towel.webp` | Menú de servicios: ritual de toalla caliente y limpieza facial. |
| `public/images/low-fade.webp` | Lookbook y vista previa de Corte Ejecutivo. |
| `public/images/textured-crop.webp` | Lookbook: textured French crop con mid fade. |
| `public/images/curly-taper.webp` | Lookbook: rizos naturales con low taper. |
| `public/images/sculpted-beard.webp` | Lookbook y vista previa de Perfilado de Barba. |

Todas las imágenes están optimizadas en formato WebP (896 × 1200 px, calidad 88) con un peso combinado de ~638 KB.

## Stack de animaciones y tecnologías de diseño

- **GSAP 3.15 (`ScrollTrigger`, `SplitText`, `ScrambleTextPlugin`, `DrawSVGPlugin`, `Flip`, `ScrollToPlugin`)**:
  - Telón editorial de entrada con trazado `DrawSVG` de la brújula NÓRDEN.
  - Titular cinético enmascarado con `SplitText` y decodificación de coordenadas con `ScrambleTextPlugin`.
  - Filtros del Lookbook animados con **GSAP `Flip`**.
  - Doble cinta marquee reactiva a la velocidad del scroll.
  - Botones magnéticos (`gsap.quickTo`), inclinación 3D sutil, lente de cursor contextual en escritorio y spotlight radial reactivo al puntero.
  - Línea de progreso vertical sincronizada al scroll en *La experiencia*, parallax multicapa y navegación suave con `ScrollToPlugin`.
- **AOS (`aos` + `aos/dist/aos.css`)**:
  - Entradas direccionales escalonadas en encabezados, menú de servicios, tarjetas de cuidado, preguntas frecuentes y secciones de asesoría/reserva, coordinadas sin conflictos con GSAP y respetando `prefers-reduced-motion`.
- **UI editorial interactiva**:
  - Visor lateral de servicios con crossfade dinámico entre fotografías reales según el servicio seleccionado/enfocado.
  - Lightbox interactivo con navegación anterior/siguiente y soporte de teclado (`←`, `→`, `Esc`).
  - Dock flotante minimalista con telemetría de progreso de lectura y accesos rápidos.
