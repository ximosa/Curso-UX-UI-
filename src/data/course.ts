export interface ModuleMeta {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado';
  duration: string;
  outcomes: string[];
  dailyAnalogy: string;
}

export const SITE = {
  brand: 'Webgae UX/UI',
  courseTitle: 'UX/UI desde cero. Aprende a diseñar experiencias digitales que funcionan',
  shortCourseTitle: 'UX/UI desde cero',
  ownerName: 'Webgae.com',
  ownerUrl: 'https://webgae.com',
  description:
    'Curso gratuito y completo de UX/UI en español de España creado por Webgae.com. Aprende experiencia de usuario, diseño de interfaces, usabilidad, responsive y accesibilidad paso a paso.',
  lang: 'es',
  locale: 'es_ES',
  firstLessonPath: 'modulos/introduccion-ux-ui/que-es-ux-y-ui/',
};

export const MODULES: ModuleMeta[] = [
  {
    slug: 'introduccion-ux-ui',
    number: '01',
    title: 'Introducción al UX/UI',
    shortTitle: 'Introducción',
    description:
      'Entiende qué diferencia la experiencia de usuario del diseño de interfaces y por qué una web atractiva puede fracasar si nadie sabe usarla.',
    level: 'Principiante',
    duration: '50 min',
    dailyAnalogy: 'Un restaurante precioso con sillas incómodas y carta ilegible.',
    outcomes: [
      'Distinguir con claridad UX, UI y diseño web.',
      'Detectar por qué una interfaz falla aunque parezca moderna.',
      'Conocer cómo colaboran los perfiles de UX y UI en proyectos reales.',
    ],
  },
  {
    slug: 'psicologia-usuario',
    number: '02',
    title: 'Psicología y comportamiento del usuario',
    shortTitle: 'Psicología UX',
    description:
      'Descubre cómo tomamos decisiones al navegar, qué genera carga cognitiva y cómo aplicar leyes UX esenciales sin caer en fórmulas simplistas.',
    level: 'Principiante',
    duration: '55 min',
    dailyAnalogy: 'Un supermercado bien señalizado frente a un almacén sin carteles.',
    outcomes: [
      'Reducir el esfuerzo mental necesario para entender una pantalla.',
      'Aplicar con criterio las leyes de Hick, Fitts, Jakob y Miller.',
      'Fomentar la confianza y reducir abandonos sin manipular al usuario.',
    ],
  },
  {
    slug: 'investigacion-ux',
    number: '03',
    title: 'Investigación UX',
    shortTitle: 'Investigación',
    description:
      'Aprende a escuchar a los usuarios antes de abrir el programa de diseño: entrevistas, encuestas útiles, análisis de competencia, personas y recorridos.',
    level: 'Principiante',
    duration: '60 min',
    dailyAnalogy: 'Un arquitecto que pregunta cómo vive la familia antes de dibujar planos.',
    outcomes: [
      'Preparar preguntas abiertas para entrevistas que revelan problemas reales.',
      'Construir user personas y mapas de recorrido basados en hechos.',
      'Transformar hallazgos de investigación en oportunidades concretas de mejora.',
    ],
  },
  {
    slug: 'arquitectura-informacion',
    number: '04',
    title: 'Arquitectura de la información',
    shortTitle: 'Arquitectura',
    description:
      'Organiza páginas, categorías, menús, sitemaps y flujos de usuario para que cualquier persona encuentre lo que busca sin dudar.',
    level: 'Principiante',
    duration: '55 min',
    dailyAnalogy: 'La señalización de una estación de tren donde llegas por primera vez.',
    outcomes: [
      'Diseñar estructuras de navegación y menús orientados a tareas reales.',
      'Crear mapas del sitio (sitemaps) que equilibran usuario y negocio.',
      'Trazar flujos de usuario completos desde la entrada hasta el objetivo.',
    ],
  },
  {
    slug: 'wireframes-prototipos',
    number: '05',
    title: 'Wireframes y prototipos',
    shortTitle: 'Wireframes',
    description:
      'Aprende a validar la estructura de inicio, servicios, fichas de producto y formularios antes de dedicar horas al color y la tipografía.',
    level: 'Intermedio',
    duration: '60 min',
    dailyAnalogy: 'El plano a lápiz de una vivienda antes de elegir pintura y muebles.',
    outcomes: [
      'Diferenciar wireframe, mockup y prototipo y saber cuándo usar cada uno.',
      'Estructurar páginas clave centradas en comprensión y acción.',
      'Convertir bocetos en prototipos navegables listos para probar.',
    ],
  },
  {
    slug: 'diseno-visual-ui',
    number: '06',
    title: 'Diseño visual UI',
    shortTitle: 'Diseño UI',
    description:
      'Domina color, tipografía, jerarquía visual, espacio en blanco, retículas, componentes reutilizables y fundamentos de design tokens.',
    level: 'Intermedio',
    duration: '75 min',
    dailyAnalogy: 'Una revista bien maquetada donde sabes en un segundo por dónde empezar a leer.',
    outcomes: [
      'Construir paletas armónicas y jerarquías tipográficas legibles en pantalla.',
      'Aplicar espacio en blanco y retículas para ordenar cualquier interfaz.',
      'Organizar componentes coherentes y design tokens reutilizables.',
    ],
  },
  {
    slug: 'usabilidad',
    number: '07',
    title: 'Usabilidad',
    shortTitle: 'Usabilidad',
    description:
      'Reduce fricciones en navegación y formularios, diseña mensajes de error claros, cubre estados de interfaz y evalúa webs con las heurísticas de Nielsen.',
    level: 'Intermedio',
    duration: '60 min',
    dailyAnalogy: 'Una puerta con tirador que solo se abre empujando sin ningún aviso.',
    outcomes: [
      'Detectar y eliminar fricciones frecuentes en webs y aplicaciones.',
      'Diseñar estados de carga, vacío, éxito y error comprensibles.',
      'Realizar una revisión heurística estructurada sobre cualquier sitio web.',
    ],
  },
  {
    slug: 'responsive-mobile-first',
    number: '08',
    title: 'Diseño responsive y mobile first',
    shortTitle: 'Responsive',
    description:
      'Aprende a diseñar primero para móvil, adaptar navegación y contenido a cualquier pantalla, mejorar la experiencia táctil y definir breakpoints.',
    level: 'Intermedio',
    duration: '55 min',
    dailyAnalogy: 'Equipaje de mano pensado para viajar ligero que luego se amplía en casa.',
    outcomes: [
      'Priorizar contenido y acciones pensando primero en pantallas pequeñas.',
      'Ajustar navegación, formularios e imágenes según el contexto táctil.',
      'Definir puntos de ruptura basados en el contenido y no en marcas de móvil.',
    ],
  },
  {
    slug: 'accesibilidad-digital',
    number: '09',
    title: 'Accesibilidad digital',
    shortTitle: 'Accesibilidad',
    description:
      'Diseña para todas las personas integrando WCAG, contraste suficiente, navegación por teclado, HTML semántico y formularios accesibles.',
    level: 'Intermedio',
    duration: '60 min',
    dailyAnalogy: 'Una rampa en la entrada que ayuda a sillas de ruedas, carritos y maletas.',
    outcomes: [
      'Entender las cuatro pautas de WCAG (perceptible, operable, comprensible, robusto).',
      'Evaluar y corregir contraste, foco de teclado y textos alternativos.',
      'Crear formularios y mensajes comprensibles sin depender solo del color.',
    ],
  },
  {
    slug: 'conversion-negocio',
    number: '10',
    title: 'Conversión y experiencia de negocio',
    shortTitle: 'Conversión',
    description:
      'Conecta el UX/UI con resultados reales de empresa en servicios, tiendas online, clínicas y comercios locales mediante persuasión ética y CRO.',
    level: 'Avanzado',
    duration: '60 min',
    dailyAnalogy: 'Un mostrador ordenado donde el cliente resuelve dudas y paga sin colas.',
    outcomes: [
      'Diseñar páginas de inicio, servicios y llamadas a la acción orientadas a claridad.',
      'Aplicar mejoras UX concretas en tiendas online y negocios locales.',
      'Distinguir persuasión honesta de patrones oscuros y medir con métricas útiles.',
    ],
  },
  {
    slug: 'testing-mejora-continua',
    number: '11',
    title: 'Testing y mejora continua',
    shortTitle: 'Testing',
    description:
      'Comprueba si un diseño funciona con pruebas de usabilidad reales, observación sin sesgos, tests A/B, analítica y priorización de mejoras.',
    level: 'Avanzado',
    duration: '55 min',
    dailyAnalogy: 'Probar un coche en carretera real antes de fabricarlo en serie.',
    outcomes: [
      'Planificar y moderar pruebas de usabilidad con presupuesto reducido.',
      'Entender qué valida un test A/B y qué límites tiene.',
      'Priorizar iteraciones según impacto en usuario y esfuerzo técnico.',
    ],
  },
  {
    slug: 'ux-ui-avanzado-profesional',
    number: '12',
    title: 'UX/UI avanzado y profesional',
    shortTitle: 'Avanzado',
    description:
      'Adopta metodologías profesionales: Design Thinking, Atomic Design, UX Writing, entrega a desarrollo, defensa de decisiones y creación de portfolio.',
    level: 'Avanzado',
    duration: '70 min',
    dailyAnalogy: 'Pasar de montar muebles sueltos a dirigir el diseño de todo un edificio.',
    outcomes: [
      'Estructurar sistemas escalables con Atomic Design y documentación clara.',
      'Escribir microcopy útil y colaborar con fluidez junto a equipos frontend.',
      'Presentar casos de estudio honestos en un portfolio profesional.',
    ],
  },
];

export function getModuleBySlug(slug: string): ModuleMeta | undefined {
  return MODULES.find((m) => m.slug === slug);
}
