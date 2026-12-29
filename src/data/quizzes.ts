import type { QuizQuestion } from '../components/QuizWidget.astro';

export interface QuizSection {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export const QUIZ_SECTIONS: QuizSection[] = [
  {
    id: 'bloque-fundamentos',
    title: 'Bloque 1 · Fundamentos, psicología e investigación UX',
    description: 'Comprueba si dominas la diferencia entre UX y UI, las leyes esenciales y cómo investigar sin sesgos.',
    questions: [
      {
        id: 'q1',
        question: 'Una web tiene colores modernos y fotografías llamativas, pero los clientes no encuentran el precio ni saben cómo pedir cita. ¿Dónde está el fallo principal?',
        options: [
          'En la falta de animaciones llamativas en la portada.',
          'En la experiencia de usuario (UX) y la arquitectura de la información.',
          'En no usar al menos cuatro tipografías diferentes.',
        ],
        correctIndex: 1,
        explanation: 'La estética visual (UI) no compensa una estructura confusa ni la ausencia de información clave para tomar decisiones (UX).',
      },
      {
        id: 'q2',
        question: '¿Qué describe correctamente la Ley de Jakob?',
        options: [
          'Un menú principal nunca debe superar cinco enlaces.',
          'Las personas esperan que tu web funcione de manera similar a otros sitios que ya utilizan.',
          'Todos los botones de una página deben ocupar el ancho completo.',
        ],
        correctIndex: 1,
        explanation: 'Aprovechar convenciones conocidas (logotipo arriba a la izquierda, etiquetas claras) reduce la curva de aprendizaje.',
      },
      {
        id: 'q3',
        question: '¿Cuál es una mejor pregunta para una entrevista de usuario?',
        options: [
          '«¿Te gustaría que añadiéramos un botón flotante para reservar más rápido?»',
          '«¿Verdad que esta pantalla resulta muy intuitiva?»',
          '«Cuéntame cómo reservaste tu última cita y qué fue lo que más te costó.»',
        ],
        correctIndex: 2,
        explanation: 'Preguntar por experiencias pasadas reales evita inducir respuestas de cortesía y descubre problemas concretos.',
      },
      {
        id: 'q4',
        question: '¿Qué hace útil a un user persona?',
        options: [
          'Incluir el nombre de su mascota y su serie favorita.',
          'Resumir objetivos, frenos, dudas y contexto real que influyen en decisiones de diseño.',
          'Crear al menos diez perfiles distintos para cubrir todas las edades.',
        ],
        correctIndex: 1,
        explanation: 'Todo dato en un persona debería cambiar qué texto escribes, qué prioridad das o cómo estructurar un flujo.',
      },
    ],
  },
  {
    id: 'bloque-estructura-ui',
    title: 'Bloque 2 · Arquitectura, wireframes y diseño visual UI',
    description: 'Evalúa tu criterio sobre menús, wireframes, color, jerarquía visual y design tokens.',
    questions: [
      {
        id: 'q5',
        question: '¿Para qué sirve principalmente un wireframe?',
        options: [
          'Definir la estructura, prioridades y flujos antes de invertir tiempo en estética final.',
          'Enseñar la paleta de colores corporativa definitiva.',
          'Comprobar la velocidad de carga del servidor.',
        ],
        correctIndex: 0,
        explanation: 'Un wireframe de baja fidelidad permite corregir carencias de orden y contenido de forma rápida y barata.',
      },
      {
        id: 'q6',
        question: 'Según la regla 60-30-10 aplicada al color en UI, ¿dónde se usa normalmente el 10%?',
        options: [
          'En el fondo de toda la página web.',
          'En todos los títulos y párrafos largos.',
          'En puntos clave de acción (botones principales, enlaces destacados, estados activos).',
        ],
        correctIndex: 2,
        explanation: 'Concentrar el color de acento en pocas acciones hace que el siguiente paso sea evidente sin saturar la vista.',
      },
      {
        id: 'q7',
        question: '¿Qué ventaja aporta usar design tokens semánticos como `--color-action` en lugar de escribir hexadecimales sueltos?',
        options: [
          'Permite cambiar un color en un solo sitio y mantener consistencia en toda la interfaz.',
          'Hace que el diseño no necesite revisión de contraste.',
          'Sustituye completamente el trabajo de arquitectura de la información.',
        ],
        correctIndex: 0,
        explanation: 'Los tokens conectan diseño y desarrollo bajo un lenguaje compartido fácil de mantener y escalar.',
      },
      {
        id: 'q8',
        question: '¿Qué debería acompañar siempre a un párrafo cómodo de leer en escritorio?',
        options: [
          'Ancho total de pantalla de borde a borde y texto justificado.',
          'Longitud aproximada de 60–75 caracteres, alineación izquierda e interlineado 1.5–1.7.',
          'Tipografía ultrafina en gris muy claro.',
        ],
        correctIndex: 1,
        explanation: 'Controlar la medida de línea y el interlineado reduce el cansancio ocular y mejora la comprensión.',
      },
    ],
  },
  {
    id: 'bloque-usabilidad-a11y',
    title: 'Bloque 3 · Usabilidad, responsive, accesibilidad y negocio',
    description: 'Comprueba tu dominio de formularios, heurísticas, mobile first, WCAG y evaluación continua.',
    questions: [
      {
        id: 'q9',
        question: '¿Cuál es el mejor mensaje de error para un campo de correo electrónico?',
        options: [
          '«Error 422: formato no válido.»',
          '«Campo incorrecto.»',
          '«Escribe un correo electrónico válido, por ejemplo: nombre@dominio.es.»',
        ],
        correctIndex: 2,
        explanation: 'Un buen mensaje de error explica con calma qué falta y ofrece una solución inmediata sin culpar al usuario.',
      },
      {
        id: 'q10',
        question: '¿Qué relación de contraste mínima exige WCAG 2.2 AA para texto normal?',
        options: [
          '2,0 : 1',
          '3,0 : 1',
          '4,5 : 1',
        ],
        correctIndex: 2,
        explanation: 'WCAG AA exige al menos 4,5:1 para texto normal y 3:1 para texto grande y controles UI relevantes.',
      },
      {
        id: 'q11',
        question: '¿Por qué es importante diseñar pensando primero en móvil (mobile first)?',
        options: [
          'Porque obliga a priorizar contenido y acciones esenciales antes de ampliar hacia pantallas grandes.',
          'Porque así no hace falta probar la versión de escritorio.',
          'Porque permite ocultar la información de precios en teléfonos.',
        ],
        correctIndex: 0,
        explanation: 'Mobile first ayuda a clarificar jerarquías desde el inicio; nunca se trata de ocultar datos importantes en móvil.',
      },
      {
        id: 'q12',
        question: 'Si una tienda pequeña tiene muy pocas visitas mensuales, ¿qué suele aportar más valor que un test A/B?',
        options: [
          'Cambiar la paleta de colores cada semana al azar.',
          'Hacer pruebas de usabilidad con 4–5 personas reales y corregir fricciones evidentes.',
          'Añadir ventanas emergentes de urgencia falsa.',
        ],
        correctIndex: 1,
        explanation: 'Sin volumen suficiente, un test A/B no ofrece resultados fiables; observar usuarios reales detecta mejoras claras enseguida.',
      },
    ],
  },
];
