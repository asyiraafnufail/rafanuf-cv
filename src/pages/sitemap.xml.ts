import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://rafanuf.cv';
  const lastmod = new Date().toISOString().slice(0, 10);

  const staticBasePaths = ['/', '/about', '/work', '/music', '/notes', '/contact'];
  const projects = await getCollection('projects');
  const notes = await getCollection('notes');

  const basePaths = [
    ...staticBasePaths,
    ...projects.map((p) => `/work/${p.id}`),
    ...notes.map((n) => `/notes/${n.id}`),
  ];

  const entries = basePaths.flatMap((base) => {
    const enUrl = `${origin}${base}`;
    const idUrl = `${origin}${base === '/' ? '/id' : `/id${base}`}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    ].join('\n');

    return [
      `  <url>\n    <loc>${enUrl}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
      `  <url>\n    <loc>${idUrl}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
