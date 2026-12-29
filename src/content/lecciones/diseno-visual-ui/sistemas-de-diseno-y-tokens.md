---
title: "Introducción a sistemas de diseño, bibliotecas y design tokens"
description: "Comprende cómo organizar colores, tipografías, espaciados y componentes reutilizables para escalar webs sin caos visual."
moduleSlug: "diseno-visual-ui"
order: 5
duration: "16 min"
level: "Intermedio"
summary: "Un sistema de diseño es un lenguaje compartido entre diseño y desarrollo. Los design tokens guardan las decisiones básicas (color, fuente, espaciado) en un solo sitio."
interactiveLab: "design-token-lab"
exercise:
  title: "Define tus primeros 6 design tokens"
  objective: "Sustituir valores sueltos por nombres con sentido reutilizables en todo el proyecto."
  steps:
    - "Imagina una web sencilla de una librería independiente."
    - "Asigna un nombre claro y un valor a: fondo principal, texto principal, color de acción, fuente de títulos, radio de borde y separación estándar."
    - "Piensa qué ventajas tiene usar `--color-action` en lugar de escribir el código hexadecimal 40 veces."
  hint: "Los mejores nombres describen el *para qué* (`--color-action`), no solo el aspecto (`--azul-fuerte`)."
references:
  - label: "W3C Design Tokens Community Group"
    url: "https://www.w3.org/community/design-tokens/"
---

## Del diseño artesanal al sistema reutilizable

Si creas una página pequeña, cambiar un tono de azul a mano lleva dos minutos. Si gestionas una web de veinte páginas o una tienda con cien componentes, cambiar un color o un tamaño de botón «a ojo» acaba generando cuatro azules distintos y botones desalineados.

Para evitar ese caos nacen tres ideas relacionadas:

1. **Guía de estilo**: recoge la identidad básica (logo, paleta, tipografías, tono de voz).
2. **Biblioteca de componentes**: botones, campos, tarjetas, alertas y cabeceras listos para reutilizar tanto en herramientas de diseño como en código (por ejemplo, componentes `.astro`).
3. **Sistema de diseño**: une lo anterior con **criterios de uso** (cuándo usar cada componente, reglas de accesibilidad y cómo mantenerlo).

## Qué son los *design tokens*

Un **design token** es simplemente un nombre con significado asignado a una decisión visual pequeña: color, tamaño de letra, espacio, radio de esquina o sombra.

```css
:root {
  --color-canvas: #f8fafc;
  --color-ink: #0f172a;
  --color-action: #1d4ed8;
  --space-card: 1.5rem;
  --radius-card: 0.75rem;
}
```

Si mañana la marca cambia su azul corporativo, actualizas **una sola línea** y toda la interfaz se mantiene coherente al instante.

## Para profesionales: tokens primitivos frente a semánticos

En equipos grandes los tokens se suelen organizar en dos capas:

- **Primitivos**: describen el valor bruto (`--blue-700: #1d4ed8`).
- **Semánticos**: describen el propósito (`--color-action: var(--blue-700)`).

Esa separación facilita mantener un modo claro y un modo oscuro, o varias marcas sobre una misma base de componentes, sin reescribir la interfaz entera.
