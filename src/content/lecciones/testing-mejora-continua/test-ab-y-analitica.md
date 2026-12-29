---
title: "Tests A/B y herramientas de análisis explicados sin jerga"
description: "Aprende qué es un test A/B, cuándo merece la pena usarlo y cómo combinar analítica cuantitativa con observación cualitativa."
moduleSlug: "testing-mejora-continua"
order: 3
duration: "14 min"
level: "Avanzado"
summary: "La analítica te muestra qué está pasando y dónde; las pruebas con usuarios explican el porqué; un test A/B compara dos versiones reales cuando hay tráfico suficiente."
interactiveLab: "none"
exercise:
  title: "Formula una hipótesis correcta para un test A/B"
  objective: "Cambiar una sola variable significativa y definir cómo sabrás si funciona."
  steps:
    - "Imagina una página de precios donde mucha gente se detiene pero pocos piden consulta."
    - "Redacta una hipótesis con esta estructura: «Si cambiamos [X] por [Y], esperamos que [métrica] mejore porque [motivo basado en observación]»."
    - "Piensa qué riesgo existiría si cambias 8 cosas distintas a la vez."
  hint: "Si rediseñas toda la página a la vez y mejora (o empeora), no sabrás cuál de los cambios causó el efecto."
---

## Qué es un test A/B

Un **test A/B** consiste en mostrar al azar la versión actual de una pantalla (A) a la mitad de los visitantes y una variante con **un cambio concreto** (B) a la otra mitad, durante un periodo comparable, para comprobar cuál rinde mejor respecto a un objetivo claro.

Por ejemplo: comparar un titular genérico frente a un titular concreto que explica el servicio, midiendo cuántos visitantes completan el formulario.

## Cuándo SÍ y cuándo NO hacer un test A/B

- **Sí tiene sentido** cuando tienes volumen suficiente de visitas para que las diferencias no sean pura casualidad, y además ya tienes una hipótesis sólida.
- **No tiene sentido** en webs pequeñas con pocas visitas al mes: esperarías meses sin obtener un resultado fiable. En esos casos aporta mucho más **hablar con 5 clientes reales, arreglar fricciones evidentes y revisar la claridad de los textos**.

## Herramientas de análisis sin perderse en gráficos

Las herramientas de analítica (respeta siempre la privacidad y normativa de cookies) responden preguntas sencillas:

- **¿Desde qué dispositivo nos visitan más?** Si la mayoría llega en móvil y la conversión en móvil es mucho menor que en escritorio, revisa primero el diseño móvil.
- **¿En qué páginas abandona más gente?** Señal para inspeccionar claridad, velocidad o falta de respuesta.
- **Mapas de calor y grabaciones agregadas**: ayudan a ver si nadie pulsa una zona o si intentan pulsar un texto que no es un enlace (*rage clicks*).

## Para profesionales: *p-values* y respeto por los datos

Nunca detengas un test A/B a los dos días solo porque la variante B «va ganando por poco». Los primeros días sufren ruido estadístico (fines de semana, campañas puntuales). Ejecuta las pruebas al menos durante ciclos semanales completos y recuerda: un test A/B dice **qué opción ganó**, no siempre **por qué**.
