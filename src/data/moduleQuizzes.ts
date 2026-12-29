export interface DetailedQuizOption {
  text: string;
  feedback: string;
}

export interface DetailedQuizQuestion {
  id: string;
  type: 'Opción múltiple' | 'Verdadero o falso' | 'Caso práctico' | 'Error visual';
  question: string;
  options: DetailedQuizOption[];
  correctIndex: number;
}

export interface ModuleQuiz {
  moduleSlug: string;
  summary: string;
  questions: DetailedQuizQuestion[];
}

export const MODULE_QUIZZES: ModuleQuiz[] = [
  {
    moduleSlug: 'introduccion-ux-ui',
    summary: 'La experiencia de usuario (UX) define si el producto resuelve una necesidad con facilidad; la interfaz (UI) da forma visual e interactiva a esa solución.',
    questions: [
      {
        id: 'm1-q1',
        type: 'Opción múltiple',
        question: '¿Qué diferencia mejor el trabajo de UX frente al de UI?',
        options: [
          {
            text: 'UX organiza qué necesita la persona y cómo recorre el producto; UI define la capa visual e interactiva.',
            feedback: 'Correcto: UX abarca investigación, estructura y flujos; UI concreta color, tipografía, espaciado y componentes.',
          },
          {
            text: 'UX se encarga del código HTML y UI solo de diseñar logotipos.',
            feedback: 'No es exacto: el código suele corresponder a frontend y los logotipos a identidad de marca, aunque ambos dialogan con UX/UI.',
          },
          {
            text: 'UX solo importa en tiendas online grandes; en webs pequeñas basta con UI.',
            feedback: 'Incorrecto: en una pyme o clínica local, no encontrar el teléfono o el horario afecta directamente a sus ingresos.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm1-q2',
        type: 'Verdadero o falso',
        question: '«Si una página web tiene un diseño visual muy llamativo y moderno, automáticamente tendrá buena experiencia de usuario.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: un diseño llamativo con mensajes vagos, poco contraste o menús confusos suele generar abandono inmediato.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: la estética no compensa una estructura confusa ni la ausencia de datos clave para el visitante.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm1-q3',
        type: 'Caso práctico',
        question: 'Una empresa de mudanzas recibe visitas en el móvil pero casi nadie pide presupuesto. ¿Qué conviene revisar primero?',
        options: [
          {
            text: 'Añadir una animación de fondo en la cabecera.',
            feedback: 'No resuelve la duda principal y puede ralentizar todavía más la carga en conexiones móviles.',
          },
          {
            text: 'Si se entiende qué zonas cubren, cómo calcular precio orientativo y lo corto que es el formulario móvil.',
            feedback: 'Correcto: resolver las dudas clave y eliminar fricción en móvil suele tener mucho más impacto real.',
          },
          {
            text: 'Cambiar la tipografía corporativa por una más artística.',
            feedback: 'Si la lectura ya era aceptable, cambiar la fuente no soluciona la falta de claridad ni de confianza.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'psicologia-usuario',
    summary: 'Escaneamos páginas en busca de pistas claras, evitamos carga mental innecesaria y confiamos en patrones conocidos que respetan nuestra atención.',
    questions: [
      {
        id: 'm2-q1',
        type: 'Opción múltiple',
        question: '¿Cómo ayuda la Ley de Hick a mejorar un menú sin caer en simplismos?',
        options: [
          {
            text: 'Obliga a limitar todas las páginas de la web a exactamente tres enlaces.',
            feedback: 'Falso: es un mito habitual. Ocultar opciones necesarias obliga a hacer más clics y cuesta más tiempo.',
          },
          {
            text: 'Recomienda reducir opciones irrelevantes y agrupar el resto en categorías claras.',
            feedback: 'Correcto: no se trata de esconder contenido, sino de hacer la elección comprensible y ordenada.',
          },
          {
            text: 'Indica que todos los botones deben tener el mismo tamaño y color.',
            feedback: 'Al contrario: si todas las opciones tienen igual peso visual, cuesta más decidir qué es prioritario.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm2-q2',
        type: 'Error visual',
        question: 'Un botón de «Borrar cuenta» está pegado justo al lado del botón de «Guardar cambios» con idéntico tamaño y color azul. ¿Qué principio de ergonomía incumple principalmente?',
        options: [
          {
            text: 'Ley de Jakob, porque nadie conoce la palabra guardar.',
            feedback: 'El problema no es el vocabulario, sino el riesgo físico de pulsar el botón equivocado y la falta de diferenciación.',
          },
          {
            text: 'Ley de Fitts y prevención de errores.',
            feedback: 'Correcto: dos objetivos cercanos con igual apariencia multiplican los clics accidentales, especialmente en pantallas táctiles.',
          },
          {
            text: 'No incumple ningún principio porque ahorra espacio.',
            feedback: 'Ahorrar unos píxeles nunca justifica facilitar que una persona borre sus datos por error.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm2-q3',
        type: 'Verdadero o falso',
        question: '«Mostrar un falso contador de plazas agotándose aumenta la confianza a largo plazo en una marca.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: es un patrón oscuro. Cuando el visitante comprueba que se reinicia cada día, pierde la confianza en la empresa.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: la persuasión honesta se apoya en información verificable, no en urgencia inventada.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'investigacion-ux',
    summary: 'Investigar antes de diseñar permite descubrir problemas reales, crear personas sin relleno y detectar fricciones a lo largo de todo el recorrido.',
    questions: [
      {
        id: 'm3-q1',
        type: 'Opción múltiple',
        question: '¿Cuál es la mejor forma de preguntar en una entrevista de usuario?',
        options: [
          {
            text: '«¿Te parece que nuestro menú es súper intuitivo?»',
            feedback: 'Es una pregunta cerrada e inductora: empuja al entrevistado a responder que sí por cortesía.',
          },
          {
            text: '«¿Pagarías 20 euros al mes por esta función nueva?»',
            feedback: 'Las promesas sobre el futuro suelen ser poco fiables; conviene preguntar por conductas pasadas reales.',
          },
          {
            text: '«Cuéntame la última vez que contrataste este servicio y qué dudas tuviste antes de decidir.»',
            feedback: 'Correcto: es abierta, neutra y se apoya en una experiencia real ya vivida.',
          },
        ],
        correctIndex: 2,
      },
      {
        id: 'm3-q2',
        type: 'Verdadero o falso',
        question: '«En un user persona resulta imprescindible añadir aficiones personales aunque no influyan en el uso de la web.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: esos adornos convierten la ficha en un estereotipo artificial que el equipo deja de consultar.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: solo conviene incluir objetivos, frenos, contexto, nivel digital y dudas que cambien decisiones de diseño.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm3-q3',
        type: 'Caso práctico',
        question: '¿Qué aporta un customer journey map frente a revisar solo la página de inicio?',
        options: [
          {
            text: 'Detecta también vacíos y frustraciones antes de entrar y después de enviar un formulario o comprar.',
            feedback: 'Correcto: permite ver saltos rotos entre canales, como falta de confirmación o dificultad para cambiar una cita.',
          },
          {
            text: 'Sirve exclusivamente para elegir colores corporativos.',
            feedback: 'No: el customer journey estudia el recorrido completo y las emociones del cliente, no la paleta visual.',
          },
          {
            text: 'Elimina la necesidad de hablar con usuarios reales.',
            feedback: 'Al contrario: un buen mapa se nutre de entrevistas, reseñas y preguntas reales recibidas por soporte.',
          },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    moduleSlug: 'arquitectura-informacion',
    summary: 'Una estructura lógica de contenidos, menús claros, sitemaps y flujos completos impide que el visitante se pierda o abandone antes de tiempo.',
    questions: [
      {
        id: 'm4-q1',
        type: 'Opción múltiple',
        question: '¿Qué diferencia un sitemap de un flujo de usuario (user flow)?',
        options: [
          {
            text: 'El sitemap muestra la jerarquía de páginas; el flujo dibuja el camino paso a paso para completar una tarea.',
            feedback: 'Correcto: el primero es un mapa estático del sitio y el segundo representa recorridos, decisiones y errores.',
          },
          {
            text: 'Son exactamente dos nombres para el mismo diagrama.',
            feedback: 'Incorrecto: cumplen funciones complementarias y responden preguntas distintas.',
          },
          {
            text: 'El flujo de usuario solo sirve para desarrolladores backend.',
            feedback: 'No: ayuda a todo el equipo (cliente, UX, UI y desarrollo) a detectar callejones sin salida antes de programar.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm4-q2',
        type: 'Caso práctico',
        question: 'Una gestoría tiene un enlace en el menú llamado «División A1». ¿Qué problema presenta?',
        options: [
          {
            text: 'Ninguno, porque suena más profesional.',
            feedback: 'Un lenguaje interno distante obliga al visitante a adivinar qué contiene y genera desconfianza.',
          },
          {
            text: 'Usa jerga interna que el cliente no comprende en lugar de palabras concretas como «Autónomos» o «Fiscal».',
            feedback: 'Correcto: la navegación debe reflejar cómo busca el usuario, no el organigrama de la empresa.',
          },
          {
            text: 'Debería ponerse en negrita y mayúsculas para que se entienda mejor.',
            feedback: 'Destacar visualmente un texto confuso solo hace más visible la confusión.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm4-q3',
        type: 'Verdadero o falso',
        question: '«Los enlaces legales y políticas de privacidad deben ir en la barra de navegación superior para liberar espacio en el pie de página.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: ocupan un espacio muy valioso arriba y compiten con las tareas principales del visitante.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: el lugar esperado y habitual para avisos legales y enlaces secundarios es el pie de página.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'wireframes-prototipos',
    summary: 'Avanzar de wireframe a mockup y prototipo permite validar estructura, prioridades y flujos antes de invertir tiempo en estética y código.',
    questions: [
      {
        id: 'm5-q1',
        type: 'Opción múltiple',
        question: '¿Por qué conviene evitar el texto falso «Lorem ipsum» en los wireframes?',
        options: [
          {
            text: 'Porque los navegadores no permiten mostrar texto en latín.',
            feedback: 'Sí lo permiten; el problema es pedagógico y de diseño, no técnico.',
          },
          {
            text: 'Porque impide comprobar si los titulares se entienden y si la extensión real de los textos rompe la estructura.',
            feedback: 'Correcto: trabajar con contenido real aproximado revela pronto problemas de jerarquía y espacio.',
          },
          {
            text: 'Porque es obligatorio redactar el texto SEO definitivo desde el minuto uno.',
            feedback: 'No hace falta la versión final pulida, basta con textos realistas que representen la intención y longitud real.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm5-q2',
        type: 'Opción múltiple',
        question: '¿Qué artefacto responde mejor a la pregunta «¿sabe la persona completar la reserva sin atascarse?»?',
        options: [
          {
            text: 'Un prototipo interactivo con pantallas conectadas.',
            feedback: 'Correcto: permite observar acciones reales, dudas entre pasos y transiciones hacia confirmación o error.',
          },
          {
            text: 'Una muestra estática de la paleta de colores.',
            feedback: 'La paleta no valida si el recorrido ni las etiquetas se entienden.',
          },
          {
            text: 'El nombre del dominio elegido.',
            feedback: 'No guarda relación con probar la interacción de una tarea.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm5-q3',
        type: 'Verdadero o falso',
        question: '«En un formulario de contacto conviene usar una sola columna vertical con etiquetas visibles arriba de cada campo.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Correcto: facilita el escaneo visual de arriba abajo y evita perder el contexto al escribir.',
          },
          {
            text: 'Falso',
            feedback: 'Incorrecto: dividir en múltiples columnas suele desorientar el orden de lectura y de tabulación.',
          },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    moduleSlug: 'diseno-visual-ui',
    summary: 'El color contenido (60-30-10), la tipografía legible, el espacio en blanco, las retículas y los design tokens crean interfaces limpias y escalables.',
    questions: [
      {
        id: 'm6-q1',
        type: 'Opción múltiple',
        question: '¿Qué función cumple el espacio en blanco en una interfaz?',
        options: [
          {
            text: 'Es un espacio desaprovechado que conviene rellenar con banners o iconos.',
            feedback: 'Incorrecto: saturar cada hueco incrementa la carga cognitiva y hace que nada destaque.',
          },
          {
            text: 'Agrupa elementos relacionados, facilita la lectura y refuerza la jerarquía visual.',
            feedback: 'Correcto: el aire permite prescindir de bordes excesivos y ordena el recorrido del ojo.',
          },
          {
            text: 'Solo tiene sentido en páginas de tiendas de lujo.',
            feedback: 'No: también es decisivo en aplicaciones complejas, formularios, blogs y webs de servicios.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm6-q2',
        type: 'Error visual',
        question: 'Un artículo ocupa todo el ancho de un monitor de 1600 px, con interlineado apretado (1.1) y texto justificado. ¿Qué afecta más a la lectura?',
        options: [
          {
            text: 'Líneas demasiado largas, falta de aire vertical y huecos irregulares por el justificado.',
            feedback: 'Correcto: limitar el ancho a unos 60–75 caracteres, usar interlineado 1.5–1.7 y alinear a la izquierda mejora mucho la lectura.',
          },
          {
            text: 'Que le faltan sombras paralelas debajo de cada párrafo.',
            feedback: 'Las sombras sobre bloques de texto añaden ruido visual sin mejorar la comprensión.',
          },
          {
            text: 'Que debería mostrarse todo el texto en mayúsculas.',
            feedback: 'Las mayúsculas en párrafos largos dificultan el reconocimiento de palabras y ralentizan la lectura.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm6-q3',
        type: 'Opción múltiple',
        question: '¿Qué ventaja clave aportan los design tokens semánticos (--color-action, --space-card)?',
        options: [
          {
            text: 'Mantienen consistencia y permiten actualizar decisiones visuales en un solo sitio.',
            feedback: 'Correcto: conectan el lenguaje del equipo de diseño con las variables CSS del equipo frontend.',
          },
          {
            text: 'Obligan a cambiar todos los colores en cada página por separado.',
            feedback: 'Justamente lo contrario: centralizan la decisión para no repetir valores sueltos.',
          },
          {
            text: 'Sustituyen las pruebas de usabilidad.',
            feedback: 'Los tokens ordenan el sistema visual, pero no comprueban por sí solos si el flujo se entiende.',
          },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    moduleSlug: 'usabilidad',
    summary: 'La usabilidad reduce fricciones, prevé estados de carga/vacío/éxito/error y se audita de forma sistemática con las 10 heurísticas de Nielsen.',
    questions: [
      {
        id: 'm7-q1',
        type: 'Caso práctico',
        question: 'Un usuario pulsa «Enviar pedido» y durante 4 segundos la pantalla no cambia ni muestra aviso alguno. ¿Qué heurística de Nielsen falla?',
        options: [
          {
            text: 'Visibilidad del estado del sistema.',
            feedback: 'Correcto: la interfaz siempre debe confirmar que la acción está en curso (por ejemplo, «Enviando pedido…»).',
          },
          {
            text: 'Ayuda y documentación.',
            feedback: 'Un manual de ayuda no arregla la falta de respuesta inmediata al pulsar un botón.',
          },
          {
            text: 'Coincidencia con el mundo real.',
            feedback: 'El texto del botón es claro; el fallo está en la ausencia de retroalimentación.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm7-q2',
        type: 'Verdadero o falso',
        question: '«Cuando un formulario falla al enviarse, lo mejor es limpiar todos los campos para que el usuario empiece desde cero.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: borrar el trabajo del usuario es una de las mayores fuentes de frustración y abandono.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: conserva todos los datos válidos y señala únicamente qué campo concreto necesita corrección.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm7-q3',
        type: 'Opción múltiple',
        question: '¿Qué debe incluir siempre un buen estado vacío (empty state) en un buscador sin resultados?',
        options: [
          {
            text: 'Una pantalla completamente en blanco.',
            feedback: 'Deja al usuario pensando que la web está rota o sigue cargando.',
          },
          {
            text: 'Un código técnico de error como «NULL_RESULTS_0».',
            feedback: 'No aporta orientación ni resulta comprensible para la mayoría de visitantes.',
          },
          {
            text: 'Una explicación clara y un siguiente paso útil (como limpiar filtros o ver categorías).',
            feedback: 'Correcto: evita callejones sin salida y ayuda a retomar la búsqueda con calma.',
          },
        ],
        correctIndex: 2,
      },
    ],
  },
  {
    moduleSlug: 'responsive-mobile-first',
    summary: 'Mobile first prioriza el contenido esencial en pantallas estrechas, cuida el área táctil (44 px recomendables) y usa breakpoints basados en el contenido.',
    questions: [
      {
        id: 'm8-q1',
        type: 'Opción múltiple',
        question: '¿Qué ventaja ofrece diseñar con enfoque «mobile first»?',
        options: [
          {
            text: 'Obliga a priorizar primero lo esencial antes de aprovechar el espacio extra en pantallas grandes.',
            feedback: 'Correcto: así se evita saturar la versión móvil o enterrar la acción principal.',
          },
          {
            text: 'Permite olvidarse de cómo se ve la web en ordenadores de escritorio.',
            feedback: 'Falso: también hay que escalar la composición y cuidar las líneas de lectura en escritorio.',
          },
          {
            text: 'Justifica ocultar precios o condiciones importantes en teléfonos.',
            feedback: 'Nunca se debe recortar información clave para decidir en móvil.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm8-q2',
        type: 'Opción múltiple',
        question: '¿Qué tamaño táctil se recomienda como buena práctica para botones principales en móvil?',
        options: [
          {
            text: '16 × 16 px para que quepan muchos juntos.',
            feedback: 'Demasiado pequeño: provoca errores continuos al pulsar con el dedo.',
          },
          {
            text: 'Al menos 44 × 44 px con separación suficiente entre controles vecinos.',
            feedback: 'Correcto: facilita pulsar con comodidad con una sola mano y cumple ampliamente el mínimo de accesibilidad.',
          },
          {
            text: 'Siempre 300 px de alto independientemente del contexto.',
            feedback: 'Ocuparía media pantalla innecesariamente y rompería la jerarquía.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm8-q3',
        type: 'Verdadero o falso',
        question: '«Conviene elegir breakpoints únicamente según el ancho exacto de los modelos de móvil más vendidos este año.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: los dispositivos cambian constantemente de resolución y relación de aspecto.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: los puntos de ruptura deben definirse cuando el contenido y la retícula realmente necesitan reorganizarse.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'accesibilidad-digital',
    summary: 'Aplicar WCAG (perceptible, operable, comprensible, robusto), contraste suficiente, navegación por teclado y HTML semántico hace la web útil para todas las personas.',
    questions: [
      {
        id: 'm9-q1',
        type: 'Opción múltiple',
        question: '¿Cuál es el contraste mínimo que exige WCAG 2.2 AA para texto normal?',
        options: [
          {
            text: '2,5 : 1',
            feedback: 'Insuficiente: resulta ilegible en pantallas con reflejos o para personas con baja visión.',
          },
          {
            text: '4,5 : 1',
            feedback: 'Correcto: 4,5:1 para texto normal y 3:1 para texto grande o controles de interfaz.',
          },
          {
            text: '12 : 1 en todos los elementos sin excepción.',
            feedback: 'El estándar AA exige 4,5:1 (AAA exige 7:1); 12:1 no es un requisito WCAG.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm9-q2',
        type: 'Error visual',
        question: 'Un formulario señala los errores únicamente pintando el borde del campo en rojo, sin texto ni icono. ¿Qué falla?',
        options: [
          {
            text: 'Depende exclusivamente del color, excluyendo a personas con daltonismo y a lectores de pantalla.',
            feedback: 'Correcto: siempre debe acompañarse de texto explicativo claro y una señal no cromática.',
          },
          {
            text: 'Que el borde debería ser azul en lugar de rojo.',
            feedback: 'Cambiar el tono no resuelve depender únicamente del color.',
          },
          {
            text: 'No falla nada si el rojo es muy brillante.',
            feedback: 'Incluso con rojo brillante, muchas personas no distinguen el cambio de color o no saben qué corregir.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm9-q3',
        type: 'Verdadero o falso',
        question: '«Es buena práctica aplicar outline: none en CSS a todos los enlaces y botones aunque no se defina ningún estilo de foco alternativo.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: deja a quienes navegan con teclado completamente a ciegas sobre dónde está el foco.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: mantén siempre un indicador visible y con buen contraste usando :focus-visible.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'conversion-negocio',
    summary: 'El UX/UI mejora resultados de negocio resolviendo dudas reales antes de pedir el contacto, con llamadas a la acción claras y persuasión ética.',
    questions: [
      {
        id: 'm10-q1',
        type: 'Opción múltiple',
        question: '¿Qué práctica reduce de forma más directa el abandono en un checkout de tienda online?',
        options: [
          {
            text: 'Permitir comprar como invitado y mostrar gastos de envío y total final antes del último paso.',
            feedback: 'Correcto: elimina sorpresas de última hora y fricción innecesaria.',
          },
          {
            text: 'Añadir una ventana emergente antes de pagar para suscribirse al boletín.',
            feedback: 'Interrumpe justo el momento de compra y suele aumentar el abandono.',
          },
          {
            text: 'Ocultar el enlace de devoluciones en la página de inicio.',
            feedback: 'Aumenta la incertidumbre y frena la decisión de compra.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm10-q2',
        type: 'Caso práctico',
        question: 'La web de un restaurante solo ofrece la carta en un PDF pesado escaneado de 2019. ¿Qué mejora priorizarías?',
        options: [
          {
            text: 'Publicar la carta en HTML legible en móvil con precios, horarios y botón claro de reserva.',
            feedback: 'Correcto: mejora velocidad, legibilidad, accesibilidad y reservas desde el teléfono.',
          },
          {
            text: 'Añadir música automática de fondo para dar ambiente.',
            feedback: 'Resulta molesta y suele provocar que el visitante cierre la pestaña al instante.',
          },
          {
            text: 'Poner el PDF dentro de una ventana emergente.',
            feedback: 'Mantiene intactos los problemas de lectura en móvil.',
          },
        ],
        correctIndex: 0,
      },
      {
        id: 'm10-q3',
        type: 'Verdadero o falso',
        question: '«Pasar más minutos en una página web siempre indica que la experiencia es mejor.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: si el visitante buscaba un teléfono o dirección y tardó cinco minutos en encontrarlo, es un fracaso de usabilidad.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: toda métrica debe interpretarse según la intención real de esa página.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    moduleSlug: 'testing-mejora-continua',
    summary: 'Las pruebas de usabilidad muestran el porqué, la analítica muestra el dónde y la matriz impacto/esfuerzo permite iterar con foco.',
    questions: [
      {
        id: 'm11-q1',
        type: 'Opción múltiple',
        question: 'Durante un test de usabilidad, un participante se atasca buscando precios. ¿Qué debes hacer?',
        options: [
          {
            text: 'Indicarle enseguida en qué menú pulsar para no incomodarle.',
            feedback: 'Si le rescatas demasiado pronto, pierdes la evidencia real del problema de navegación.',
          },
          {
            text: 'Observar en silencio, anotar el comportamiento y preguntarle qué esperaba encontrar ahí.',
            feedback: 'Correcto: te permite entender el modelo mental de la persona sin sesgar el resultado.',
          },
          {
            text: 'Explicarle que el menú lo aprobó la dirección la semana pasada.',
            feedback: 'Defender el diseño corta la sinceridad del participante.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q2',
        type: 'Verdadero o falso',
        question: '«Conviene detener un test A/B tras un solo día si la variante B va ligeramente por delante.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: los primeros datos sufren mucho ruido estadístico y diferencias por día de la semana.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: es necesario dejar ciclos semanales completos y volumen suficiente antes de sacar conclusiones.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm11-q3',
        type: 'Caso práctico',
        question: 'Detectas 15 mejoras tras una auditoría. ¿Por cuáles deberías empezar?',
        options: [
          {
            text: 'Por las de alto impacto en usuario/negocio y bajo esfuerzo técnico (quick wins).',
            feedback: 'Correcto: generan valor real rápido y permiten validar mejoras sin paralizar el proyecto.',
          },
          {
            text: 'Por las animaciones complejas que más llamen la atención.',
            feedback: 'Suelen implicar alto esfuerzo y bajo impacto real frente a errores de claridad o formularios.',
          },
          {
            text: 'Por las que sugirió el jefe sin comprobar datos.',
            feedback: 'Priorizar solo por jerarquía interna arriesga ignorar los bloqueos reales del usuario.',
          },
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    moduleSlug: 'ux-ui-avanzado-profesional',
    summary: 'Atomic Design, UX Writing, handoff documentado, defensa serena de decisiones y casos de estudio honestos distinguen el trabajo profesional.',
    questions: [
      {
        id: 'm12-q1',
        type: 'Opción múltiple',
        question: 'En Atomic Design, ¿qué sería un campo de búsqueda formado por un input + una etiqueta + un botón?',
        options: [
          {
            text: 'Un átomo.',
            feedback: 'Un átomo es una pieza indivisible (solo el botón o solo el input).',
          },
          {
            text: 'Una molécula.',
            feedback: 'Correcto: combina varios átomos simples que trabajan juntos cumpliendo una función concreta.',
          },
          {
            text: 'Un sistema de diseño completo.',
            feedback: 'Un sistema completo reúne tokens, componentes, reglas de uso y accesibilidad de todo el producto.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm12-q2',
        type: 'Opción múltiple',
        question: '¿Qué es lo más importante que debe demostrar un caso de estudio en tu portfolio UX/UI?',
        options: [
          {
            text: 'Solo capturas de pantalla muy inclinadas en perspectiva.',
            feedback: 'Sin contexto ni decisiones explicadas, no permite saber cómo resuelves problemas.',
          },
          {
            text: 'Qué problema había, cómo investigaste, qué decisiones tomaste (y descartaste) y qué aprendiste.',
            feedback: 'Correcto: clientes y equipos valoran tu criterio y tu proceso tanto como el acabado final.',
          },
          {
            text: 'Porcentajes inventados para que el proyecto parezca más espectacular.',
            feedback: 'Inventar métricas destruye la credibilidad profesional en cuanto alguien hace dos preguntas.',
          },
        ],
        correctIndex: 1,
      },
      {
        id: 'm12-q3',
        type: 'Verdadero o falso',
        question: '«La entrega de diseño a desarrollo (handoff) termina en cuanto envías el enlace del archivo estático sin explicar estados ni responsive.»',
        options: [
          {
            text: 'Verdadero',
            feedback: 'Incorrecto: obliga a frontend a adivinar cómo manejar errores, textos largos, foco y móvil.',
          },
          {
            text: 'Falso',
            feedback: 'Correcto: es una colaboración continua que incluye estados completos, tokens, reglas responsive y revisión en navegador.',
          },
        ],
        correctIndex: 1,
      },
    ],
  },
];

export function getModuleQuiz(moduleSlug: string): ModuleQuiz | undefined {
  return MODULE_QUIZZES.find((q) => q.moduleSlug === moduleSlug);
}
