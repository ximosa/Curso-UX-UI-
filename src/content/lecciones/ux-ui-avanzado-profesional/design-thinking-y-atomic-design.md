---
title: "Design Thinking, Atomic Design y diseño basado en componentes"
description: "Conoce las metodologías profesionales para abordar problemas complejos y construir sistemas escalables y consistentes."
moduleSlug: "ux-ui-avanzado-profesional"
order: 1
duration: "17 min"
level: "Avanzado"
summary: "Design Thinking guía cómo comprender problemas y explorar soluciones; Atomic Design organiza cómo construir interfaces modulares que se mantienen sin esfuerzo."
interactiveLab: "design-token-lab"
exercise:
  title: "Descompón una página en átomos, moléculas y organismos"
  objective: "Pensar una interfaz como piezas reutilizables en lugar de dibujos aislados."
  steps:
    - "Observa esta misma plataforma del curso o una tienda online."
    - "Identifica 3 átomos (por ejemplo: etiqueta de texto, botón, campo de entrada)."
    - "Identifica 2 moléculas (por ejemplo: campo con su etiqueta y mensaje de error)."
    - "Identifica 2 organismos (por ejemplo: barra de navegación completa o tarjeta de módulo)."
  hint: "Pensar en componentes es la mejor forma de hablar el mismo idioma que un desarrollador frontend."
references:
  - label: "Brad Frost: Atomic Design"
    url: "https://atomicdesign.bradfrost.com/"
---

## Design Thinking sin post-its vacíos

**Design Thinking** es un marco de trabajo iterativo que ayuda a resolver problemas centrados en las personas en cinco fases flexibles:

1. **Empatizar**: observar y escuchar necesidades reales.
2. **Definir**: sintetizar el problema concreto que merece resolverse.
3. **Idear**: explorar distintas soluciones sin quedarse con la primera ocurrencia.
4. **Prototipar**: construir una versión barata para probar.
5. **Testear**: comprobar con usuarios reales y volver atrás si hace falta.

No es una línea rígida ni una ceremonia de talleres interminables: es una disciplina para no enamorarte de una solución antes de comprender bien el problema.

## Atomic Design aplicado al diseño web real

Propuesto por Brad Frost, **Atomic Design** organiza una interfaz en cinco niveles crecientes:

| Nivel | Qué es | Ejemplo práctico |
| --- | --- | --- |
| **Átomos** | Piezas indivisibles | Botón, etiqueta, icono, input |
| **Moléculas** | Grupos pequeños con una función | Buscador (input + botón) o campo con su etiqueta y error |
| **Organismos** | Secciones complejas reutilizables | Cabecera completa, pie de página, tarjeta de curso |
| **Plantillas** | Estructura de página sin datos definitivos | Esquema general de página de lección (cabecera + texto + índice) |
| **Páginas** | Plantilla rellena con contenido real | Esta misma lección que estás leyendo |

## Para profesionales: consistencia multiplataforma

Cuando tu producto vive en web, móvil y correo electrónico, un sistema basado en componentes y *design tokens* permite que la marca se sienta coherente en todos los canales respetando las convenciones nativas de cada plataforma (por ejemplo, navegación táctil en app frente a barra horizontal en escritorio).
