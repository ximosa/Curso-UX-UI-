---
title: "Contraste suficiente, lectura clara y no depender solo del color"
description: "Aprende a evaluar combinaciones de color con criterios WCAG AA y AAA y a comunicar estados de forma clara para personas con daltonismo."
moduleSlug: "accesibilidad-digital"
order: 2
duration: "15 min"
level: "Intermedio"
summary: "Un diseño puede parecer elegante con grises muy pálidos, pero si falla el contraste excluye a millones de lectores. El color nunca debe ser la única pista."
interactiveLab: "contrast-lab"
exercise:
  title: "Encuentra tres combinaciones que cumplan AA"
  objective: "Practicar con el comprobador de contraste antes de fijar una paleta UI."
  steps:
    - "Usa el comprobador de contraste superior para probar un color gris claro sobre blanco y observa por qué suspende."
    - "Ajusta el texto hasta alcanzar al menos 4,5:1 (AA normal) y prueba también un botón con texto blanco."
    - "Apunta los códigos hexadecimales finales de tu paleta accesible."
  hint: "Comprueba siempre tanto el texto principal como los textos secundarios (fechas, notas al pie y placeholders)."
references:
  - label: "W3C WCAG 2.2: Contrast (Minimum)"
    url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
---

## Qué valores exige WCAG 2.2 para contraste

La relación de contraste compara la luminancia del texto frente a su fondo (desde `1:1` —invisible— hasta `21:1` —negro sobre blanco—):

| Tipo de elemento | Nivel AA (mínimo profesional) | Nivel AAA |
| --- | --- | --- |
| Texto normal (`< 18 pt` / `< 24 px`) | `4,5 : 1` | `7 : 1` |
| Texto grande (`≥ 18 pt` / `≥ 24 px` o `≥ 14 pt` negrita) | `3 : 1` | `4,5 : 1` |
| Bordes de campos, iconos activos y controles UI | `3 : 1` | — |

Recuerda un error muy frecuente: revisar únicamente el titular y olvidar las fechas, subtítulos pequeños, notas de formulario o texto sobre fotografías.

## No dependas nunca únicamente del color

Alrededor del 8% de los hombres (y un porcentaje menor de mujeres) presentan algún tipo de daltonismo, habitualmente dificultad para distinguir tonos de rojo y verde.

Por eso:

- **En formularios**: no marques un error solo con borde rojo; añade un mensaje explícito y un símbolo (`✕`).
- **En gráficos**: acompaña las series de color con etiquetas directas, patrones o formas distintas.
- **En enlaces dentro de párrafos**: mantenlos subrayados o con un contraste suficiente (`3:1` frente al texto normal que los rodea).

## Para profesionales: texto sobre imágenes

Si colocas un titular sobre una fotografía, no confíes en que una parte concreta sea oscura. Aplica siempre un **velo de contraste (*scrim*)** degradado semitransparente detrás del texto y compruébalo en las zonas más claras de la foto antes de aprobarlo.
