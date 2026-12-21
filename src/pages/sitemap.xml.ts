import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://rafanuf.cv';
  const staticPaths = [
    '/',
    '/about',
    '/work',
    '/music',
    '/notes',
    '/contact',
    '/id',
    '/id/about',
    '/id/work',
    '/id/music',
    '/id/notes',
    '/id/contact',
  ];

  const projects = await getCollection('projects');
  const notes = await getCollection('notes');

  const dynamicPaths = [
    ...projects.flatMap((p) => [`/work/${p.id}`, `/id/work/${p.id}`]),
    ...notes.flatMap((n) => [`/notes/${n.id}`, `/id/notes/${n.id}`]),
  ];

  const allUrls = [...staticPaths, ...dynamicPaths].map((p) => `${origin}${p}`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
