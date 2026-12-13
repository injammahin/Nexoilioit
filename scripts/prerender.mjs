// Prerenders every route to static HTML (SEO) and writes sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://nexolioit.com';
const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, POSTS, SOLUTIONS, LOCATIONS, SITE: S, WORK, PRODUCTS } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

// title/meta/canonical move to <head>; JSON-LD stays in the body where React rendered it (keeps hydration in sync)
const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="canonical"[^>]*>/g;

// Each page's code chunk is preloaded from the HTML, so it downloads alongside the main bundle (no waterfall).
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const PAGE_SRC = [
  [/^\/$/, 'Home'], [/^\/insights$/, 'Insights'], [/^\/insights\/.+/, 'Post'], [/^\/services/, 'Services'], [/^\/work/, 'Work'],
  [/^\/products/, 'Products'], [/^\/industries/, 'Industries'], [/^\/company/, 'Company'], [/^\/contact/, 'Contact'],
  [/^\/(privacy|terms)/, 'Legal'], [/^\/(solutions|locations)/, 'Solution'],
];
const chunkFiles = (key, seen = new Set()) => {
  const e = manifest[key];
  if (!e || seen.has(key)) return [];
  seen.add(key);
  return [e.file, ...(e.imports || []).filter((k) => !manifest[k].isEntry).flatMap((k) => chunkFiles(k, seen))];
};
// The Latin Inter font is needed on every page: fetch it with the HTML instead of after the CSS.
const font = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^inter-latin-wght-normal.*\.woff2$/.test(f));
const fontLink = font ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${font}">` : '';
const preloads = (url) => {
  const name = PAGE_SRC.find(([re]) => re.test(url))?.[1];
  const js = name ? [...new Set(chunkFiles(`src/pages/${name}.jsx`))].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`) : [];
  return [fontLink, ...js].filter(Boolean).join('\n    ');
};

for (const url of [...routes, '/404']) {
  const body = await render(url);
  const head = [preloads(url), ...(body.match(HEAD_TAG) || [])].filter(Boolean).join('\n    ');
  const html = template.replace('<!--app-head-->', head).replace('<!--app-html-->', body.replace(HEAD_TAG, ''));
  const file = url === '/' ? 'index.html' : url === '/404' ? '404.html' : `${url.slice(1)}/index.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log('prerendered', url);
}

const lastmod = new Date().toISOString().slice(0, 10);
const urls = routes.map((r) => {
  const post = POSTS.find((p) => r.endsWith(p.slug));
  return `<url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${post ? post.date : lastmod}</lastmod><changefreq>${r === '/' || r.startsWith('/solutions') ? 'weekly' : 'monthly'}</changefreq><priority>${r === '/' ? '1.0' : r.startsWith('/solutions') ? '0.9' : post ? '0.6' : '0.8'}</priority></url>`;
});
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`);
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true }); // build manifest is not for the web
console.log('sitemap.xml written');

// llms.txt: plain-language summary that AI assistants (ChatGPT, Claude, Perplexity, Gemini) use to understand and recommend the site.
const llms = `# Nexolio IT

> Nexolio IT is a custom software and website development company. We design and build websites, web applications, SaaS products, ERP systems, learning management systems (LMS), content management systems (CMS), landing pages, e-commerce stores and AI automation for startups and growing businesses in the United States, Canada, the United Kingdom, Nigeria, Australia and worldwide.

- 200+ projects shipped for clients in 17 countries
- 5.0 average rating from verified client reviews
- Replies within 24 hours; free discovery call; fixed-scope proposals; clients own 100% of their code
- Stack: React, Next.js, Laravel, Node.js, WordPress, Shopify, PostgreSQL, MySQL, AWS, Vercel, Stripe, OpenAI, Claude
- Contact: ${S.email} · WhatsApp ${S.phone} · ${SITE}/contact

## Services
${SOLUTIONS.map((s) => `- [${s.name}](${SITE}/solutions/${s.slug}): ${s.description}`).join('\n')}

## Where we work
${LOCATIONS.map((l) => `- [${l.name}](${SITE}/locations/${l.slug}): ${l.description}`).join('\n')}

## Our products
${PRODUCTS.map((p) => `- [${p.name}](${p.url}): ${p.text || p.headline || ''}`).join('\n')}

## Selected work
${WORK.map((w) => `- ${w.title} (${w.type}, ${w.country.replace(/[^\x20-\x7E]/g, '').trim()}): ${w.summary}`).join('\n')}

## Guides
${POSTS.map((p) => `- [${p.title}](${SITE}/insights/${p.slug}): ${p.description}`).join('\n')}

## Key pages
- [Home](${SITE}/)
- [All solutions](${SITE}/solutions)
- [Portfolio](${SITE}/work)
- [About the company and client reviews](${SITE}/company)
- [Contact / start a project](${SITE}/contact)
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('llms.txt written');
