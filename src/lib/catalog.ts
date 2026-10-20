export const SERVICIOS = [
  { id: 'corte', nombre: 'Corte Ejecutivo', precio: '$250', duracion: '35 min aprox.', descripcion: 'Tijera, máquina y un acabado pensado para tu textura y tu día a día.', detalle: 'Consulta de estilo · Corte · Peinado', categoria: 'Cortes' },
  { id: 'barba', nombre: 'Perfilado de Barba', precio: '$180', duracion: '25 min aprox.', descripcion: 'Contornos definidos y proporciones que acompañan la forma de tu rostro.', detalle: 'Diseño · Perfilado · Hidratación', categoria: 'Barba' },
  { id: 'combo', nombre: 'Corte + Barba + Toalla', precio: '$400', duracion: '60 min aprox.', descripcion: 'El ritual completo. Un nuevo corte, una barba a punto y una pausa merecida.', detalle: 'Corte · Barba · Toalla caliente', categoria: 'Rituales' },
  { id: 'facial', nombre: 'Limpieza Facial Express', precio: '$200', duracion: '25 min aprox.', descripcion: 'Una pausa de cuidado facial para complementar tu próxima visita.', detalle: 'Limpieza · Cuidado · Acabado fresco', categoria: 'Rituales' },
  { id: 'premium', nombre: 'Tratamiento Royal VIP', precio: '$600', duracion: '75 min aprox.', descripcion: 'Tiempo extra para cuidar cada detalle. Consulta los pasos del ritual al reservar.', detalle: 'Atención extendida · Asesoría personal', categoria: 'Rituales' },
] as const;

export const PREGUNTAS = [
  { pregunta: '¿Necesito saber qué corte quiero?', respuesta: 'Para nada. Trae una referencia o cuéntanos cómo te gusta llevar el cabello, cuánto tiempo dedicas a peinarte y qué quieres cambiar. También puedes explorar ideas con nuestro asesor de estilo IA antes de tu visita.' },
  { pregunta: '¿Cómo funciona la reserva?', respuesta: 'Elige un servicio, una fecha futura y deja tus datos de contacto. Al enviar, tu solicitud se guarda. El estudio debe confirmar contigo la disponibilidad; solicitar un horario no garantiza que esté libre.' },
  { pregunta: '¿Cuánto dura cada servicio?', respuesta: 'Las duraciones del catálogo son orientativas. El tiempo final depende del largo, la textura y el trabajo que necesite tu cabello o tu barba. Si buscas un cambio importante, coméntalo al llegar.' },
  { pregunta: '¿Cómo me preparo para mi visita?', respuesta: 'Ven con el cabello seco y sin exceso de productos. Una o dos fotos de referencia ayudan a explicar la idea. Si tienes sensibilidad a algún producto, avísanos antes de comenzar.' },
  { pregunta: '¿La IA puede reservar por mí?', respuesta: 'El asesor te ayuda a comparar estilos y elegir servicios. Las solicitudes de reserva se realizan únicamente en el formulario. La IA no consulta la agenda ni confirma horarios.' },
];
