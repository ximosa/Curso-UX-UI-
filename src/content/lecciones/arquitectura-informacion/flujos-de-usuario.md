---
title: "Flujos de usuario: diseñar el camino desde la llegada hasta el objetivo"
description: "Aprende a trazar flujos de usuario con entradas, decisiones y errores posibles para que ningún paso quede sin resolver."
moduleSlug: "arquitectura-informacion"
order: 4
duration: "14 min"
level: "Principiante"
summary: "Mientras el sitemap muestra el mapa de habitaciones de una web, el flujo de usuario dibuja el recorrido exacto que sigue una persona para cumplir una tarea."
interactiveLab: "user-flow"
exercise:
  title: "Traza el flujo de un error real"
  objective: "Diseñar también qué ocurre cuando algo no sale según el camino ideal."
  steps:
    - "Toma el flujo de reserva de cita del diagrama interactivo superior."
    - "Añade dos situaciones reales: «no hay huecos libres esta semana» y «el usuario escribe mal su teléfono»."
    - "Define qué mensaje claro y qué salida alternativa ofrecería la interfaz en cada caso."
  hint: "Los mejores diseños se notan sobre todo cuando las cosas no salen a la primera."
---

## Sitemap frente a flujo de usuario

Es fácil confundirlos, pero cumplen funciones distintas:

- El **sitemap** es el plano estático de todas las páginas.
- El **flujo de usuario (*user flow*)** es una película paso a paso de cómo alguien completa una tarea concreta: por dónde entra, qué decide, qué pulsa y qué recibe al final.

Un flujo típico no siempre empieza en la página de inicio: mucha gente llega desde Google o un enlace compartido directamente a una ficha de producto, un artículo o un formulario.

## Los tres ingredientes de un buen flujo

1. **Punto de entrada**: desde qué canal o pantalla llega la persona.
2. **Decisiones y acciones**: qué compara, qué datos introduce y qué elige.
3. **Salidas y confirmaciones**: qué ocurre tanto si todo sale bien (*camino feliz*) como si hay un problema (sin stock, error de pago, falta un dato).

## Cómo pensar en los caminos alternativos

El error más frecuente entre principiantes es dibujar únicamente el caso perfecto. Antes de dar por bueno un flujo, pregunta siempre:

- ¿Qué pasa si el usuario cierra la ventana a mitad y vuelve después?
- ¿Qué pasa si el buscador no devuelve resultados?
- ¿Qué pasa si no quiere crear una cuenta todavía?
- ¿Cómo sabe con total certeza que su solicitud se ha enviado?

## Para profesionales: optimizar el flujo antes de diseñar píxeles

Dibujar los flujos en papel o en un tablero sencillo tarda quince minutos, pero permite detectar pasos duplicados o callejones sin salida antes de escribir una sola línea de código. Si un flujo obliga a preguntar dos veces lo mismo o a saltar de ventana sin guardar el progreso, rediséñalo en el esquema: te ahorrará semanas de correcciones posteriores.
