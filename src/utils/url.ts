export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

export function getModuleUrl(moduleSlug: string): string {
  return withBase(`modulos/${moduleSlug}/`);
}

export function getLessonUrl(moduleSlug: string, lessonSlug: string): string {
  return withBase(`modulos/${moduleSlug}/${lessonSlug}/`);
}

export function absoluteUrl(path: string, site?: URL): string {
  const origin = site ? site.toString().replace(/\/$/, '') : 'https://ximosa.github.io';
  return `${origin}${withBase(path)}`;
}
