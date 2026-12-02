/**
 * Contenido del cliente vital-veterinaria.
 * Fuente: brief.md (intake congelado). Sin lorem, sin relleno, sin cifras redondas.
 * Reglas B1/B8: sin guiones dentro de las frases, voz activa, sin signos de admiracion.
 * El NAP se escribe exactamente como en la ficha de Google.
 */

export const nap = {
  brandTop: 'VITAL',
  brandSub: 'Clínica Veterinaria · Villeta',
  address: 'Cra. 9 #5 -17, Villeta, Cundinamarca',
  plusCode: '2G6G+6H',
  phonePrimaryDisplay: '311 4756611',
  phonePrimaryHref: 'tel:+573114756611',
  phoneSecondaryDisplay: '312 3074701',
  phoneSecondaryHref: 'tel:+573123074701',
  whatsappHref: 'https://wa.link/tsg1gw',
  instagram: 'https://www.instagram.com/veterinaria_vital/',
  hoursShort: 'Abierto 24 horas, todos los días',
  rating: '4,5 en Google con 18 reseñas',
  followers: '7.260 seguidores en Instagram',
  formUrl: 'https://oqpia.dubanfcc.xyz/widget/form/C4LObFZBIiHpCitjCcHE',
};

export const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas', href: '#preguntas' },
];

export const hero = {
  eyebrow: 'Urgencias 24h · Villeta y La Vega',
  headlineTop: 'Tu mascota atendida hoy',
  headlineBottom: 'a cualquier hora',
  sub: 'Clínica veterinaria abierta 24 horas en Villeta. Consulta, urgencias, cirugía y ortopedia con el Dr. Francisco Martínez. Escríbenos y te respondemos en minutos.',
  ctaLabel: 'Agendar cita',
  proof: ['Abierto ahora las 24 horas', 'Especialistas en ortopedia', 'Respuesta en minutos'],
};

export const trustStrip = {
  areaLabel: 'Atendemos',
  areas: ['Villeta', 'La Vega'],
  specialties: ['Urgencias 24h', 'Ortopedia', 'Cirugía', 'Hospitalización'],
};

export const taglineLines = [
  'Si tu mascota se enferma a las tres de la mañana,',
  'aquí hay un médico despierto esperándola.',
];

export const problemSolution = {
  eyebrow: 'Por qué importa',
  title: 'En una urgencia no puedes esperar al próximo día hábil',
  problemTitle: 'Lo que pasa hoy en Villeta',
  problems: [
    'El veterinario de confianza contesta al otro día y la mascota empeora mientras tanto.',
    'Tocan la puerta de una clínica cerrada con un perro que no respira bien, y nadie responde.',
    'Un caso ortopédico termina en Bogotá, con cuatro horas de viaje y el animal sufriendo en el carro.',
    'Cada servicio está en un lugar distinto: la consulta en un lado, los rayos en otro, el baño en otro.',
  ],
  solutionTitle: 'Lo que encuentra aquí',
  solutions: [
    'Un equipo que vive en la clínica y atiende urgencias a cualquier hora, incluidos festivos.',
    'Cirugía y ortopedia veterinaria en Villeta, con el Dr. Francisco Martínez al frente.',
    'Diagnóstico, laboratorio, hospitalización y peluquería bajo un mismo techo.',
    'Un formulario que entra directo al sistema: su caso no se pierde entre chats.',
  ],
};

export const benefits = {
  eyebrow: 'Lo que ganas',
  title: 'Cuatro razones para traerla aquí',
  items: [
    {
      icon: 'clock',
      title: 'Abierto de verdad 24 horas',
      body: 'No es un contestador. Alguien recibe tu llamada a las tres de la mañana y atiende a tu mascota ese mismo momento.',
    },
    {
      icon: 'bone',
      title: 'Ortopedia con especialista',
      body: 'Fracturas y problemas de movilidad se resuelven en Villeta con el Dr. Francisco Martínez, sin viajar a Bogotá.',
    },
    {
      icon: 'first-aid',
      title: 'Todo en un solo lugar',
      body: 'Consulta, rayos, laboratorio, cirugía, hospitalización, baño y tienda. Un solo viaje y un solo historial.',
    },
    {
      icon: 'chat-circle-dots',
      title: 'Tu cita no se pierde',
      body: 'El formulario cae directo al sistema de la clínica y queda registro para los recordatorios de vacunas y controles.',
    },
  ],
};

export const services = {
  eyebrow: 'Servicios',
  title: 'Ocho servicios bajo un mismo techo',
  intro:
    'Desde una consulta de rutina hasta una cirugía de urgencia. La clínica está equipada para resolver el caso completo sin remitirte a otra ciudad.',
  items: [
    {
      icon: 'stethoscope',
      title: 'Consulta médica',
      body: 'Examen general, diagnóstico y plan de tratamiento con historia clínica de tu mascota.',
    },
    {
      icon: 'siren',
      title: 'Urgencias 24 horas',
      body: 'Atención inmediata y hospitalización con monitoreo, cualquier día y a cualquier hora.',
    },
    {
      icon: 'bone',
      title: 'Cirugía y ortopedia',
      body: 'Procedimientos programados y de urgencia, con especialidad en huesos y articulaciones.',
    },
    {
      icon: 'scan',
      title: 'Radiología y ecografía',
      body: 'Imágenes digitales en la sede para ver qué pasa por dentro sin salir de Villeta.',
    },
    {
      icon: 'flask',
      title: 'Laboratorio clínico',
      body: 'Cuadros hemáticos, química sanguínea y pruebas rápidas para decidir el tratamiento.',
    },
    {
      icon: 'tooth',
      title: 'Odontología y profilaxis',
      body: 'Limpieza dental, extracción de sarro y cuidado de encías para evitar infecciones.',
    },
    {
      icon: 'scissors',
      title: 'Peluquería y guardería',
      body: 'Baño, corte y cuidado por días cuando viajas y no puedes llevarla contigo.',
    },
    {
      icon: 'storefront',
      title: 'Pet Shop',
      body: 'Alimento, medicamentos y accesorios de las marcas que el médico recomienda.',
    },
  ],
  note: 'Las 24 horas aplican para urgencias y hospitalización. Los servicios programados se agendan por el formulario o por teléfono.',
};

export const howItWorks = {
  eyebrow: 'Cómo funciona',
  title: 'Tres pasos para que la atiendan',
  steps: [
    {
      icon: 'chat-circle-dots',
      title: 'Escríbenos',
      body: 'Llena el formulario con tu nombre, tu teléfono y qué le pasa a tu mascota. El mensaje entra directo al sistema de la clínica.',
      meta: 'Toma menos de un minuto',
    },
    {
      icon: 'first-aid',
      title: 'La atendemos hoy',
      body: 'Si es urgencia, puedes venir de una vez y el médico te recibe. Si es consulta programada, te confirmamos la hora del día.',
      meta: 'Urgencias todos los días, a toda hora',
    },
    {
      icon: 'calendar-check',
      title: 'Hacemos seguimiento',
      body: 'Queda tu historia clínica y te avisamos cuando toca vacuna, desparasitación o control después de la cirugía.',
      meta: 'Recordatorios por WhatsApp o llamada',
    },
  ],
};
export const socialProof = {
  eyebrow: 'Testimonios',
  title: 'Lo que dicen los dueños de Villeta',
  rating: 'Calificación 4,5 con 18 reseñas en Google, y 7.260 personas siguen el día a día en Instagram.',
  reviews: [
    {
      name: 'Andrés Granados',
      meta: 'Local Guide · 5 estrellas',
      stars: 5,
      text: 'En verdad muchísimas gracias por la oportuna y especial atención médica veterinaria brindada a nuestro perrito Tomás. Nos ayudaron a que nuestro perrito se salvara y sanara de su delicada situación de salud.',
    },
    {
      name: 'Valentina Ramírez',
      meta: '5 estrellas',
      stars: 5,
      text: 'Excelente atención y servicio por parte de los trabajadores, muy agradable las oficinas.',
    },
  ],
  social: [
    { label: 'Google', value: '4,5 con 18 reseñas', href: 'https://maps.google.com/?q=Clinica+Veterinaria+Vital+Villeta', icon: 'star' },
    { label: 'Instagram', value: '7.260 seguidores', href: 'https://www.instagram.com/veterinaria_vital/', icon: 'instagram-logo' },
  ],
};

export const formSection = {
  nextSteps: [
    'Recibimos tus datos en el sistema de la clínica.',
    'Te escribimos o llamamos para confirmar la hora.',
    'Si es urgencia, puedes venir de inmediato sin esperar respuesta.',
  ],
};

export const areas = {
  eyebrow: 'Ubicación',
  title: 'Estamos en el centro de Villeta',
  hours: 'Abierto 24 horas, todos los días',
  mapTitle: 'Sede principal y única sede de urgencias.',
  directionsHref: 'https://maps.google.com/?q=Cra.+9+%235+-17,+Villeta,+Cundinamarca',
  mapEmbed:
    'https://www.google.com/maps?q=Cra.%209%20%235%20-17%2C%20Villeta%2C%20Cundinamarca&output=embed',
};

export const faq = {
  eyebrow: 'Preguntas frecuentes',
  title: 'Lo que la gente pregunta antes de venir',
  intro: 'Si tu duda no está aquí, escríbenos por el formulario o llama al 311 4756611.',
  items: [
    {
      q: '¿Atienden de verdad las 24 horas, incluso festivos?',
      a: 'Sí. La clínica permanece abierta todos los días y las urgencias se atienden a cualquier hora, incluidos domingos y festivos. Si tu mascota se agrava de madrugada, puedes venir o llamar de inmediato.',
    },
    {
      q: '¿Necesito cita para una urgencia?',
      a: 'No. Las urgencias no necesitan cita. Llega con tu mascota y el médico la recibe. Si puedes, avisa por WhatsApp mientras vienes para que el equipo aliste lo necesario.',
    },
    {
      q: '¿Hacen cirugías y ortopedia en Villeta o hay que ir a Bogotá?',
      a: 'Se hacen aquí. La clínica cuenta con cirugía y ortopedia veterinaria con el Dr. Francisco Martínez, así que la mayoría de los casos de fracturas y problemas de movilidad se resuelven en Villeta.',
    },
    {
      q: '¿Cuánto cuesta una consulta?',
      a: 'Depende del caso y de los exámenes que necesite tu mascota. Escríbenos por el formulario o llama al 311 4756611 y te damos el valor antes de que vengas, sin sorpresas.',
    },
    {
      q: '¿Atienden perros y gatos, o también animales de finca?',
      a: 'Atendemos principalmente perros y gatos. Si tienes un animal de finca o un caso particular, cuéntanos por WhatsApp y te decimos si podemos recibirlo.',
    },
    {
      q: 'Mi mascota ya vino una vez y quedó una duda sobre el tratamiento. ¿Qué hago?',
      a: 'Escríbenos otra vez y pide una revisión del caso. El equipo revisa la historia clínica y te indica si necesita volver a consulta, ajustar la dosis o esperar. No dejes la duda para después.',
    },
    {
      q: '¿Tienen servicio de peluquería y guardería?',
      a: 'Sí. Hay peluquería, guardería y Pet Shop. Puedes agendar el baño o dejar a tu mascota por días mediante el formulario o por teléfono.',
    },
    {
      q: '¿Atienden a domicilio o solo en la sede?',
      a: 'La atención es en la sede de la Cra. 9 #5 -17. Si estás en Villeta o La Vega y no puedes movilizar a tu mascota, escríbenos y buscamos la mejor forma de ayudarte.',
    },
  ],
  closing:
    'Sigue el día a día de la clínica en Instagram: @veterinaria_vital, con 7.260 seguidores.',
};

export const riskReversal = {
  eyebrow: 'Nuestro compromiso',
  title: 'Lo que puedes exigirnos siempre',
  items: [
    {
      icon: 'shield-check',
      title: 'Valor antes de venir',
      body: 'Te decimos cuánto cuesta la consulta y los exámenes antes de que salgas de tu casa. Si el caso se complica, el médico te explica por qué cambia el plan.',
    },
    {
      icon: 'siren',
      title: 'Urgencia no se rechaza',
      body: 'Si es una emergencia, primero estabilizamos y después hablamos de costos y de la forma de pago.',
    },
    {
      icon: 'chat-circle-dots',
      title: 'Seguimiento postoperatorio',
      body: 'Después de una cirugía queda control incluido. Si algo no va bien, te revisamos el caso antes de que se convierta en un problema mayor.',
    },
    {
      icon: 'hospital',
      title: 'Hospitalización con reporte',
      body: 'Mientras tu mascota esté internada te enviamos reporte de su estado, para que no pases el día sin saber cómo va.',
    },
  ],
  note: 'Si tienes una molestia con la atención, cuéntaselo al Dr. Francisco Martínez directamente. La clínica responde a cada caso y busca la salida antes de que se quede sin resolver.',
};

export const finalCta = {
  headline: 'Escríbenos ahora y la atendemos hoy',
  sub: 'Llena el formulario y tu caso entra directo al sistema de la clínica. Si es una urgencia, puedes venir de una vez.',
  ctaLabel: 'Agendar cita',
  bullets: ['Abierto 24 horas', 'Villeta y La Vega', 'Respuesta en minutos'],
};

export const footerLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas frecuentes', href: '#preguntas' },
];

export const legalLinks = [
  { label: 'Política de privacidad', href: '/privacidad/' },
  { label: 'Términos y condiciones', href: '/terminos/' },
];