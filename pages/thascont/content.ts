/**
 * Contenido de THASCONT.
 * Fuente: intake congelado con el cliente (diciembre 2026).
 * Reglas B1/B8 del skill: sin guiones dentro de las frases, voz activa,
 * sin signos de admiracion, sin testimonios ni cifras inventadas.
 * El NAP se escribe exactamente como lo entrego el cliente.
 */

const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola, quiero agendar un diagnostico contable para mi empresa.'
);

export const nap = {
  brandTop: 'THASCONT',
  brandSub: 'Contadores públicos · Villeta',
  owner: 'José Ancízar Tovar Herrera',
  address: 'Calle 4 #8 29, Villeta, Cundinamarca',
  phonePrimaryDisplay: '310 8009407',
  phonePrimaryHref: 'tel:+573108009407',
  whatsappHref: `https://wa.me/573108009407?text=${WHATSAPP_MESSAGE}`,
  email: 'thascont33@yahoo.es',
  hoursShort: 'Lunes a viernes de 8:00 a. m. a 5:30 p. m. Sábados de 8:00 a. m. a 12:30 p. m.',
  mapsHref: 'https://maps.app.goo.gl/CemaWjsfUTL5K29t6',
};

export const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Fundador', href: '#fundador' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas', href: '#preguntas' },
];

export const hero = {
  headlineTop: 'Tu empresa en regla,',
  headlineAccent: 'sin sanciones',
  headlineTail: 'de la DIAN',
  sub: 'Contabilidad, impuestos, nómina y revisoría fiscal para empresas en Villeta y todo el país. Un solo equipo, con el contador público a la cabeza de cada entrega.',
  ctaLabel: 'Hablar por WhatsApp',
  proofLabel: 'Especialistas en',
  proof: ['Revisoría fiscal', 'Gerencia tributaria', 'Auditoría forense', 'NIIF'],
};

/** Palabras de la cinta posterior a la portada: frentes reales de trabajo. */
export const ribbon = ['Renta', 'IVA', 'Retención', 'Nómina', 'ICA', 'PILA'];

export const taglineLines = [
  'Una sanción de la DIAN cuesta más',
  'que un año de contabilidad bien llevada.',
];

export const problemSolution = {
  eyebrow: 'Por qué importa',
  title: 'La contabilidad atrasada se paga dos veces',
  problemTitle: 'Lo que suele encontrar',
  problems: [
    'El contador anterior no responde y el requerimiento de la DIAN ya tiene fecha límite.',
    'La contabilidad se hace solo para declarar, así que nadie sabe cuánto gana la empresa en realidad.',
    'La nómina y los aportes quedaron atrasados y hoy generan intereses que nadie presupuestó.',
    'Un socio, un banco o quien lo requiera pide cuentas y no hay forma de explicar en qué se fue la plata.',
  ],
  solutionTitle: 'Lo que cambia con THASCONT',
  solutions: [
    'Un contador público identificado, con teléfono directo.',
    'Estados financieros mensuales con margen, flujo de caja y cartera, listos para junta, banco o quien los requiera.',
    'Nómina y seguridad social programadas antes del vencimiento, sin recargos ni intereses.',
    'Cada cifra con soporte y papeles de trabajo, para responderle a un socio, a un banco o a quien lo requiera en minutos.',
  ],
};

export const benefits = {
  eyebrow: 'Lo que ganas',
  title: 'Tres razones para cambiar de contador',
  items: [
    {
      icon: 'calendar-check',
      title: 'Cierre mensual sin atrasos',
      body: 'Estados financieros dentro de los primeros días del mes, no en marzo del año siguiente.',
    },
    {
      icon: 'receipt',
      title: 'Cero vencimientos olvidados',
      body: 'Calendario tributario armado sobre el NIT de la empresa, con aviso antes de cada fecha.',
    },
    {
      icon: 'seal-check',
      title: 'Un contador que firma',
      body: 'Todo va con tarjeta profesional y responsabilidad documentada, no con correos de un tercero.',
    },
  ],
};

export const services = {
  eyebrow: 'Servicios',
  title: 'Ocho frentes cubiertos por la misma firma',
  intro:
    'Desde la contabilidad mensual hasta un dictamen forense, sin repartir la información entre varios proveedores.',
  items: [
    {
      icon: 'calculator',
      title: 'Contabilidad y estados financieros',
      body: 'Registro mensual, conciliaciones bancarias y estados financieros bajo NIIF para pymes.',
    },
    {
      icon: 'receipt',
      title: 'Impuestos',
      body: 'Renta, IVA, retención en la fuente e ICA, con revisión de cada declaración antes de presentar.',
    },
    {
      icon: 'users-three',
      title: 'Nómina y seguridad social',
      body: 'Liquidación mensual, prestaciones, parafiscales y PILA pagados sin mora.',
    },
    {
      icon: 'shield-check',
      title: 'Revisoría fiscal',
      body: 'Vigilancia permanente para las sociedades obligadas o para las que deciden tenerla.',
    },
    {
      icon: 'compass',
      title: 'Gerencia y planeación tributaria',
      body: 'Régimen, beneficios y estructura para pagar lo justo, ni de más ni de menos.',
    },
    {
      icon: 'file-text',
      title: 'Requerimientos y procesos ante la DIAN',
      body: 'Emplazamientos, pliegos, respuestas y acompañamiento durante una fiscalización.',
    },
    {
      icon: 'magnifying-glass',
      title: 'Auditoría forense y peritajes',
      body: 'Revisión de movimientos, pruebas de fraude y dictámenes para procesos judiciales.',
    },
    {
      icon: 'chart-line-up',
      title: 'Asesoría financiera',
      body: 'Presupuesto, flujo de caja y decisiones de inversión con cifras actualizadas.',
    },
  ],
  note: 'La revisoría fiscal se contrata aparte de la contabilidad, porque la ley exige independencia entre quien registra y quien vigila.',
};

export const howItWorks = {
  eyebrow: 'Cómo funciona',
  title: 'Tres pasos para tener la empresa al día',
  steps: [
    {
      icon: 'chat-circle-dots',
      title: 'Diagnóstico sin costo',
      body: 'Reviso la última declaración, los estados financieros y el estado del RUT. Presencial en la oficina o por videollamada.',
      meta: '30 minutos, sin compromiso',
    },
    {
      icon: 'clipboard-text',
      title: 'Propuesta y calendario',
      body: 'Recibes un honorario mensual fijo por escrito, el alcance de cada servicio y las fechas de cada obligación.',
      meta: 'Todo queda documentado',
    },
    {
      icon: 'chart-line-up',
      title: 'Operación mensual',
      body: 'Contabilidad al día, impuestos presentados y un informe con margen, caja y cartera para decidir.',
      meta: 'Reporte mensual firmado',
    },
  ],
};

export const founder = {
  eyebrow: 'Quién responde',
  title: 'Quién firma lo que entregamos',
  paragraphs: [
    'José Ancízar Tovar Herrera es contador público y asesor contable, tributario y financiero. Fundó THASCONT en el año 2000 y desde entonces acompaña a empresas de Villeta y de la región en su contabilidad, sus impuestos y sus discusiones con la DIAN.',
  ],
  credentials: [
    {
      title: 'Contador público',
      meta: 'Asesor contable, tributario y financiero con tarjeta profesional vigente.',
    },
    {
      title: 'Especialista en revisoría fiscal y gerencia tributaria',
      meta: 'Vigilancia societaria y estrategia de impuestos para sociedades y grupos empresariales.',
    },
    {
      title: 'Especialista en auditoría forense',
      meta: 'Revisión de movimientos y dictámenes técnicos para procesos judiciales y disciplinarios.',
    },
    {
      title: 'Diplomado en normas internacionales NIIF',
      meta: 'Aplicación de los estándares internacionales de información financiera en pymes y sociedades.',
    },
  ],
  signatureName: 'José Ancízar Tovar Herrera',
  signatureRole: 'Contador público · THASCONT',
};

export const team = {
  eyebrow: 'El equipo',
  title: 'Las personas detrás de los números',
  intro:
    'El trabajo del mes no lo hace una sola persona. Contabilidad, nómina y revisoría se reparten en el equipo.',
};

export const teamMembers = [
  {
    key: 'ancizar',
    name: 'José Ancízar Tovar Herrera',
    role: 'Contador público',
    note: 'Revisoría fiscal, gerencia tributaria y auditoría forense.',
    alt: 'José Ancízar Tovar Herrera en la oficina de THASCONT en Villeta',
    position: 'center 28%',
  },
  {
    key: 'yuri',
    name: 'Yuri Fernanda Morera',
    role: 'Contadora pública',
    note: 'Declaraciones tributarias, información exógena y requerimientos de la DIAN.',
    alt: 'Yuri Fernanda Morera, contadora pública de THASCONT',
    position: 'center 12%',
  },
  {
    key: 'angela',
    name: 'Ángela Hernández',
    role: 'Contadora pública',
    note: 'Contabilidad de sociedades, conciliaciones bancarias y cierre mensual.',
    alt: 'Ángela Hernández, contadora pública de THASCONT',
    position: 'center 12%',
  },
  {
    key: 'alejandra',
    name: 'Alejandra Hernández',
    role: 'Tecnóloga en contabilidad',
    note: 'Nómina, seguridad social y soportes de cartera.',
    alt: 'Alejandra Hernández, tecnóloga en contabilidad de THASCONT',
    position: 'center 12%',
  },
];

export const trackRecord = {
  eyebrow: 'Trayectoria',
  title: 'Desde el año 2000 haciendo esto, no desde el mes pasado',
  intro:
    'Se construyó empresa por empresa, en Villeta, con clientes que siguen entregando su contabilidad cada mes.',
  stats: [
    { value: '26', label: 'años de ejercicio' },
    { value: '+50', label: 'empresas atendidas' },
    { value: '3', label: 'especialidades' },
  ],
  bullets: [
    'Sociedades comerciales, SAS y empresas familiares de Cundinamarca.',
    'Acompañamiento en requerimientos y fiscalizaciones de la DIAN.',
    'Dictámenes forenses solicitados por juzgados y por socios en disputa.',
  ],
};

export const areas = {
  eyebrow: 'Ubicación',
  title: 'La oficina está en el centro de Villeta',
  hours: 'Lunes a viernes de 8:00 a. m. a 5:30 p. m.',
  hoursNote: 'Sábados de 8:00 a. m. a 12:30 p. m.',
  coverageNote:
    'Documentos, firmas y radicados se manejan de forma digital.',
  mapTitle: 'Oficina de THASCONT en Villeta, a pocas cuadras del parque principal.',
  mapIframeTitle: 'Mapa de la oficina de THASCONT en Calle 4 #8 29, Villeta',
  directionsHref: 'https://maps.app.goo.gl/CemaWjsfUTL5K29t6',
  mapEmbed:
    'https://www.google.com/maps?q=Calle%204%20%238-29%2C%20Villeta%2C%20Cundinamarca&output=embed',
};

export const faq = {
  eyebrow: 'Preguntas frecuentes',
  title: 'Lo que preguntan antes de empezar',
  intro:
    'Si la duda no está aquí, escríbenos por WhatsApp al 310 8009407 y la respondemos el mismo día hábil.',
  items: [
    {
      q: '¿Trabajan con SAS ya constituidas?',
      a: 'Sí. La mayoría de los clientes son sociedades en marcha: asumimos la contabilidad, la nómina y las declaraciones, y dejamos el archivo histórico ordenado desde el primer mes.',
    },
    {
      q: '¿Qué incluye el servicio mensual de contabilidad?',
      a: 'Registro de facturas y comprobantes, conciliaciones bancarias, nómina y seguridad social, declaraciones de IVA y retención, y estados financieros mensuales.',
    },
    {
      q: '¿Cuánto cuesta?',
      a: 'Depende del número de facturas, de si hay nómina y del régimen de la empresa. En el diagnóstico te damos un honorario mensual fijo por escrito, sin cobros adicionales por consultas puntuales.',
    },
    {
      q: 'Venimos de otro contador y hay meses sin registrar. ¿Pueden asumirnos?',
      a: 'Sí, es el caso más común. Primero se hace un diagnóstico de los atrasos y después se define un plan de puesta al día, con fechas claras y sin prometer lo que no se puede cumplir.',
    },
    {
      q: '¿Contestan requerimientos y emplazamientos de la DIAN?',
      a: 'Sí. Revisamos el requerimiento, armamos la respuesta con los soportes y calculamos el beneficio de corregir antes de que la sanción quede en firme.',
    },
    {
      q: '¿Hacen revisoría fiscal?',
      a: 'Sí. Se firma como revisor fiscal con tarjeta profesional, con informes a la asamblea y seguimiento independiente de la administración.',
    },
    {
      q: '¿En qué casos se necesita auditoría forense?',
      a: 'Cuando hay descuadres que nadie explica, sospecha de fraude, disputas entre socios, procesos laborales o requerimientos de la Fiscalía. El resultado es un dictamen técnico con soporte probatorio.',
    },
    {
      q: '¿Manejan nómina y PILA?',
      a: 'Sí, con liquidación de prestaciones y aportes. Los pagos se programan para que no queden con intereses por mora.',
    },
    {
      q: '¿Atienden solo en Villeta?',
      a: 'La oficina está en Villeta y la atención es virtual para el resto del país. Los documentos y las firmas se manejan de forma digital.',
    },
    {
      q: '¿Quién responde si hay un error en una declaración?',
      a: 'El contador público, con su tarjeta profesional. Por eso cada declaración va revisada, firmada y con papeles de trabajo que sostienen cada cifra.',
    },
  ],
  closing:
    'También atendemos personas naturales obligadas a declarar renta, aunque el servicio mensual esté pensado para empresas.',
};

export const riskReversal = {
  eyebrow: 'Nuestro compromiso',
  title: 'Lo que puedes exigirnos siempre',
  items: [
    {
      icon: 'receipt',
      title: 'Honorario fijo por escrito',
      body: 'El valor mensual queda en la propuesta antes de empezar. Las consultas del mes están incluidas.',
    },
    {
      icon: 'clock',
      title: 'Respuesta dentro del horario',
      body: 'Los mensajes de lunes a viernes se responden el mismo día. Si es urgente, el teléfono directo está en esta página.',
    },
    {
      icon: 'seal-check',
      title: 'Cada cifra con soporte',
      body: 'Si un socio, un banco o quien lo requiera pregunta por un movimiento, se responde con el documento que lo respalda.',
    },
    {
      icon: 'shield-check',
      title: 'Sin sorpresas en la DIAN',
      body: 'Antes de presentar se revisa la declaración y se avisa de cualquier riesgo. Nunca se firma a ciegas.',
    },
  ],
  note: 'Si algo no cuadra, lo revisa el contador público directamente.',
};

export const finalCta = {
  eyebrow: 'Hablemos de tu empresa',
  headline: 'Cuéntanos en qué está tu contabilidad',
  sub: 'Un mensaje por WhatsApp con el nombre de la empresa y el último periodo declarado es suficiente para arrancar el diagnóstico.',
  ctaLabel: 'Escribir por WhatsApp',
  bullets: ['Diagnóstico sin costo', 'Atención virtual en todo el país', 'Respuesta el mismo día hábil'],
};

export const footerLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Fundador', href: '#fundador' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas frecuentes', href: '#preguntas' },
];

export const legalLinks = [
  { label: 'Política de privacidad', href: '/privacidad/' },
  { label: 'Términos y condiciones', href: '/terminos/' },
];
