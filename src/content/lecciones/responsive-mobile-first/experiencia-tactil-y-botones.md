---
title: "Experiencia táctil, zonas del pulgar y tamaños de toque"
description: "Aprende a diseñar botones, enlaces y controles pensados para dedos reales y no solo para la precisión de un puntero de ratón."
moduleSlug: "responsive-mobile-first"
order: 3
duration: "13 min"
level: "Intermedio"
summary: "Un ratón tiene la precisión de un píxel; un dedo humano ocupa alrededor de 9 a 12 milímetros y muchas veces se usa caminando o con una sola mano."
interactiveLab: "none"
exercise:
  title: "Prueba tus pulgares en una sola mano"
  objective: "Comprobar qué zonas y controles de una app o web resultan cómodos y cuáles generan errores."
  steps:
    - "Sujeta el móvil con una sola mano en posición natural."
    - "Intenta alcanzar con el pulgar las esquinas superiores y la zona inferior de una web que uses."
    - "Identifica dos enlaces o iconos demasiado juntos donde podrías pulsar el equivocado por accidente."
  hint: "Fíjate especialmente en botones de «Cerrar» (`×`), paginación y enlaces dentro de pies de página apretados."
references:
  - label: "W3C WCAG 2.2: Target Size (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"
---

## Un dedo no es un ratón

En escritorio ves el cursor antes de hacer clic y además dispones del estado *hover* (pasar el ratón por encima para ver pistas o submenús). En pantallas táctiles **no existe el *hover*** y el propio dedo tapa el objetivo justo al tocarlo.

## Tamaños de toque recomendables

- **Mínimo de accesibilidad WCAG 2.2 AA**: `24 × 24 px` (o separación suficiente equivalente).
- **Recomendación práctica para uso táctil cómodo**: al menos **`44 × 44 px`** (guía clásica de Apple HIG) o **`48 × 48 px`** (Material Design) para botones principales, iconos de menú e inputs.
- **Separación entre acciones**: deja espacio suficiente (mínimo `8 px`) entre controles vecinos, especialmente si uno borra o cancela.

## Zonas cómodas de alcance

Al sujetar el móvil con una mano, el pulgar llega con facilidad a la zona inferior y central, mientras que las esquinas superiores obligan a estirar la mano o cambiar de agarre.

Por eso:

- Coloca **información de referencia y cierre** arriba.
- Coloca **acciones frecuentes** en zonas accesibles (sin invadir la pantalla con barras fijas gigantes: mantén los elementos fijos compactos).
- Nunca escondas acciones esenciales tras gestos invisibles (como deslizar hacia la izquierda sin pista visual).

## Para profesionales: *states* sin depender de *hover*

Toda información importante (por ejemplo, el precio, un botón de «Eliminar» o la explicación de un icono) debe ser visible en móvil **sin necesidad de pasar el ratón por encima**. Usa *hover* solo como un refinamiento progresivo en dispositivos con puntero fino (`@media (hover: hover)`).
