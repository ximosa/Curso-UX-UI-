---
title: "Qué es un sitemap y cómo evitar que el visitante se pierda"
description: "Aprende a dibujar mapas del sitio visuales y a incorporar ayudas de orientación como migas de pan, títulos claros y buscadores."
moduleSlug: "arquitectura-informacion"
order: 3
duration: "13 min"
level: "Principiante"
summary: "El sitemap visual ordena las páginas de tu proyecto como el índice de un libro. Evita duplicidades, huecos olvidados y callejones sin salida."
interactiveLab: "none"
exercise:
  title: "Dibuja el sitemap de una pequeña empresa"
  objective: "Representar de forma jerárquica las páginas imprescindibles antes de diseñar."
  steps:
    - "Imagina una web para un estudio de reformas integrales."
    - "Enumera la página de inicio, 3 a 5 secciones principales y las subpáginas necesarias."
    - "Indica qué páginas irán en el menú superior y cuáles en el pie de página."
  hint: "Pregunta por cada página propuesta: ¿qué duda resuelve y a qué acción lleva al terminar de leer?"
---

## Sitemap visual frente a sitemap XML

Conviene distinguir dos usos habituales de la palabra *sitemap*:

- **Sitemap visual (UX)**: un esquema sencillo de cajas y líneas que muestra qué páginas existen, cómo se relacionan y cuál cuelga de cuál. Se usa para planificar junto al cliente y al equipo.
- **Sitemap XML (SEO)**: un archivo técnico generado automáticamente (por ejemplo, desde Astro) para que los buscadores descubran todas las URLs publicadas.

Ambos son valiosos y se complementan.

## Ejemplo sencillo de estructura de sitio

Para una clínica local bien organizada:

- **Inicio**
- **Tratamientos**
  - Revisión y prevención
  - Ortodoncia
  - Urgencias
- **Equipo e instalaciones**
- **Precios y financiación**
- **Preguntas frecuentes**
- **Pedir cita**
- *(Pie de página)*: Aviso legal, Política de privacidad, Accesibilidad, Cómo llegar.

Observa que casi ninguna página queda a más de **dos pasos de la portada**.

## Ayudas de orientación para que nadie se pierda

Una vez dentro de una página concreta, el visitante necesita saber tres cosas: **dónde estoy, de dónde vengo y a dónde puedo ir**. Puedes resolverlo con elementos muy sencillos:

- **Migas de pan (*breadcrumbs*)**: `Inicio / Cursos / Diseño responsive`. Imprescindibles en tiendas grandes y plataformas educativas.
- **Títulos coherentes**: si el enlace del menú dice «Precios», el `H1` de la página debe decir «Precios» (no «Inversión estratégica»).
- **Finales de página con sentido**: nunca dejes un callejón sin salida; al terminar un artículo o lección ofrece el siguiente paso lógico.
- **Página 404 útil**: si una URL falla, explica qué ha pasado con respeto y ofrece enlaces claros para retomar la visita.

## Para profesionales: URLs legibles y escalables

Una buena arquitectura también se refleja en URLs limpias y estables: `/tratamientos/ortodoncia/` resulta mucho más comprensible para personas y buscadores que `/page?id=482&cat=7`. Definir la taxonomía de rutas desde el principio evita redirecciones complicadas en el futuro.
