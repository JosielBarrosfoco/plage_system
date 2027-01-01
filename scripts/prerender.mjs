// Gera um HTML completo para cada página no build.
// Assim o Google (e as prévias do WhatsApp/LinkedIn) leem o conteúdo e as
// meta tags sem precisar executar JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
const { render, pages, notFoundMeta, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

function page(meta, url, { noindex = false } = {}) {
  const canonical = SITE_URL + (meta.path === '/' ? '/' : meta.path);
  const img = meta.image ?? { path: '/og-image.png', width: 1200, height: 630 };
  const head = [
    noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    meta.keywords ? `<meta name="keywords" content="${esc(meta.keywords)}" />` : '',
    `<meta property="og:type" content="${meta.article ? 'article' : 'website'}" />`,
    meta.article ? `<meta property="article:published_time" content="${meta.article.published}" />` : '',
    meta.article ? `<meta property="article:modified_time" content="${meta.article.modified}" />` : '',
    '<meta property="og:locale" content="pt_BR" />',
    '<meta property="og:site_name" content="PLAGE System" />',
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE_URL}${img.path}" />`,
    `<meta property="og:image:width" content="${img.width}" />`,
    `<meta property="og:image:height" content="${img.height}" />`,
    img.alt ? `<meta property="og:image:alt" content="${esc(img.alt)}" />` : '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}${img.path}" />`,
    ...(meta.jsonLd ?? []).map((o) => `<script type="application/ld+json">${json(o)}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ');

  return template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`)
    .replace('<!--seo-->', head)
    .replace('<!--app-->', render(url));
}

for (const meta of pages) {
  const out = meta.path === '/' ? path.join(dist, 'index.html') : path.join(dist, meta.path.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(meta, meta.path));
}
fs.writeFileSync(path.join(dist, '404.html'), page(notFoundMeta, '/pagina-inexistente', { noindex: true }));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url><loc>${SITE_URL}${p.path === '/' ? '/' : p.path}</loc><lastmod>${p.article?.modified ?? today}</lastmod><priority>${p.path === '/' ? '1.0' : p.path.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizadas ${pages.length} páginas + 404, sitemap.xml gerado.`);
