---
title: "Cómo elegir tipografías y escalas legibles en pantalla"
description: "Guía práctica para combinar fuentes, ajustar tamaños, interlineado y longitud de línea para lograr una lectura cómoda en cualquier dispositivo."
moduleSlug: "diseno-visual-ui"
order: 2
duration: "15 min"
level: "Intermedio"
summary: "La tipografía representa la mayor parte de una web. Elegir una o dos familias legibles, buen tamaño base y longitud de línea cómoda transforma cualquier diseño."
interactiveLab: "design-token-lab"
exercise:
  title: "Mejora la legibilidad de un artículo"
  objective: "Detectar fallos tipográficos frecuentes en blogs y páginas de servicios."
  steps:
    - "Abre un artículo largo en el ordenador y comprueba si las líneas ocupan casi toda la pantalla de lado a lado."
    - "Revisa el tamaño del texto principal, el espacio entre líneas y el contraste respecto al fondo."
    - "Anota tres ajustes concretos que harían la lectura mucho más descansada."
  hint: "Un párrafo cómodo en escritorio suele rondar entre 60 y 75 caracteres por línea."
---

## No hace falta usar cinco tipografías distintas

En diseño web casi siempre basta con **una sola familia bien diseñada** (con pesos regular, medio y negrita) o **dos familias complementarias**:

- Una **tipografía para titulares** con carácter y buena presencia.
- Una **tipografía muy legible para párrafos** de lectura prolongada.
- Opcionalmente, una **monoespaciada** solo para código, cifras alineadas o tokens técnicos.

Combinar tres o cuatro fuentes decorativas suele dar sensación de desorden y además ralentiza la carga de la web.

## Cuatro ajustes que marcan la diferencia real

| Propiedad | Referencia práctica | Por qué importa |
| --- | --- | --- |
| Tamaño de cuerpo | `16 px` a `18 px` (`1rem–1.125rem`) | Evita tener que acercarse o hacer zoom en móvil |
| Interlineado (`line-height`) | `1.5` a `1.7` en párrafos; `1.15–1.3` en titulares | Permite saltar de línea sin perderse |
| Longitud de línea | Entre `60` y `75` caracteres (`max-w-[70ch]`) | Líneas demasiado largas fatigan la vista |
| Alineación | Izquierda en párrafos; evita texto justificado en web | El justificado crea huecos irregulares en pantallas estrechas |

## Evitar errores tipográficos frecuentes

- **Todo en mayúsculas**: dificulta distinguir la forma de las palabras y suena a grito si se usa en frases largas.
- **Letras demasiado finas (`font-weight: 200`)** en tamaños pequeños: se rompen y desaparecen en monitores de menor calidad.
- **Cifras bailando en tablas o precios**: usar `font-variant-numeric: tabular-nums` alinea las columnas numéricas perfectamente.

## Para profesionales: escalas fluidas y rendimiento

En CSS moderno, combinar `clamp()` para titulares (`clamp(2rem, 4vw, 3.5rem)`) evita saltos bruscos entre móvil y escritorio. Además, recuerda cargar únicamente los pesos tipográficos que realmente uses y definir fuentes de respaldo (`fallback`) métricas para evitar parpadeos bruscos al cargar.
