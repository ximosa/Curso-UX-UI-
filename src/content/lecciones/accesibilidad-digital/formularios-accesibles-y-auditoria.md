---
title: "Formularios accesibles y checklist básica de auditoría"
description: "Aprende a enlazar correctamente etiquetas, ayudas y errores en formularios y realiza tu primera revisión básica de accesibilidad."
moduleSlug: "accesibilidad-digital"
order: 4
duration: "15 min"
level: "Intermedio"
summary: "Con una checklist sencilla de ocho comprobaciones manuales puedes detectar y corregir la mayoría de barreras habituales antes de publicar cualquier página."
interactiveLab: "before-after-form"
exercise:
  title: "Aplica la checklist de 8 puntos a una página real"
  objective: "Detectar al menos dos mejoras de accesibilidad en un formulario o página de servicios."
  steps:
    - "Abre una página de contacto real y comprueba los 8 puntos de la tabla inferior."
    - "Marca cada punto como Cumple / Mejorable / Falla."
    - "Redacta una pequeña nota con la corrección prioritaria que harías hoy mismo."
  hint: "Pulsa sobre el texto de la etiqueta de un campo: si el cursor entra automáticamente dentro de la casilla, la etiqueta está bien asociada."
---

## Anatomía mínima de un campo accesible

```html
<label for="correo">Correo electrónico</label>
<input
  id="correo"
  name="correo"
  type="email"
  autocomplete="email"
  aria-describedby="correo-ayuda"
  required
/>
<p id="correo-ayuda">Te responderemos en menos de 24 horas laborables.</p>
```

Fíjate en tres detalles clave:

- `label` vinculado mediante `for` e `id` (amplía también el área de toque).
- `autocomplete` ayuda a personas con dificultades cognitivas o motoras a evitar errores al escribir.
- `aria-describedby` conecta el texto de ayuda o error para que el lector lo anuncie automáticamente.

## Checklist básica de auditoría antes de lanzar

| N.º | Comprobación manual | Cómo verificarlo en 1 minuto |
| --- | --- | --- |
| 1 | Idioma definido | ¿Tiene `<html lang="es">` la página? |
| 2 | Títulos únicos y claros | ¿Cada página tiene un `<title>` distinto y un único `<h1>` descriptivo? |
| 3 | Contraste AA | ¿Cumplen `4,5:1` texto normal y `3:1` controles y texto grande? |
| 4 | Navegación por teclado | ¿Puedes usar menús, botones y formularios solo con `Tab`, `Enter` y `Esc`? |
| 5 | Textos alternativos | ¿Las imágenes importantes tienen `alt` útil y las decorativas `alt=""`? |
| 6 | Zoom al 200% | ¿Sigue siendo legible sin cortarse ni desaparecer texto al ampliar? |
| 7 | Movimiento reducido | ¿Respeta `@media (prefers-reduced-motion: reduce)` si hay animaciones? |
| 8 | Formularios | ¿Todos los campos tienen `<label>` visible y errores escritos en texto? |

## Para profesionales: las herramientas automáticas no lo ven todo

Extensiones como Lighthouse o axe son excelentes para atrapar fallos rápidos (falta de `alt`, contraste bajo, etiquetas ausentes), pero **no pueden juzgar si un texto alternativo tiene sentido ni si el orden de lectura es lógico**. Combina siempre revisión automática con 10 minutos de prueba manual usando teclado y zoom.
