import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://amann-singh.vercel.app').replace(/\/$/, '');
  const projects = await getCollection('projects', ({ data }) => data.published);

  const staticRoutes = ['', '/work', '/about', '/contact'];
  const projectRoutes = projects.map((p) => `/work/${p.id}`);
  const allRoutes = [...staticRoutes, ...projectRoutes];

  const today = new Date().toISOString().split('T')[0];

  const urls = allRoutes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route || '/'}</loc>
    <lastmod>${today}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
