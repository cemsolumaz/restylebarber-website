import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(meta, jsonLd) {
  const robots = meta.robots || 'index, follow, max-image-preview:large, max-snippet:-1';
  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="robots" content="${escapeAttr(robots)}" />`,
    `<link rel="canonical" href="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:site_name" content="Re-Style Barbers" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`,
    `<script id="restyle-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ].join('\n    ');
}

async function run() {
  const entryPath = path.join(ssrDir, 'entry-server.js');
  const mod = await import(pathToFileURL(entryPath).href);
  const { render, PUBLIC_ROUTES, getRouteSeoMeta, buildStructuredDataGraph } = mod;

  const template = fs.readFileSync(templatePath, 'utf-8');
  const routesToRender = [...PUBLIC_ROUTES, '/404'];

  for (const route of routesToRender) {
    const meta = getRouteSeoMeta(route);
    const jsonLd = buildStructuredDataGraph(meta);
    const appHtml = render(route);
    const headTags = buildHeadTags(meta, jsonLd);

    const html = template
      .replace('<!--SEO_HEAD-->', headTags)
      .replace('<!--APP_HTML-->', appHtml);

    let outFile;
    if (route === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanRoute = route.replace(/^\/+/, '');
      outFile = path.join(distDir, cleanRoute, 'index.html');
    }

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outFile)}`);
  }

  // Generate canonical XML sitemap automatically during production build
  const todayIso = new Date().toISOString().slice(0, 10);
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...PUBLIC_ROUTES.map((route) => {
      const loc =
        route === '/'
          ? 'https://restylebarber.co.uk/'
          : `https://restylebarber.co.uk${route}`;
      return `  <url><loc>${loc}</loc><lastmod>${todayIso}</lastmod></url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml (${PUBLIC_ROUTES.length} canonical URLs)`);

  // Clean up temporary SSR build directory
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
