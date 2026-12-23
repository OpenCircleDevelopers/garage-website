// Writes one HTML file per address so search engines get full pages.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { render, allRoutes } from '../dist-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '');

async function page(route, file) {
  // React puts <title> and <meta> first; move them into <head>.
  let html = render(route);
  let head = '';
  html = html.replace(/<title>[^<]*<\/title>|<meta name="(?:description|robots)"[^>]*>/g, (tag) => { head += tag; return ''; });
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  await writeFile(file, template.replace('<!--head-->', () => head).replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${route}">${html}</div>`));
}

for (const route of allRoutes) await page(route, `dist${route === '/' ? '' : route}/index.html`);
await page('/404', 'dist/404.html');
if (siteUrl) {
  const urls = allRoutes.map((r) => `<url><loc>${siteUrl}${r}</loc></url>`).join('');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
}
await rm('dist-ssr', { recursive: true });
console.log(`${allRoutes.length} pages written to dist${siteUrl ? ', plus sitemap.xml' : ''}`);
