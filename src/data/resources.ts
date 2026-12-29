export interface ResourceItem {
  name: string;
  category: 'Diseño y prototipado' | 'Accesibilidad y contraste' | 'Referencia y formación' | 'Desarrollo y rendimiento' | 'Investigación';
  url: string;
  cost: 'Gratuita / Open source' | 'Freemium' | 'Estándar oficial gratuito';
  description: string;
}

export const RESOURCES: ResourceItem[] = [
  {
    name: 'Penpot',
    category: 'Diseño y prototipado',
    url: 'https://penpot.app/',
    cost: 'Gratuita / Open source',
    description: 'Herramienta de diseño de interfaces y prototipado de código abierto basada en estándares web (SVG, Flexbox y CSS Grid).',
  },
  {
    name: 'Figma',
    category: 'Diseño y prototipado',
    url: 'https://www.figma.com/',
    cost: 'Freemium',
    description: 'Estándar muy extendido para wireframes, sistemas de diseño, prototipos navegables y colaboración en tiempo real.',
  },
  {
    name: 'Excalidraw',
    category: 'Diseño y prototipado',
    url: 'https://excalidraw.com/',
    cost: 'Gratuita / Open source',
    description: 'Pizarra rápida ideal para dibujar flujos de usuario, sitemaps y bocetos de baja fidelidad sin perder tiempo en estilos.',
  },
  {
    name: 'W3C WAI (Web Accessibility Initiative)',
    category: 'Accesibilidad y contraste',
    url: 'https://www.w3.org/WAI/',
    cost: 'Estándar oficial gratuito',
    description: 'Documentación oficial de las pautas WCAG, tutoriales de formularios accesibles, árbol de decisión para textos alternativos y más.',
  },
  {
    name: 'WebAIM Contrast Checker',
    category: 'Accesibilidad y contraste',
    url: 'https://webaim.org/resources/contrastchecker/',
    cost: 'Estándar oficial gratuito',
    description: 'Comprobador clásico para validar relaciones de contraste WCAG AA y AAA en texto normal, texto grande y componentes gráficos.',
  },
  {
    name: 'axe DevTools / Lighthouse',
    category: 'Accesibilidad y contraste',
    url: 'https://developer.chrome.com/docs/lighthouse/overview',
    cost: 'Gratuita / Open source',
    description: 'Auditorías automáticas integradas en el navegador para detectar fallos frecuentes de accesibilidad, rendimiento y SEO básico.',
  },
  {
    name: 'Nielsen Norman Group',
    category: 'Referencia y formación',
    url: 'https://www.nngroup.com/articles/',
    cost: 'Estándar oficial gratuito',
    description: 'Biblioteca de artículos rigurosos sobre usabilidad, heurísticas, arquitectura de la información e investigación UX.',
  },
  {
    name: 'Laws of UX (en español)',
    category: 'Referencia y formación',
    url: 'https://lawsofux.com/es/',
    cost: 'Estándar oficial gratuito',
    description: 'Compendio visual de principios psicológicos aplicados a experiencias digitales, con sus orígenes y referencias.',
  },
  {
    name: 'Atomic Design — Brad Frost',
    category: 'Referencia y formación',
    url: 'https://atomicdesign.bradfrost.com/',
    cost: 'Estándar oficial gratuito',
    description: 'Libro online gratuito para entender cómo estructurar interfaces escalables basadas en componentes reutilizables.',
  },
  {
    name: 'MDN Web Docs (en español)',
    category: 'Desarrollo y rendimiento',
    url: 'https://developer.mozilla.org/es/',
    cost: 'Estándar oficial gratuito',
    description: 'Referencia imprescindible de HTML semántico, CSS responsive, accesibilidad ARIA y estándares web.',
  },
  {
    name: 'Documentación oficial de Astro',
    category: 'Desarrollo y rendimiento',
    url: 'https://docs.astro.build/es/',
    cost: 'Estándar oficial gratuito',
    description: 'Guía oficial del framework con el que está construida esta academia, ideal para proyectos rápidos y centrados en contenido.',
  },
  {
    name: 'Plantillas de investigación (guiones propios)',
    category: 'Investigación',
    url: 'https://www.usability.gov/',
    cost: 'Estándar oficial gratuito',
    description: 'Recurso público sobre métodos de diseño centrado en el usuario, planificación de pruebas y arquitectura de la información.',
  },
];
