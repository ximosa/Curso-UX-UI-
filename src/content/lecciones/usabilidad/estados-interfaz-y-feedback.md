---
title: "Estados de carga, vacío, éxito y error en interfaces digitales"
description: "Descubre por qué diseñar únicamente la pantalla ideal deja cabos sueltos y cómo resolver cada estado con claridad."
moduleSlug: "usabilidad"
order: 3
duration: "14 min"
level: "Intermedio"
summary: "Una interfaz real no está siempre llena de datos perfectos. Diseñar estados de carga, vacío, éxito y error evita la incertidumbre y da sensación de control."
interactiveLab: "none"
exercise:
  title: "Diseña los cuatro estados de un buscador"
  objective: "Anticipar qué verá el usuario antes, durante y después de interactuar."
  steps:
    - "Imagina el buscador de cursos o productos de una web."
    - "Describe qué debería mostrarse en estos cuatro momentos: mientras carga, cuando no hay resultados, cuando hay un fallo de red y cuando sí encuentra coincidencias."
    - "Asegúrate de que en el estado «sin resultados» el usuario tenga siempre una salida útil (limpiar filtros o ver categorías)."
  hint: "Nunca dejes una pantalla en blanco sin explicación ni un icono girando eternamente."
---

## El silencio genera desconfianza

Pulsa un botón de «Enviar pedido» y que no ocurra absolutamente nada durante cuatro segundos. ¿Qué hace cualquier persona? Vuelve a pulsarlo tres veces por si acaso —y quizá duplique el pedido— o cierra la página pensando que se ha roto.

Mostrar el **estado del sistema** en todo momento es una de las bases de la buena experiencia de usuario.

## Los cinco estados que no deberías olvidar

1. **Estado inicial o ideal**: contenido cargado con normalidad y jerarquía clara.
2. **Estado de carga (*loading*)**: avisa de que la acción está en curso (desactiva momentáneamente el botón con texto «Enviando…» o muestra bloques *skeleton* suaves).
3. **Estado vacío (*empty state*)**: primera visita, carrito vacío o búsqueda sin coincidencias. Explica por qué no hay nada y ofrece el siguiente paso lógico.
4. **Estado de éxito**: confirmación inequívoca («Consulta enviada. Te responderemos en menos de 24 h») con opción de volver o ver un resumen.
5. **Estado de error**: explica qué falló, si se conservan los datos y cómo reintentarlo o pedir ayuda alternativa.

## Ejemplo cotidiano: la barra de progreso de un electrodoméstico

Una lavadora moderna muestra «23 min restantes · Aclarado». No hace el lavado más rápido, pero evita que la abras antes de tiempo o pienses que se ha parado. En web pasa exactamente igual.

## Para profesionales: latencia percibida

Si una operación tarda menos de 300 ms, suele sentirse inmediata sin necesidad de destellos ni spinners que parpadeen. Si tarda más de 1 segundo, un indicador discreto tranquiliza. Y si supera varios segundos, explica qué está ocurriendo («Generando documento…») para que el usuario sepa que todo sigue en marcha.
