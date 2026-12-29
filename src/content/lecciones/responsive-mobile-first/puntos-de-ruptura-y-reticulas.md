---
title: "Cómo organizar puntos de ruptura (breakpoints) con cabeza"
description: "Aprende a elegir breakpoints basados en cuándo el contenido necesita reorganizarse y no en modelos concretos de teléfono."
moduleSlug: "responsive-mobile-first"
order: 4
duration: "14 min"
level: "Intermedio"
summary: "Los teléfonos cambian de tamaño cada año. Los mejores breakpoints nacen cuando un texto se estira demasiado o una columna se aprieta demasiado."
interactiveLab: "responsive-preview"
exercise:
  title: "Encuentra el punto donde se rompe una web"
  objective: "Practicar la revisión fluida entre tamaños intermedios, no solo en 360 px y 1440 px."
  steps:
    - "Abre una página en tu navegador de escritorio y reduce poco a poco el ancho de la ventana."
    - "Fíjate si entre 700 px y 1050 px algún menú salta a dos líneas, un título se corta o las tarjetas quedan demasiado estrechas."
    - "Anota el ancho aproximado donde ocurre y cómo lo arreglarías cambiando el salto de columnas."
  hint: "Los mayores fallos responsive rara vez ocurren en móvil o pantalla grande: suelen esconderse en tablet vertical y portátiles pequeños."
---

## Qué es un punto de ruptura (*breakpoint*)

Un **breakpoint** es el ancho de pantalla a partir del cual el diseño ajusta su distribución: por ejemplo, pasar de 1 columna a 2, o mostrar los enlaces de navegación en línea en lugar del botón «Menú».

## Puntos habituales como punto de partida

Los frameworks modernos (como Tailwind CSS) ofrecen escalas muy sensatas que cubren la mayoría de casos:

| Referencia | Ancho aproximado | Uso habitual |
| --- | --- | --- |
| Base (móvil) | `< 640 px` | 1 columna, controles amplios, cabecera compacta |
| `sm` (móvil grande) | `≥ 640 px` | Dos columnas en tarjetas cortas o botones en línea |
| `md` (tablet) | `≥ 768 px` | Navegación horizontal visible, retículas de 2 columnas |
| `lg` (portátil) | `≥ 1024 px` | Layouts de 2 zonas (contenido + índice lateral), 3–4 columnas |
| `xl` (escritorio) | `≥ 1280 px` | Contenedor limitado (`max-w-7xl`) para no estirar líneas |

## Por qué limitar el ancho máximo en pantallas enormes

Si tienes un monitor de 27 pulgadas y un artículo ocupa el 100% del ancho, cada línea puede tener 180 caracteres y leer resulta agotador. Por eso un buen diseño responsive también decide **cuándo dejar de crecer** (manteniendo centrado el contenido dentro de un `max-width` equilibrado).

## Para profesionales: *container queries* y fluidez real

Además de las *media queries* clásicas (`@media (min-width: ...)`), CSS moderno ofrece **container queries** (`@container`): permiten que un componente reutilizable (como una tarjeta de producto) decida su propia distribución según el hueco donde se coloque —barra lateral o rejilla principal— en vez de depender solo del tamaño total de la ventana.
