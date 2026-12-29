---
title: "Cómo adaptar menús, imágenes, tablas y contenido sin recortar valor"
description: "Técnicas prácticas para adaptar cada componente de una web a móviles, tablets y ordenadores manteniendo intacta la información importante."
moduleSlug: "responsive-mobile-first"
order: 2
duration: "14 min"
level: "Intermedio"
summary: "Adaptar no consiste en esconder información importante en móvil, sino en presentarla con la disposición más cómoda para cada pantalla."
interactiveLab: "responsive-preview"
exercise:
  title: "Revisa tres elementos problemáticos en móvil"
  objective: "Detectar tablas cortadas, menús incómodos e imágenes desproporcionadas."
  steps:
    - "Abre una web de horarios, tarifas o comparativas desde un teléfono."
    - "Comprueba si la tabla te obliga a mover la página entera hacia los lados (scroll horizontal)."
    - "Propón cómo transformarías esos datos en móvil (scroll solo en la tabla, filas en tarjeta o resumen colapsable)."
  hint: "Cualquier scroll horizontal accidental de toda la página es señal clara de fallo responsive."
---

## 1. Navegación adaptada

En escritorio puedes mostrar cinco enlaces en línea con holgura. En un teléfono de 360 px conviene:

- Un botón claro etiquetado **«Menú»** (no solo tres rayitas sueltas si hay dudas), con área de toque de al menos 44 × 44 px.
- Un panel desplegable sencillo, vertical, con enlaces separados y botón visible para cerrar.
- Mantener la marca arriba a la izquierda y evitar barras fijas muy altas que roben media pantalla al leer.

## 2. Imágenes fluidas y proporción estable

Las imágenes deben escalar con el ancho disponible (`max-width: 100%; height: auto`) y definir su relación de aspecto (`aspect-ratio`) para que el texto no dé saltos mientras cargan. Además, evita textos incrustados dentro de fotos: en móvil se vuelven ilegibles.

## 3. Tablas y comparativas

Una tabla de 6 columnas no cabe en un teléfono sin comprimir las letras. Dos soluciones limpias:

- Envolver la tabla en un contenedor con `overflow-x: auto` para que solo se desplace la tabla, nunca la página entera.
- Convertir cada fila en una pequeña tarjeta vertical en pantallas estrechas cuando cada registro es corto.

## 4. Formularios y texto

- En móvil, **siempre una columna** para los campos de formulario.
- Usa `inputmode` y `type` adecuados (`tel`, `email`, `numeric`) para que aparezca el teclado útil.
- Mantén un tamaño de letra de cuerpo legible (`16 px` mínimo en inputs evita el zoom automático en iOS).

## Para profesionales: nunca ocultes contenido crítico solo en móvil

Es tentador añadir `hidden sm:block` a un texto o una condición de compra porque «en móvil queda largo». Si un dato ayuda a decidir en escritorio, también ayuda en móvil: organízalo con resúmenes claros o acordeones accesibles (`<details>`) en lugar de eliminarlo.
