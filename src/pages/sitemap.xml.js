import { site } from '../data/site.js';
import { projects } from '../data/projects.js';

// Lists every public page so search engines find the new URLs quickly.
export function GET() {
  const paths = ['/', '/work', '/craft', '/about', ...projects.map((p) => `/${p.slug}`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
