---
title: "Documentación para desarrolladores, handoff y justificación ante clientes"
description: "Aprende a entregar diseños claros a frontend, colaborar sin fricción y defender tus decisiones UX/UI con argumentos sólidos y sin ego."
moduleSlug: "ux-ui-avanzado-profesional"
order: 3
duration: "17 min"
level: "Avanzado"
summary: "Un buen diseño se demuestra en producción, no en un archivo estático. Documentar estados, reglas y el porqué de cada decisión evita errores y malentendidos."
interactiveLab: "none"
exercise:
  title: "Prepara una nota de entrega (handoff) clara"
  objective: "Incluir la información que frontend realmente necesita para maquetar fielmente un componente."
  steps:
    - "Elige una tarjeta de curso o servicio con un botón."
    - "Anota: comportamiento en móvil/escritorio, qué ocurre en hover y foco de teclado, qué pasa si el título ocupa 3 líneas y qué valores de espacio/color/token usa."
    - "Explica en dos líneas al cliente por qué ordenaste así el contenido."
  hint: "Comentar las decisiones antes de entregar evita la mayoría de idas y vueltas de última hora."
---

## La entrega (*handoff*) es una conversación, no lanzar un archivo

Cuando el diseño se entrega sin contexto, el desarrollador tiene que adivinar: ¿qué pasa si el texto no cabe?, ¿cómo se ve al tabular con teclado?, ¿en qué ancho pasa de 2 columnas a 1?, ¿esta imagen se recorta o escala entera?

Una **buena documentación de diseño** incluye siempre:

- **Comportamiento responsive**: móvil, tablet y escritorio.
- **Estados interactivos**: reposo, *hover*, foco de teclado, activo, carga, vacío y error.
- **Tokens y medidas coherentes**: usar los mismos nombres de color, tipografía y espaciado que en CSS.
- **Anotaciones breves de intención**: explicar *por qué* se eligió una interacción o un `aria-label`.
- **Revisión conjunta en navegador (*design QA*)**: revisar la versión real construida antes de publicar, no solo capturas.

## Cómo justificar decisiones ante clientes o equipos

Cuando un cliente pide «haz el logo más grande» o «mete aquí un carrusel automático», discutir por gustos personales nunca funciona. Estructura tu respuesta en tres pasos tranquilos:

1. **Conecta con el objetivo compartido**: «Entiendo que queréis reforzar la marca.»
2. **Explica el efecto en el usuario**: «Si ampliamos demasiado la cabecera, desplazamos hacia abajo el titular y el botón de cita en móvil.»
3. **Propón una alternativa sólida**: «Podemos dar más protagonismo a la marca en el bloque de presentación y mantener la cabecera despejada para facilitar el contacto.»

## Para profesionales: hablar con datos y prototipos

Ante discrepancias internas importantes, evita debatir durante horas en abstracto. Propón probar ambas ideas con un pequeño grupo de usuarios reales o revisar los datos existentes: **traslada el foco desde «tu opinión frente a la mía» hacia «qué funciona mejor para quien usa la web».**
