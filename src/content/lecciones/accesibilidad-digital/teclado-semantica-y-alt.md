---
title: "Navegación con teclado, HTML semántico y textos alternativos"
description: "Aprende cómo interactúan las personas que usan solo teclado o lector de pantalla y por qué la estructura semántica es parte directa del UX."
moduleSlug: "accesibilidad-digital"
order: 3
duration: "15 min"
level: "Intermedio"
summary: "Una web bien construida se recorre entera con la tecla Tab, tiene un orden lógico de encabezados y explica sus imágenes con textos alternativos útiles."
interactiveLab: "none"
exercise:
  title: "Navega una web entera sin tocar el ratón"
  objective: "Detectar fallos de foco invisible, trampas de teclado y botones inaccesibles."
  steps:
    - "Abre una web cualquiera y guarda el ratón a un lado durante dos minutos."
    - "Pulsa `Tab` para avanzar y `Shift + Tab` para retroceder. Intenta abrir el menú y enviar una búsqueda con `Enter` o `Espacio`."
    - "Anota si siempre veías dónde estaba el foco o si algún elemento quedó inaccesible."
  hint: "Eliminar `outline: none` en CSS sin ofrecer un anillo de foco alternativo (`:focus-visible`) rompe la navegación por teclado."
references:
  - label: "W3C WAI: Alt Text Decision Tree"
    url: "https://www.w3.org/WAI/tutorials/images/decision-tree/"
---

## Qué significa «HTML semántico» explicado fácil

En lugar de construir toda la web con cajas genéricas (`<div>`), HTML ofrece etiquetas que dicen **qué papel cumple cada pieza**:

- `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` delimitan las zonas de la página.
- `<h1>` a `<h6>` crean el índice lógico del documento (sin saltarse niveles solo por estética).
- `<button>` ejecuta acciones (abrir menú, enviar, filtrar).
- `<a href="...">` lleva a otra página o sección.

Los lectores de pantalla permiten saltar directamente de encabezado en encabezado o ir a la navegación principal gracias a estas etiquetas.

## El foco de teclado visible

Mucha gente usa exclusivamente el teclado: personas con dificultades motoras, usuarios ciegos o profesionales que trabajan muy rápido. Si el botón o enlace activo no muestra un borde claro al tabular (`:focus-visible`), navegar es como caminar a oscuras.

Además, recuerda incluir un enlace **«Saltar al contenido principal»** oculto hasta recibir el foco para no obligar a pulsar `Tab` doce veces sobre la cabecera en cada página.

## Cómo escribir textos alternativos (`alt`) que aporten valor

- **Imagen informativa** (por ejemplo, un gráfico o foto de producto): describe lo esencial en una frase natural (`"Silla de madera de roble vista de frente"`).
- **Imagen funcional** (un enlace con solo icono): describe la acción (`"Buscar cursos"`).
- **Imagen puramente decorativa**: deja el atributo vacío (`alt=""`) para que el lector la salte sin añadir ruido.

Nunca empieces con `"Imagen de..."` ni metas listas de palabras clave SEO artificiales.

## Para profesionales: *ARIA* con moderación

Primera regla de ARIA: **no uses ARIA si un elemento HTML nativo ya resuelve el comportamiento**. Un `<button>` real ya trae foco, `Enter`, `Espacio` y rol semántico integrados. Usa `aria-expanded`, `aria-current`, `aria-controls` o `aria-label` únicamente para complementar controles interactivos reales cuando haga falta.
