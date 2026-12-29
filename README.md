# UX/UI Academy — Aprende a diseñar experiencias digitales

![Astro](https://img.shields.io/badge/Astro-7.5-BC52EE?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22.23.4-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Static_Site-222222?style=flat-square&logo=githubpages&logoColor=white)
![Licencia](https://img.shields.io/badge/Licencia-Pendiente_de_definici%C3%B3n-64748B?style=flat-square)

**UX/UI Academy** es una plataforma educativa interactiva creada para aprender diseño de experiencia de usuario (**UX**) y diseño de interfaces digitales (**UI**) desde cero hasta un nivel avanzado.

En lugar de limitarse a teoría o definiciones sueltas, el curso combina explicaciones claras con simuladores interactivos, retos prácticos, evaluaciones con retroalimentación y un proyecto final guiado. Está pensado tanto para personas sin experiencia previa como para perfiles técnicos y creativos que quieren mejorar la usabilidad, la accesibilidad y la calidad de sus productos digitales.

Este proyecto forma parte del ecosistema educativo de **[Webgae.com](https://webgae.com)**, donde se desarrollan proyectos, recursos y formación especializados en diseño y desarrollo web.

## Índice

- [Demo online](#demo-online)
- [Características principales](#características-principales)
- [Contenido educativo](#contenido-educativo)
- [Capturas de pantalla](#capturas-de-pantalla)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Despliegue en GitHub Pages](#despliegue-en-github-pages)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Filosofía UX/UI](#filosofía-uxui)
- [Público objetivo](#público-objetivo)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)
- [Autor y Webgae](#autor-y-webgae)

## Demo online

> **URL de publicación pendiente de confirmar.**  
> El archivo `astro.config.mjs` usa `https://ximosa.github.io` como valor por defecto de `ASTRO_SITE` y el flujo de GitHub Actions calcula la dirección automáticamente según el propietario y el nombre del repositorio. Sustituye el marcador inferior cuando la publicación en GitHub Pages esté activa:
>
> 🔗 **[Acceder a la academia online](https://TU-USUARIO.github.io/TU-REPOSITORIO/)** *(pendiente de sustituir por la URL definitiva)*

## Características principales

- **Curso progresivo en 12 módulos**: recorrido estructurado en tres niveles (*Principiante*, *Intermedio* y *Avanzado*) con **49 lecciones en Markdown** que incluyen explicaciones comprensibles, analogías cotidianas y enfoque aplicado.
- **Dashboard educativo en la portada**: visión global del avance con porcentaje general, barras de progreso por módulo, filtros por nivel, tarjeta para retomar la última lección visitada y reinicio seguro en dos pasos.
- **Laboratorio UX/UI (`/laboratorio/`)**: incluye **6 simuladores interactivos** ejecutados íntegramente en el navegador:
  - Simulador de jerarquía visual (tamaño, espaciado, contraste, color y posición del botón).
  - Simulador de contraste y accesibilidad con cálculo real WCAG 2.2 y sugerencia automática de color.
  - Simulador responsive con selector continuo de ancho y modo «no responsive».
  - Constructor interactivo de wireframes con persistencia local (`webgae_uxui_wireframe_v1`).
  - Auditoría de usabilidad con 7 problemas detectables y propuesta corregida.
  - Simulador de decisiones UX con pros, contras y consecuencias.
  - Complementado con laboratorio de *design tokens*, demostración de carga cognitiva (*chunking*) y navegación interactiva.
- **Biblioteca de componentes UX/UI (`/componentes/`)**: 12 patrones de interfaz interactivos (botones, formularios, campos de entrada, tarjetas, menús, barras de navegación, modales `<dialog>`, alertas, mensajes de error, indicadores de carga, pestañas y acordeones) con buenas prácticas, errores habituales y criterios de accesibilidad.
- **Retos prácticos progresivos (`/retos/`)**: 7 desafíos de nivel *Inicial*, *Intermedio* y *Avanzado* con problema, objetivos, restricciones, criterios de revisión, solución orientativa y seguimiento local.
- **Evaluación y autoevaluación (`/evaluacion/`)**: 12 cuestionarios por módulo (36 preguntas con explicación tanto de la opción elegida como de la correcta), 3 bloques globales de autoevaluación y pantalla de resumen al avanzar. *La plataforma no expide certificados oficiales.*
- **Seguimiento local del progreso**: guardado automático en `localStorage` (`webgae_uxui_progress_v1`) sin registro, sin base de datos y sin sincronización entre dispositivos.
- **Ejercicios, glosario y recursos**: página de ejercicios (`/ejercicios/`), biblioteca de recursos (`/recursos/`) y glosario con buscador interactivo (`/glosario/`).
- **Proyecto final práctico (`/proyecto-final/`)**: caso real guiado en 9 fases (*Clínica Dental Alameda*) que integra investigación, arquitectura, wireframes, UI, responsive, accesibilidad y testing.
- **Diseño responsive, accesible y optimizado**: interfaz adaptada a móviles, tablets y escritorio, con generación de `sitemap.xml` y `robots.txt`.

## Contenido educativo

El curso se divide en **12 módulos** y **49 lecciones**:

| N.º | Módulo | Nivel | Lecciones | Duración est. | Qué aprenderás |
| :-: | :-- | :-- | :-: | :-: | :-- |
| 01 | **Introducción al UX/UI** | Principiante | 4 | 50 min | Diferenciar UX, UI y diseño web; detectar fallos en interfaces atractivas y entender cómo colaboran los perfiles UX/UI. |
| 02 | **Psicología y comportamiento del usuario** | Principiante | 4 | 55 min | Reducir la carga cognitiva, aplicar con criterio las leyes de Hick, Fitts, Jakob y Miller, y fomentar la confianza sin manipular. |
| 03 | **Investigación UX** | Principiante | 4 | 60 min | Realizar entrevistas y encuestas útiles, analizar la competencia y construir *user personas* y *customer journeys* basados en hechos. |
| 04 | **Arquitectura de la información** | Principiante | 4 | 55 min | Organizar contenidos, categorías, menús, *sitemaps* y flujos de usuario para que navegar resulte evidente. |
| 05 | **Wireframes y prototipos** | Intermedio | 4 | 60 min | Distinguir wireframe, mockup y prototipo, estructurar páginas clave y validar flujos antes del diseño visual. |
| 06 | **Diseño visual UI** | Intermedio | 5 | 75 min | Dominar color, tipografía, jerarquía visual, espacio en blanco, retículas, componentes reutilizables y *design tokens*. |
| 07 | **Usabilidad** | Intermedio | 4 | 60 min | Eliminar fricciones en navegación y formularios, diseñar estados y mensajes de error claros y aplicar las heurísticas de Nielsen. |
| 08 | **Diseño responsive y mobile first** | Intermedio | 4 | 55 min | Priorizar pantallas pequeñas, adaptar navegación y experiencia táctil, y definir puntos de ruptura basados en contenido. |
| 09 | **Accesibilidad digital** | Intermedio | 4 | 60 min | Integrar fundamentos WCAG, contraste suficiente, foco de teclado, HTML semántico, textos alternativos y formularios accesibles. |
| 10 | **Conversión y experiencia de negocio** | Avanzado | 4 | 60 min | Mejorar páginas de servicio, tiendas online y negocios locales aplicando persuasión ética, CRO y métricas útiles. |
| 11 | **Testing y mejora continua** | Avanzado | 4 | 55 min | Planificar pruebas de usabilidad económicas, interpretar tests A/B y analítica, y priorizar iteraciones por impacto y esfuerzo. |
| 12 | **UX/UI avanzado y profesional** | Avanzado | 4 | 70 min | Aplicar Design Thinking, Atomic Design, UX Writing, documentación para desarrollo (*handoff*) y preparación de portfolio. |

## Capturas de pantalla

Actualmente el repositorio **no incluye capturas de pantalla de la interfaz** (los archivos existentes en `src/assets/images/` son fotografías editoriales integradas en las páginas del curso).

Cuando se añadan capturas reales, pueden guardarse en `docs/capturas/` y mostrarse aquí sustituyendo los marcadores pendientes:

| Vista | Ruta sugerida *(pendiente de añadir)* |
| :-- | :-- |
| Dashboard educativo y progreso general | `docs/capturas/inicio-dashboard.png` *(pendiente)* |
| Laboratorio UX/UI y simuladores | `docs/capturas/laboratorio-simuladores.png` *(pendiente)* |
| Biblioteca de componentes interactivos | `docs/capturas/biblioteca-componentes.png` *(pendiente)* |
| Vista de lección y evaluación por módulo | `docs/capturas/leccion-modulo.png` *(pendiente)* |

## Tecnologías utilizadas

![Astro](https://img.shields.io/badge/Astro-7.5.4-BC52EE?style=flat-square&logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Markdown](https://img.shields.io/badge/Markdown-000000?style=flat-square&logo=markdown&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

- **Astro (`^7.5.4`)**: generación estática (`output: 'static'`) y gestión tipada de lecciones con Content Collections.
- **Tailwind CSS v4 (`^4.3.5`)**: estilos utilitarios integrados mediante `@tailwindcss/vite`.
- **HTML, CSS y JavaScript ligero**: simuladores, biblioteca de componentes, buscador del glosario y seguimiento en `localStorage` sin frameworks de cliente adicionales.
- **TypeScript**: tipado de datos del temario, cuestionarios, retos, glosario y utilidades de rutas.
- **Markdown**: las 49 lecciones del curso almacenadas en `src/content/lecciones/`.
- **GitHub Pages y GitHub Actions**: despliegue estático automatizado mediante `.github/workflows/deploy.yml`.

> En `package.json` también figura `@astrojs/node` (`^11.2.3`) como dependencia instalada, aunque la configuración actual de `astro.config.mjs` genera el sitio en modo estático (`output: 'static'`).

## Instalación y ejecución local

### Requisitos previos

- **Node.js `>=22.23.4`** (según el campo `engines` de `package.json`).
- **npm** para instalar dependencias y ejecutar los scripts.

### Pasos

```bash
# 1. Clonar el repositorio (sustituye los marcadores por la ruta real)
git clone https://github.com/TU-USUARIO/TU-REPOSITORIO.git
cd TU-REPOSITORIO

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo (puerto 3000)
npm run dev

# 4. Generar la compilación estática de producción en ./dist/
npm run build

# 5. Previsualizar la compilación generada en local (puerto 3000)
npm run preview
```

### Scripts disponibles en `package.json`

| Comando | Acción real |
| :-- | :-- |
| `npm run dev` | `astro dev --host 0.0.0.0 --port 3000` |
| `npm run build` | `astro build` |
| `npm run preview` | `astro preview --host 0.0.0.0 --port 3000` |
| `npm run start` | `astro preview --host 0.0.0.0 --port 3000` |
| `npm run astro` | Ejecuta el CLI de Astro (`astro`) |

## Despliegue en GitHub Pages

El repositorio está preparado para publicarse en GitHub Pages sin configuración manual adicional de compilación:

- **`astro.config.mjs`**: define `output: 'static'`, `trailingSlash: 'always'` y lee las variables de entorno `ASTRO_SITE` (por defecto `https://ximosa.github.io`) y `ASTRO_BASE` (por defecto `/`).
- **`src/utils/url.ts`**: gestiona los enlaces y recursos internos teniendo en cuenta la ruta base (`withBase`) para que funcionen tanto en `/` como en una subcarpeta de repositorio.
- **`public/.nojekyll`**: evita que Jekyll interfiera con los archivos generados por Astro.
- **`.github/workflows/deploy.yml`**: se ejecuta en cada `push` a `main` o `master` (y manualmente con `workflow_dispatch`), instala dependencias con `npm install --no-audit --no-fund`, compila con Node 22 definiendo dinámicamente `ASTRO_SITE` y `ASTRO_BASE`, sube `./dist` y despliega mediante `actions/deploy-pages@v4`.

### Cómo activar la publicación

1. Sube el proyecto a la rama `main` o `master` de tu repositorio en GitHub.
2. En el repositorio, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Espera a que finalice el flujo **Deploy to GitHub Pages** en la pestaña **Actions** y obtén la URL publicada.
5. Si en el futuro utilizas un dominio propio, ajusta `ASTRO_SITE` y define `ASTRO_BASE: "/"` en `.github/workflows/deploy.yml`.

## Estructura del proyecto

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow de compilación y despliegue en GitHub Pages
├── public/
│   ├── .nojekyll               # Desactiva el procesamiento Jekyll en GitHub Pages
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/images/          # Fotografías editoriales usadas en las páginas
│   ├── components/
│   │   ├── simulators/         # 6 simuladores interactivos del laboratorio UX/UI
│   │   └── *.astro             # Cabecera, pie, demos, barra lateral y widgets de quiz
│   ├── content/
│   │   └── lecciones/          # 49 lecciones en Markdown organizadas por módulo
│   ├── content.config.ts       # Esquema de Content Collections de Astro
│   ├── data/                   # Metadatos del curso, quizzes, retos, glosario, recursos y proyecto final
│   ├── layouts/
│   │   └── BaseLayout.astro    # Plantilla base con SEO y metadatos
│   ├── pages/
│   │   ├── index.astro         # Dashboard educativo principal
│   │   ├── laboratorio.astro   # Laboratorio UX/UI con los 6 simuladores
│   │   ├── componentes.astro   # Biblioteca de 12 componentes interactivos
│   │   ├── retos.astro         # 7 retos prácticos progresivos
│   │   ├── evaluacion.astro    # Evaluaciones globales y estado de módulos
│   │   ├── temario.astro       # Mapa completo de módulos y lecciones
│   │   ├── proyecto-final.astro
│   │   ├── ejercicios.astro
│   │   ├── glosario.astro
│   │   ├── recursos.astro
│   │   ├── presentacion.astro
│   │   ├── sobre-webgae.astro
│   │   ├── 404.astro
│   │   ├── robots.txt.ts
│   │   ├── sitemap.xml.ts
│   │   └── modulos/[modulo]/   # Índice de cada módulo y páginas de lección
│   ├── styles/
│   │   └── global.css          # Estilos globales y configuración Tailwind CSS v4
│   └── utils/
│       └── url.ts              # Utilidades de rutas seguras con base path
├── astro.config.mjs            # Configuración estática y variables ASTRO_SITE / ASTRO_BASE
├── package.json                # Scripts y dependencias del proyecto
└── tsconfig.json               # Configuración estricta de TypeScript para Astro
```

## Filosofía UX/UI

La academia aplica los mismos principios que enseña en su temario:

- **Claridad y jerarquía visual**: estructura editorial limpia, tipografía legible, espaciado consistente y navegación predecible sin saturar al alumno.
- **Usabilidad y control del usuario**: seguimiento local transparente, confirmación en dos pasos antes de reiniciar el progreso y mensajes de error claros.
- **Accesibilidad**: foco visible por teclado, etiquetas asociadas en formularios, uso de elementos nativos (`<dialog>`, `<details>`), contraste evaluable y respeto a preferencias de movimiento reducido.
- **Aprendizaje práctico e interactivo**: cada concepto se refuerza con analogías cotidianas, simuladores manipulables, retos guiados y retroalimentación inmediata en las evaluaciones.

## Público objetivo

- **Principiantes** sin experiencia previa que quieren aprender a diseñar experiencias digitales con orden.
- **Diseñadores gráficos** que desean dar el salto al diseño de interfaces y productos digitales.
- **Desarrolladores frontend** que buscan mejorar la usabilidad, la jerarquía visual y la accesibilidad de sus proyectos.
- **Diseñadores web** que quieren estructurar su trabajo con metodología profesional.
- **Autónomos, empresas y profesionales** que necesitan entender cómo mejorar la experiencia de sus clientes en internet.

## Contribuciones

Las sugerencias de mejora, correcciones de contenido o propuestas técnicas son bienvenidas mediante el flujo habitual de GitHub:

1. Haz un **fork** del repositorio.
2. Crea una **rama de trabajo** a partir de la rama principal (por ejemplo, `mejora/nombre-descriptivo`).
3. Realiza tus cambios y comprueba que `npm run build` finaliza sin errores.
4. Abre una **pull request** explicando brevemente qué problema resuelve o qué mejora introduce.

## Licencia

Este repositorio **no incluye actualmente un archivo `LICENSE`**. La licencia de uso y distribución está **pendiente de definición**. Hasta que se añada una licencia explícita, consulta con la autoría antes de redistribuir o reutilizar el contenido fuera de su propósito educativo original.

## Autor y Webgae

Proyecto creado y mantenido por **[Webgae.com](https://webgae.com)**.

Webgae desarrolla proyectos, recursos y formación orientados al diseño y desarrollo web, la experiencia de usuario y la mejora práctica de productos digitales.

- 🌐 Sitio web: **[https://webgae.com](https://webgae.com)**
