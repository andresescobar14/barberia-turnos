# NÓRDEN Barber Studio

Sitio de barbería con Next.js 16.4 y React 19.3. Incluye catálogo de servicios, referencias de estilo filtrables, consejos de cuidado, preguntas frecuentes, solicitudes de reserva en Supabase y un asesor de estilo conectado a OpenAI.

## Ejecutar

Requiere Node.js 22.18 o superior (Node.js 24 recomendado).

```powershell
npm ci
# Solo si todavía no existe .env.local:
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Abre http://localhost:3000. Si ya tienes `.env.local`, conserva las credenciales de Supabase y añade únicamente las variables de OpenAI que falten.

## Configuración

| Variable | Uso |
| --- | --- |
| `OPENAI_API_KEY` | Clave privada de OpenAI. Solo la lee el servidor. |
| `OPENAI_MODEL` | Modelo del asesor. Por defecto: `gpt-5.6-terra`. |
| `NEXT_PUBLIC_SUPABASE_URL` | URL pública del proyecto Supabase existente. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública anon de Supabase; nunca la clave service role. |

**[Guía paso a paso de implementación de IA](docs/IMPLEMENTAR-IA.md)**: arquitectura, activación, pruebas, despliegue y solución de errores.

La web puede compilar sin credenciales. Sin OpenAI, el chat informa que aún no está disponible. Sin Supabase, el formulario informa que las reservas online no están disponibles. Ninguno muestra éxitos ficticios.

## Personalizar

- `src/lib/catalog.ts`: nombres, precios, descripciones, duraciones orientativas y preguntas frecuentes. El asesor lee el mismo catálogo.
- `src/app/page.tsx`: secciones, navegación y referencias de estilo.
- `src/app/globals.css`: paleta azul, párrafos de 18 px en escritorio y 16 px en móvil, tarjetas y diseño adaptable.
- `src/components/scroll-effects.tsx`: animaciones GSAP ScrollTrigger, parallax y progreso de lectura, con respeto por la preferencia de movimiento reducido.
- `src/components/booking-form.tsx`: reserva y validación de fechas futuras.
- `src/components/style-advisor.tsx`: conversación con la IA.
- `src/app/api/asesor/route.ts`: modelo e instrucciones del asesor.
- `src/lib/advisor.ts`: validación, consulta al proveedor y límite básico de frecuencia.

Las imágenes de los cortes son referencias editoriales generadas con IA, no trabajos atribuidos al negocio. Consulta [los archivos y prompts de la colección](docs/IMAGENES.md). Los precios proceden del catálogo anterior y conservan su símbolo `$`; confirma la moneda del negocio antes de publicar. Las duraciones son estimaciones editables. No se inventan reseñas, empleados, ubicación ni horarios.

## Reservas

Se conserva la tabla `turnos` y sus columnas: `nombre`, `telefono`, `servicio`, `fecha`. La fecha se convierte de hora local a ISO UTC. Revisa las políticas RLS existentes para permitir únicamente las operaciones necesarias; la clave anon no debe permitir leer datos de otros clientes.

El formulario guarda una **solicitud**, no comprueba disponibilidad ni bloquea horarios. El estudio debe confirmar el turno. La IA no tiene acceso a la agenda ni a los datos de las reservas.

## Verificación

```powershell
npm run lint
npm test
npm run build
npm start
```

Las pruebas de IA usan respuestas simuladas: no hacen llamadas de pago. Prueban entradas inválidas, roles, errores del proveedor, extracción de texto, conversación y límites de frecuencia. La prueba real requiere una clave propia.

## Despliegue en Vercel

Conecta este repositorio, utiliza el comando `npm run build` y añade las cuatro variables en la configuración del proyecto. Guarda los cambios y ejecuta un nuevo despliegue. Las variables públicas de Supabase se incorporan durante la compilación. El repositorio no incluye `.env.local`.

## Imágenes

La portada y la galería utilizan la colección propia de referencias en WebP: [archivos y prompts](docs/IMAGENES.md). La tipografía utiliza Manrope y Space Grotesk mediante `next/font`.

Se conservan los archivos anteriores de Unsplash como recursos de archivo; ya no se usan en la página:

- `public/images/barber-hero.jpg`: Chris Knight, https://unsplash.com/photos/-ucnC7PMDqE
- `public/images/barber-detail.jpg`: Mostafa Meraji, https://unsplash.com/photos/v7DgWdQL_eE
- `public/images/barber-studio.jpg`: https://images.unsplash.com/photo-1503951914875-452162b0f3f1

## Documentación

- [Next.js](https://nextjs.org/docs)
- [Responses API y generación de texto](https://developers.openai.com/api/docs/guides/text)
- [GPT-5.6 Terra](https://developers.openai.com/api/docs/models/gpt-5.6-terra)
