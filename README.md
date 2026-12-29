# UX/UI desde cero — Curso gratuito de Webgae.com

Plataforma educativa estática construida con **Astro**, **Tailwind CSS v4** y **HTML/CSS/JavaScript ligero** para alojar el curso:

> **UX/UI desde cero. Aprende a diseñar experiencias digitales que funcionan**  
> Editado por [Webgae.com](https://webgae.com)

## Contenido incluido

- **12 módulos progresivos** (principiante, intermedio y avanzado) y **49 lecciones completas** en Markdown dentro de `src/content/lecciones/`.
- **Dashboard educativo en la portada** con progreso general, barra por módulo, filtro por nivel, acceso rápido para retomar la última lección visitada y reinicio seguro en dos pasos.
- **Laboratorio UX/UI (`/laboratorio/`) con 6 simuladores interactivos** sin dependencias externas ni backend:
  - Simulador de jerarquía visual (`HierarchySimulator.astro`)
  - Simulador de contraste y accesibilidad WCAG 2.2 real (`ContrastSimulator.astro`)
  - Simulador responsive y vista no responsive (`ResponsiveSimulator.astro`)
  - Constructor interactivo de wireframes persistente (`WireframeBuilder.astro`)
  - Auditoría de usabilidad con 7 errores detectables y propuesta corregida (`UsabilitySimulator.astro`)
  - Simulador de decisiones UX con pros y contras (`DecisionSimulator.astro`)
  - Además de laboratorio de *design tokens*, demostración de carga cognitiva (*chunking*) y menú interactivo.
- **Biblioteca de componentes UX/UI (`/componentes/`)**: 12 patrones interactivos (botones, formularios, campos, tarjetas, menús, barras de navegación, modales `<dialog>`, alertas, errores, estados de carga, pestañas y acordeones).
- **7 retos prácticos progresivos (`/retos/`)**: desde nivel inicial hasta avanzado, con criterios, solución orientativa y seguimiento local.
- **Evaluación por módulo y global (`/evaluacion/`)**: 12 tests de módulo (36 preguntas con feedback de opción elegida y opción correcta), 3 tests globales y resumen de finalización.
- **Resto de páginas de la academia**: Presentación, Temario completo, 12 páginas de módulo, 49 páginas de lección, Ejercicios, Recursos, Glosario con buscador, Proyecto final (*Clínica Dental Alameda*), Sobre Webgae, 404, `sitemap.xml` y `robots.txt`.
- **Progreso local**: sin registro ni base de datos. El avance se guarda en `localStorage` del navegador (`webgae_uxui_progress_v1`) y los wireframes en `webgae_uxui_wireframe_v1`; no se sincroniza entre dispositivos.

## Comandos locales

```sh
npm install
npm run dev      # Inicia el servidor de desarrollo en el puerto 3000
npm run build    # Genera el sitio estático en ./dist/
npm run preview  # Previsualiza la compilación estática en ./dist/
```

## Cómo publicar en GitHub Pages

El proyecto ya está configurado para generación estática (`output: 'static'`), incluye `public/.nojekyll` y un flujo listo en `.github/workflows/deploy.yml`.

1. Sube los cambios a la rama `main` (o `master`) de tu repositorio en GitHub.
2. En GitHub, abre **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada `push` compilará automáticamente el sitio definiendo `ASTRO_SITE` y `ASTRO_BASE` según tu usuario y nombre de repositorio, y publicará `./dist/` en GitHub Pages.
5. Si algún día utilizas un dominio propio, ajusta `ASTRO_SITE` a tu dominio y `ASTRO_BASE` a `/` en `.github/workflows/deploy.yml`.
