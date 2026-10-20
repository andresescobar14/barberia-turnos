# Colección visual NÓRDEN

Cuatro imágenes editoriales generadas con la herramienta integrada ImageGen. Son referencias de estilo, no fotografías de clientes ni trabajos atribuidos al estudio. La web lo indica en la galería y en los textos alternativos.

## Archivos finales

| Archivo | Referencia |
| --- | --- |
| `public/images/low-fade.webp` | Low skin fade con textura natural. También se utiliza en la portada. |
| `public/images/textured-crop.webp` | French crop texturizado y mid skin fade. |
| `public/images/curly-taper.webp` | Rizo natural con low taper y barba corta. |
| `public/images/sculpted-beard.webp` | Barba perfilada y corte corto con taper. También ilustra los servicios. |

Los originales generados se conservaron. Los archivos de la web mantienen el encuadre original de 1086 × 1448 píxeles y se codificaron en WebP a calidad 88, sin retocar el contenido. El conjunto pesa aproximadamente 620 KB. Next.js sirve tamaños adaptados a la pantalla.

## Prompts utilizados

### low-fade

Use case: photorealistic-natural. Asset type: portrait photograph for a premium modern blue barbershop website and haircut reference gallery. Create ONE photorealistic editorial photograph, portrait 3:4. A handsome adult Latino man age 28, three-quarter side profile facing left, with a freshly finished immaculate LOW SKIN FADE: very clean graduated blend starting close to skin around the ear, naturally textured dark short hair with modest volume on top, neatly groomed short stubble. Show the whole hairstyle, ear, neck, shoulders and upper chest with generous space above the hair, head fully inside frame. Wearing a plain charcoal crew neck shirt, no barber cape, no hands, no tools. Sophisticated dark slate-blue studio backdrop, soft neutral bright key lighting with a subtle cool rim, realistic skin and individual hair strands, sharp haircut details clearly readable, modern luxury grooming editorial, 85mm lens. A professionally finished haircut is the subject, no active cutting. No lettering, no watermark, no logos, no collage, no artificial plastic skin.

### textured-crop

Use case: photorealistic-natural. Asset type: premium barber website haircut reference photograph. ONE photorealistic portrait 3:4 editorial photograph of an adult man age 25 with light warm skin and dark brown hair, photographed in three-quarter side profile facing right. Immaculate fresh TEXTURED FRENCH CROP with a MID SKIN FADE, short separated natural matte texture on top, short slightly choppy fringe, very precise seamless fade through sides and temples, no hard part. Clean shaven, simple off-white heavyweight t-shirt. Full head, all hair, ears and neckline inside frame with breathing room above hairstyle, crop at upper chest. Modern clean slate-blue studio backdrop, professional soft bright neutral lighting, subtle cool edge light, premium grooming campaign, highly visible natural hair texture and real skin pores, 85mm photographic lens. Finished haircut, no barbers, no tools, no hands, no text, no watermarks, no collage.

### curly-taper

Use case: photorealistic-natural. Asset type: premium barber website haircut reference photograph. Create ONE photorealistic professional portrait photograph, vertical 3:4. An adult Black man age 27 in three-quarter side profile facing left, showcasing a freshly finished CURLY TOP with LOW TAPER FADE: gorgeous defined natural tight curls with moderate height on top, meticulous blended taper at the temple and nape, neat natural hairline, neatly trimmed short beard connected to sideburns. Plain dark navy t-shirt. Full hairstyle entirely in frame, head and shoulders to upper chest, room above curls. Clean dark slate-blue studio backdrop with soft bright neutral light and restrained cool rim, detailed visible fade, realistic individual curls and skin texture, warm natural skin, 85mm lens, high end men's grooming campaign. No tools, no hands, no lettering, no watermark, no collage, no exaggerated high hair.

### sculpted-beard

Use case: photorealistic-natural. Asset type: contemporary barbershop editorial reference photo. ONE professional photorealistic portrait 3:4 of an adult man age 32 with olive skin, in three-quarter side profile facing right. Immaculate modern sculpted short FULL BEARD with precise cheek contours and clean neck, expertly blended sideburns, short slicked-back dark haircut with a refined gradual taper on sides. Show detailed beard shape, entire head and hair, neck and shoulders with room above hairstyle. Wearing a plain black crew neck t-shirt. Minimal dark slate-blue studio background, soft bright neutral beauty lighting and a delicate cool rim light, visible real skin and natural facial hair strands, premium men's grooming editorial, sharp facial hair and haircut detail, 85mm lens. No tools, no hands, no lettering, no watermark, no collage.

## Animaciones y tipografía

- `src/components/scroll-effects.tsx`: GSAP con ScrollTrigger, entradas por sección, parallax y barra de progreso. Se revierte al desmontar y respeta cambios en `prefers-reduced-motion`.
- `src/app/layout.tsx`: Manrope para texto y Space Grotesk para títulos, servidas localmente por Next.js después de compilar.
- `src/app/globals.css`: párrafos principales a 18 px en escritorio y 16 px en móvil; texto del chat y controles a 16 px; notas secundarias entre 12 y 14 px.
- El filtro recalcula la altura de la página y mantiene los números originales de cada estilo.
