---
title: "Formularios claros y mensajes de error que ayudan de verdad"
description: "Aprende a diseñar formularios que no frustren y mensajes de error concretos, humanos y fáciles de corregir."
moduleSlug: "usabilidad"
order: 2
duration: "15 min"
level: "Intermedio"
summary: "Un buen mensaje de error nunca culpa al usuario ni habla con códigos técnicos: explica qué ha ocurrido y cómo solucionarlo en un paso."
interactiveLab: "before-after-form"
exercise:
  title: "Reescribe tres mensajes de error hostiles"
  objective: "Transformar avisos técnicos o vagos en instrucciones claras y amables."
  steps:
    - "Toma estos avisos: «Error: formato incorrecto», «Teléfono inválido» y «Operación no permitida (500)»."
    - "Reescribe cada uno en una frase breve indicando qué revisar y qué puede hacer el usuario ahora."
    - "Comprueba que el tono sea sereno, respetuoso y libre de tecnicismos."
  hint: "Incluye siempre un ejemplo válido si el campo exige un formato específico."
---

## Por qué los formularios son el punto más delicado

Casi todo objetivo importante en una web pasa por un formulario: pedir cita, registrarse, solicitar presupuesto, contactar o pagar. Un solo mensaje confuso aquí puede tirar por la borda todo el trabajo de marketing y diseño previo.

## Principios de un formulario amable

- **Pide solo lo imprescindible**: cada campo adicional es una oportunidad extra de abandono.
- **No borres lo ya escrito tras un fallo**: pocas cosas frustran más que enviar un formulario, ver un error y encontrarse todos los campos en blanco otra vez.
- **Valida en el momento oportuno**: avisar de que falta la `@` *antes* de que escribas la tercera letra molesta; validar al salir del campo o al pulsar enviar resulta mucho más respetuoso.
- **Etiqueta y ayuda unidas al campo**: coloca instrucciones breves («sin espacios» o «mínimo 8 caracteres») siempre visibles arriba o debajo del input.

## Cómo escribir mensajes de error excelentes

| Mensaje deficiente | Mensaje claro y útil |
| --- | --- |
| «Campo inválido» | «Escribe un correo electrónico válido, por ejemplo: nombre@dominio.es.» |
| «Error de contraseña» | «Tu contraseña necesita al menos 8 caracteres para continuar.» |
| «No se pudo enviar» | «No hay conexión con el servidor ahora mismo. Conservamos tu texto: inténtalo en unos minutos.» |

## Para profesionales: accesibilidad en errores

No basta con pintar el borde de rojo: asocia el mensaje al campo mediante `aria-describedby`, marca `aria-invalid="true"` cuando falle y lleva el foco al primer error (o a un resumen superior clicable) al enviar un formulario largo. Así también resulta navegable para lectores de pantalla y teclado.
