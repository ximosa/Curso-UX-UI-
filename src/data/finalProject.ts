export interface ProjectStep {
  number: string;
  title: string;
  deliverable: string;
  guide: string;
  exampleOutput: string;
  evaluationCriteria: string[];
}

export const FINAL_PROJECT_BRIEF = {
  company: 'Clínica Dental Alameda',
  location: 'Zaragoza (centro)',
  situation:
    'Una clínica dental familiar de 4 especialistas cuenta con una web antigua de 2016: el menú tiene 11 enlaces técnicos, los precios no se mencionan, el teléfono no es pulsable en móvil, el formulario pide 12 campos (incluido DNI) y no existe reserva orientativa de primera visita.',
  goal: 'Diseñar de principio a fin una experiencia web clara, cercana, accesible y responsive que facilite pedir primera cita sin ansiedad y transmita confianza real.',
};

export const FINAL_PROJECT_STEPS: ProjectStep[] = [
  {
    number: '01',
    title: 'Investigación del usuario',
    deliverable: 'Resumen de 3 hallazgos y 5 preguntas de entrevista',
    guide: 'Identifica las dudas reales de alguien que busca dentista por urgencia o por revisión preventiva. Si tienes ocasión, pregunta a 3 conocidos cómo eligieron su última clínica.',
    exampleOutput: 'Los pacientes buscan primero si atienden urgencias, si el primer diagnóstico es claro y cómo llegar en transporte público. La jerga médica («endodoncia rotatoria») genera distancia.',
    evaluationCriteria: [
      'Las preguntas son abiertas y no sugieren la respuesta.',
      'Se separan necesidades reales de suposiciones personales.',
    ],
  },
  {
    number: '02',
    title: 'Definición de objetivos',
    deliverable: 'Tabla usuario ↔ negocio',
    guide: 'Alinea qué quiere lograr el visitante en su primera visita con el objetivo realista de la clínica.',
    exampleOutput: 'Objetivo usuario: saber si atienden mi caso y reservar sin llamadas largas. Objetivo negocio: aumentar solicitudes válidas de primera visita y reducir consultas repetidas de horario y ubicación.',
    evaluationCriteria: [
      'Existen objetivos claros tanto para la persona como para la clínica.',
      'Se define al menos una métrica ética y observable.',
    ],
  },
  {
    number: '03',
    title: 'User persona y customer journey',
    deliverable: '2 perfiles útiles + recorrido en 5 fases',
    guide: 'Crea dos perfiles breves (urgencia en móvil y revisión tranquila en casa) y mapea desde la búsqueda en Google hasta el día posterior a la visita.',
    exampleOutput: 'En el journey detectamos un vacío tras enviar el formulario: la persona no recibe confirmación inmediata de horario aproximado de llamada.',
    evaluationCriteria: [
      'Los personas incluyen frenos, contexto y dispositivo (no relleno irrelevante).',
      'El journey incluye una oportunidad de mejora concreta fuera de la portada.',
    ],
  },
  {
    number: '04',
    title: 'Arquitectura de la información',
    deliverable: 'Sitemap visual y menú de 5 enlaces',
    guide: 'Reduce el menú antiguo de 11 enlaces técnicos a un máximo de 5–6 secciones claras y traslada los avisos legales al pie de página.',
    exampleOutput: 'Inicio · Tratamientos · Equipo · Precios y dudas · Pedir cita (acción principal). Subpáginas de Tratamientos escritas con nombres cotidianos.',
    evaluationCriteria: [
      'Cualquier página clave queda a máximo 2 clics de la portada.',
      'Las etiquetas evitan jerga interna o técnica.',
    ],
  },
  {
    number: '05',
    title: 'Wireframes',
    deliverable: 'Esquemas en baja fidelidad de Inicio, Tratamientos y Pedir cita',
    guide: 'Boceta las 3 pantallas clave en papel o Penpot/Figma usando textos reales aproximados (nunca Lorem ipsum).',
    exampleOutput: 'La portada prioriza titular cercano, botón «Pedir primera visita», 3 bloques rápidos (urgencias, revisión, ubicación) y equipo real antes de listas extensas.',
    evaluationCriteria: [
      'No hay adornos de color antes de resolver la jerarquía.',
      'El formulario reduce los 12 campos originales a 3–4 esenciales.',
    ],
  },
  {
    number: '06',
    title: 'Diseño visual UI y prototipo',
    deliverable: 'Mockup con tokens y prototipo de flujo de reserva',
    guide: 'Aplica la regla 60-30-10 con paleta serena, escala tipográfica legible y conecta las 3 pantallas para simular una reserva completa (incluyendo un estado de error y uno de confirmación).',
    exampleOutput: 'Fondo `#F8FAFC`, tinta `#0F172A`, acción `#1D4ED8`, tipografía limpia sin serif, botones de 44 px de alto y mensaje de confirmación con dirección y horario.',
    evaluationCriteria: [
      'Existe consistencia en botones, campos, tarjetas y encabezados.',
      'El prototipo cubre también al menos un error o estado vacío.',
    ],
  },
  {
    number: '07',
    title: 'Diseño responsive y mobile first',
    deliverable: 'Adaptación documentada en 360 px, 768 px y 1280 px',
    guide: 'Comprueba que el menú, las tarjetas de tratamientos, el teléfono pulsable y el formulario se usan con una sola mano en móvil sin scroll horizontal.',
    exampleOutput: 'En móvil: cabecera compacta con botón «Menú», llamada directa accesible, una sola columna y formulario con teclados específicos (`tel`, `email`).',
    evaluationCriteria: [
      'Los objetivos táctiles miden al menos 44 px en acciones principales.',
      'Ningún contenido crítico desaparece al reducir pantalla.',
    ],
  },
  {
    number: '08',
    title: 'Revisión de accesibilidad',
    deliverable: 'Checklist WCAG AA completada',
    guide: 'Comprueba contraste, navegación con `Tab`, foco visible, etiquetas `<label>`, textos alternativos útiles y que ningún error dependa solo del color.',
    exampleOutput: 'Todos los textos secundarios pasan 4,5:1, el campo de correo enlaza `aria-describedby` y la foto de recepción incluye `alt` descriptivo.',
    evaluationCriteria: [
      'Paleta validada numéricamente (mínimo 4,5:1 texto normal).',
      'Orden de encabezados `H1 → H2 → H3` sin saltos arbitrarios.',
    ],
  },
  {
    number: '09',
    title: 'Pruebas de usabilidad y mejora continua',
    deliverable: 'Guion de 3 tareas + matriz de hallazgos y siguientes pasos',
    guide: 'Pide a 3–5 personas que busquen si atienden urgencias, estimen el coste de revisión y rellenen el formulario sin ayudarlas. Anota dudas y prioriza qué mejorar después.',
    exampleOutput: 'Hallazgo frecuente: 2 de 4 personas dudaron si «Pedir cita» confirmaba hora al momento o solo solicitaba llamada. Solución: aclarar «Te llamamos en 2 horas para confirmar hueco».',
    evaluationCriteria: [
      'Se registran observaciones reales, no simples gustos estéticos.',
      'Las mejoras futuras están priorizadas por impacto y esfuerzo.',
    ],
  },
];
