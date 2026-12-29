export interface ChallengeItem {
  id: string;
  number: string;
  level: 'Inicial' | 'Intermedio' | 'Avanzado';
  title: string;
  time: string;
  problem: string;
  objectives: string[];
  constraints: string[];
  criteria: string[];
  solution: string;
  recommendedLab: { label: string; href: string };
}

export const CHALLENGES: ChallengeItem[] = [
  {
    id: 'reto-01-boton',
    number: '01',
    level: 'Inicial',
    title: 'Mejorar el diseño de un botón',
    time: '15 min',
    problem:
      'Una página de asesoría tiene un botón gris claro con texto gris medio que dice «Enviar aquí», pequeño (26 px de alto) y pegado a otros dos botones del mismo peso.',
    objectives: [
      'Aumentar su visibilidad y claridad mediante contraste WCAG AA.',
      'Reescribir el texto para que explique exactamente qué pasará al pulsarlo.',
      'Diferenciar la acción principal de las secundarias.',
    ],
    constraints: [
      'No uses animaciones llamativas ni colores fluorescentes.',
      'Debe poder pulsarse cómodamente con el pulgar en móvil.',
    ],
    criteria: [
      'Contraste mínimo de 4,5:1 entre texto y fondo del botón.',
      'Altura táctil de al menos 44 px.',
      'Verbo concreto + resultado esperado (sin «Clic aquí»).',
    ],
    solution:
      'Botón primario sólido #1D4ED8 con texto blanco #FFFFFF (contraste > 6,5:1), altura 44 px, padding horizontal doble que el vertical y texto «Solicitar consulta gratuita». Acción secundaria como enlace discreto «Ver tarifas» con separación clara.',
    recommendedLab: { label: 'Probar en el Laboratorio de contraste y botones', href: 'laboratorio/' },
  },
  {
    id: 'reto-02-formulario',
    number: '02',
    level: 'Inicial',
    title: 'Corregir un formulario confuso',
    time: '20 min',
    problem:
      'Un taller de bicicletas pierde solicitudes porque su formulario pide 10 campos en dos columnas, usa placeholders sin etiquetas y muestra «Error 402: datos inválidos» cuando falta la arroba.',
    objectives: [
      'Reducir el formulario a los campos estrictamente necesarios.',
      'Colocar etiquetas siempre visibles y ayudas breves.',
      'Redactar un mensaje de error humano y accionable.',
    ],
    constraints: [
      'Mantener una sola columna vertical pensada primero en móvil.',
      'No depender solo del color rojo para señalar el fallo.',
    ],
    criteria: [
      'Máximo 4 campos para una primera consulta.',
      'Cada campo tiene etiqueta <label> visible asociada.',
      'El mensaje de error indica cómo solucionarlo con un ejemplo.',
    ],
    solution:
      'Dejar solo Nombre, Correo o teléfono, Qué necesitas (selector opcional) y Comentario opcional. Añadir texto de ayuda «Te respondemos hoy antes de las 19:00» y el error «Escribe un correo válido, por ejemplo: ana@dominio.es».',
    recommendedLab: { label: 'Ver Biblioteca de formularios y errores', href: 'componentes/' },
  },
  {
    id: 'reto-03-inicio',
    number: '03',
    level: 'Intermedio',
    title: 'Rediseñar una página de inicio',
    time: '35 min',
    problem:
      'Un estudio de reformas muestra en portada un eslogan abstracto («Creamos espacios que inspiran tu vida») sobre una foto muy brillante con texto blanco ilegible y sin ningún botón visible antes del primer scroll.',
    objectives: [
      'Comunicar en 5 segundos qué servicio ofrecen, en qué zona y cuál es el siguiente paso.',
      'Establecer una jerarquía visual clara y legible sobre fondo controlado.',
      'Ordenar los siguientes 3 bloques según dudas reales del cliente.',
    ],
    constraints: [
      'Primero boceto estructural (wireframe), después estilo visual.',
      'Una única llamada a la acción principal en el bloque inicial.',
    ],
    criteria: [
      'Titular concreto con ciudad/ámbito y propuesta de valor.',
      'Contraste AA verificado incluso en móvil.',
      'Bloques ordenados: propuesta → servicios/proceso → trabajos reales → contacto.',
    ],
    solution:
      'Sustituir el eslogan por «Reformas de cocina y baño en Valencia con presupuesto cerrado». Fondo blanco limpio con foto lateral en vez de texto sobre foto brillante, botón «Pedir visita y presupuesto» y enlace secundario «Ver reformas terminadas».',
    recommendedLab: { label: 'Construir en el Simulador de wireframes', href: 'laboratorio/#sim-wireframes' },
  },
  {
    id: 'reto-04-navegacion-tienda',
    number: '04',
    level: 'Intermedio',
    title: 'Mejorar la navegación de una tienda online',
    time: '30 min',
    problem:
      'Una tienda de material deportivo tiene 13 categorías mezcladas en la barra superior, provocando saltos a dos líneas en portátiles y confusión entre marcas, deportes y ofertas.',
    objectives: [
      'Reorganizar el menú superior en 5–6 enlaces claros.',
      'Proponer dónde ubicar filtros, envíos y ayuda sin saturar la cabecera.',
    ],
    constraints: [
      'Debe funcionar en una sola línea en escritorio y en menú compacto en móvil.',
      'Ningún producto habitual debe quedar escondido a más de dos pasos.',
    ],
    criteria: [
      'Agrupaciones con nombres que usa el comprador (no códigos internos).',
      'Buscador accesible y visible para quien ya sabe qué busca.',
      'Enlaces de envíos/devoluciones y contacto en zona secundaria o pie.',
    ],
    solution:
      'Agrupar en: Mujer · Hombre · Calzado · Deportes · Ofertas (5 categorías) + Buscador y Cesta. Dentro de cada listado, ofrecer filtros claros por talla, deporte, precio y disponibilidad.',
    recommendedLab: { label: 'Explorar Simulador de decisiones UX', href: 'laboratorio/#sim-decisiones' },
  },
  {
    id: 'reto-05-servicios-empresa',
    number: '05',
    level: 'Intermedio',
    title: 'Diseñar una página de servicios para una empresa',
    time: '40 min',
    problem:
      'Una asesoría fiscal para autónomos describe sus servicios con un único párrafo largo lleno de tecnicismos legales y no indica plazos, proceso ni orientación de tarifa.',
    objectives: [
      'Estructurar la página para reducir dudas y transmitir cercanía.',
      'Separar «para quién es», «qué incluye», «cómo empezamos» y «preguntas frecuentes».',
    ],
    constraints: [
      'Usa lenguaje comprensible para alguien que acaba de hacerse autónomo.',
      'Sin falsas cuentas atrás ni ofertas agresivas.',
    ],
    criteria: [
      'Lectura escaneable con párrafos breves y listas claras.',
      'Expectativa real de precio o factores que influyen en el presupuesto.',
      'Llamada a la acción acompañada de aclaración de ausencia de compromiso.',
    ],
    solution:
      'Dividir en: titular directo → 3 pasos de alta/acompañamiento → qué incluye la cuota mensual → dudas frecuentes (facturas, trimestres, cambio de gestoría) → botón «Agendar llamada de 15 min gratuita».',
    recommendedLab: { label: 'Practicar jerarquía visual', href: 'laboratorio/#sim-jerarquia' },
  },
  {
    id: 'reto-06-restaurante',
    number: '06',
    level: 'Avanzado',
    title: 'Crear un flujo de reserva para un restaurante',
    time: '45 min',
    problem:
      'Un restaurante de barrio recibe muchas visitas el viernes por la noche desde el móvil, pero su carta está en PDF pesado y para reservar obliga a registrarse con contraseña y correo.',
    objectives: [
      'Diseñar un flujo móvil de 3 pasos sin registro obligatorio.',
      'Resolver el estado «no hay mesa a esa hora» y el mensaje de confirmación.',
    ],
    constraints: [
      'Todos los controles pensados para usarse con el pulgar.',
      'Mostrar alérgenos y horario real sin obligar a descargar archivos.',
    ],
    criteria: [
      'Flujo completo: comensales → fecha/hora → nombre y teléfono → confirmación.',
      'Alternativa visible si una franja está completa.',
      'Posibilidad clara de modificar o cancelar la reserva.',
    ],
    solution:
      'Carta en HTML ligero con filtro sencillo por alérgenos. Flujo de reserva en 3 pasos cortos con huecos alternativos si el elegido está lleno y confirmación inmediata con dirección, política de cortesía y botón para llamar.',
    recommendedLab: { label: 'Probar Simulador responsive', href: 'laboratorio/#sim-responsive' },
  },
  {
    id: 'reto-07-clinica',
    number: '07',
    level: 'Avanzado',
    title: 'Rediseñar la experiencia de una clínica',
    time: '60+ min',
    problem:
      'Un reto integrador conectado directamente con el Proyecto final: reorganizar una clínica con menú técnico, poca confianza visual, formulario de 12 campos y mala accesibilidad en móvil.',
    objectives: [
      'Aplicar investigación, personas, arquitectura, wireframes, UI, responsive, WCAG y testing.',
      'Documentar la propuesta como un caso de estudio real para tu portfolio.',
    ],
    constraints: [
      'Separar la necesidad del paciente con urgencia (móvil) del paciente que compara tratamientos.',
      'Verificar contraste AA y navegación completa por teclado.',
    ],
    criteria: [
      'Incluye los 9 entregables del Proyecto final.',
      'Explica qué decisiones se descartaron y qué probarías con 5 usuarios reales.',
    ],
    solution:
      'Sigue la guía completa paso a paso con solución orientativa y rúbrica en la página del Proyecto final (Clínica Dental Alameda).',
    recommendedLab: { label: 'Abrir Proyecto final completo', href: 'proyecto-final/' },
  },
];
