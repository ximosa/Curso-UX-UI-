import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { MODULES } from '../data/course';
import { absoluteUrl } from '../utils/url';

export const GET: APIRoute = async ({ site }) => {
  const lessons = await getCollection('lecciones');
  const slugFromId = (id: string) => id.split('/').pop()?.replace(/\.md$/, '') ?? id;

  const staticPaths = [
    '',
    'presentacion/',
    'temario/',
    'laboratorio/',
    'componentes/',
    'retos/',
    'ejercicios/',
    'recursos/',
    'glosario/',
    'proyecto-final/',
    'evaluacion/',
    'sobre-webgae/',
  ];

  const modulePaths = MODULES.map((m) => `modulos/${m.slug}/`);
  const lessonPaths = lessons.map((l) => `modulos/${l.data.moduleSlug}/${slugFromId(l.id)}/`);

  const allUrls = [...staticPaths, ...modulePaths, ...lessonPaths].map((p) => absoluteUrl(p, site));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
