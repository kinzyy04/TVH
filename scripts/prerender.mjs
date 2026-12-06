import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST_DIR = path.resolve(ROOT, 'dist');
const SSR_ENTRY = path.resolve(ROOT, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
const { renderRoute, PRERENDER_ROUTES } = await import(pathToFileURL(SSR_ENTRY).href);

const SITE_URL = 'https://thevisualhouse.web.app';
const TODAY = new Date().toISOString().split('T')[0];

const sitemapEntries = [];

for (const { route, indexable } of PRERENDER_ROUTES) {
  const { html, headTags } = renderRoute(route);

  let pageHtml = template
    .replace('<!--app-html-->', html)
    .replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      `<!--seo-head-start-->\n    ${headTags}\n    <!--seo-head-end-->`
    );

  // Preload hero founder portrait only on the homepage for optimal LCP
  if (route === '/') {
    pageHtml = pageHtml.replace(
      '</head>',
      '  <link rel="preload" as="image" href="/images/founder-tvh.webp" type="image/webp" />\n  </head>'
    );
  }

  let outPath;
  if (route === '/') {
    outPath = path.join(DIST_DIR, 'index.html');
  } else if (route.endsWith('.html')) {
    outPath = path.join(DIST_DIR, route.replace(/^\//, ''));
  } else {
    const cleanDir = route.replace(/^\//, '').replace(/\/$/, '');
    outPath = path.join(DIST_DIR, cleanDir, 'index.html');
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pageHtml, 'utf-8');
  console.log(`Pre-rendered: ${route} -> ${path.relative(ROOT, outPath)}`);

  if (indexable) {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    const priority =
      route === '/'
        ? '1.0'
        : route === '/services/' || route === '/portfolio/' || route === '/contact/'
          ? '0.9'
          : route.startsWith('/services/')
            ? '0.85'
            : '0.75';
    sitemapEntries.push({ loc, lastmod: TODAY, priority });
  }
}

// Generate valid sitemap.xml containing only canonical, indexable HTTP 200 URLs
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated sitemap.xml with ${sitemapEntries.length} canonical URLs.`);

// Clean up temporary SSR build directory
fs.rmSync(path.resolve(ROOT, 'dist-ssr'), { recursive: true, force: true });
