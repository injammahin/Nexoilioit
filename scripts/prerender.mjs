// Prerenders every route to static HTML (SEO) and writes sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://nexolioit.com';
const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, POSTS, SOLUTIONS, LOCATIONS, INDUSTRIES, SITE: S, WORK, PRODUCTS } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

// title/meta/canonical move to <head>; JSON-LD stays in the body where React rendered it (keeps hydration in sync)
const HEAD_TAG = /<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/g;

// Each page's code chunk is preloaded from the HTML, so it downloads alongside the main bundle (no waterfall).
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const PAGE_SRC = [
  [/^\/$/, 'Home'], [/^\/insights$/, 'Insights'], [/^\/insights\/.+/, 'Post'], [/^\/services/, 'Services'], [/^\/work$/, 'Work'], [/^\/work\/.+/, 'CaseStudyPage'],
  [/^\/products/, 'Products'], [/^\/industries$/, 'Industries'], [/^\/company/, 'Company'], [/^\/contact/, 'Contact'],
  [/^\/(privacy|terms)/, 'Legal'], [/^\/solutions/, 'Solution'], [/^\/(locations|industries\/.)/, 'Landing'], [/^\/pricing/, 'Pricing'], [/^\/virtual-gifts/, 'Gifts'], [/^\/packages\//, 'Package'], [/^\/admin/, 'Admin'],
  [/^\/tools/, 'Tools'], [/^\/for(\/|$)/, 'Buyers'], [/^\/compare/, 'Compare'], [/^\/free/, 'Free'], [/^\/(guides|thank-you|sample-proposal|authors)/, 'Extra'],
  [/^\/(search|find-my-solution|project-brief|website-checker|free-online-shop-builder|client-portal-demo|building|questions|bn|one-pager)$/, 'Grow'], [/^\/[a-z0-9-]+$/, 'Offers'], [/^\/integrations/, 'Offers'],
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
  const post = url.match(/^\/insights\/([^/]+)/);
  const md = post ? Object.keys(manifest).find((k) => k.startsWith(`src/data/posts/${post[1]}.md`)) : null;
  const kind = { for: 'buyer', compare: 'compare', locations: 'location', industries: 'industry', integrations: 'integration' }[url.split('/')[1]];
  const seg = url.split('/').pop();
  const pageJson = Object.keys(manifest).find((k) => (kind ? k === `src/data/pages/${kind}/${seg}.json` : /^src\/data\/pages\/(offer|budget|a11y)\//.test(k) && k.endsWith(`/${seg}.json`)) && url.split('/').length <= 3);
  const js = name ? [...new Set([...chunkFiles(`src/pages/${name}.jsx`), ...(md ? chunkFiles(md) : []), ...(pageJson ? chunkFiles(pageJson) : [])])].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`) : [];
  return [fontLink, ...js].filter(Boolean).join('\n    ');
};

for (const url of [...routes, '/404']) {
  const body = await render(url);
  const head = [preloads(url), ...(body.match(HEAD_TAG) || [])].filter(Boolean).join('\n    ');
  const tpl = /noindex/.test(head) ? template.replace(/\s*<meta name="robots"[^>]*>/, '') : template; // page's own robots tag wins
  const html = tpl.replace('<!--app-head-->', head).replace('<!--app-html-->', body.replace(HEAD_TAG, ''));
  const file = url === '/' ? 'index.html' : url === '/404' ? '404.html' : `${url.slice(1)}/index.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log('prerendered', url);
}

const lastmod = new Date().toISOString().slice(0, 10);
const PRIVATE = ['/admin', '/thank-you', '/one-pager', '/search'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const entry = (r) => {
  const post = r.startsWith('/insights/') && POSTS.find((p) => r === `/insights/${p.slug}`);
  const pri = r === '/' ? '1.0' : /^\/(solutions|pricing|packages|locations|industries\/)/.test(r) ? '0.9' : post ? (post.long ? '0.7' : '0.6') : '0.8';
  const freq = r === '/' || /^\/(solutions|pricing|insights$)/.test(r) ? 'weekly' : 'monthly';
  const img = post ? `<image:image><image:loc>${SITE}${post.cover}</image:loc><image:title>${esc(post.title)}</image:title></image:image>` : '';
  return `<url><loc>${SITE}${r === '/' ? '/' : r}</loc><lastmod>${post ? post.date : lastmod}</lastmod><changefreq>${freq}</changefreq><priority>${pri}</priority>${img}</url>`;
};
const pub = routes.filter((r) => !PRIVATE.includes(r));
const NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"';
const set = (list) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset ${NS}>${list.map(entry).join('')}</urlset>\n`;
// Sitemap index: core pages and articles in separate files (easier to monitor coverage in Search Console).
const pagesMap = pub.filter((r) => !r.startsWith('/insights/')), postsMap = pub.filter((r) => r.startsWith('/insights/'));
fs.writeFileSync(path.join(dist, 'sitemap-pages.xml'), set(pagesMap));
fs.writeFileSync(path.join(dist, 'sitemap-posts.xml'), set(postsMap));
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['sitemap-pages.xml', 'sitemap-posts.xml'].map((s) => `<sitemap><loc>${SITE}/${s}</loc><lastmod>${lastmod}</lastmod></sitemap>`).join('')}</sitemapindex>\n`);
// Every public URL, one per line: deploy.sh sends these to IndexNow (Bing, Yandex, Seznam, Naver; Bing powers ChatGPT search).
fs.writeFileSync(path.join(dist, 'urls.txt'), pub.map((r) => SITE + (r === '/' ? '/' : r)).join('\n') + '\n');
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true }); // build manifest is not for the web
console.log(`sitemaps: ${pagesMap.length} pages + ${postsMap.length} articles`);
console.log('sitemap.xml written');

// llms.txt: plain-language summary that AI assistants (ChatGPT, Claude, Perplexity, Gemini) use to understand and recommend the site.
const llms = `# Nexolio IT

> Nexolio IT is a custom software and website development company. We design and build websites, web applications, SaaS products, ERP systems, learning management systems (LMS), content management systems (CMS), landing pages, e-commerce stores and AI automation for startups and growing businesses in the United States, Canada, the United Kingdom, Nigeria, Australia and worldwide.

- 200+ projects shipped for clients in 17 countries
- 5.0 average rating from verified client reviews
- Replies within 24 hours; free discovery call; fixed-scope proposals; clients own 100% of their code
- Stack: React, Next.js, Laravel, Node.js, WordPress, Shopify, PostgreSQL, MySQL, AWS, Vercel, Stripe, OpenAI, Claude
- Contact: ${S.email} · WhatsApp ${S.phone} · ${SITE}/contact

## Pricing
- [Cost calculator and prices](${SITE}/pricing): instant estimates for websites, web apps, SaaS, ERP, LMS, e-commerce, AI software and dedicated monthly teams. Starting prices: landing page from $399, business website from $1,199, e-commerce from $1,599, web app and custom software from $3,999, SaaS MVP from $6,399, ERP from $7,999, AI chatbot from $1,199. Dedicated developers from $2,200 per month.
- [$1,899 Launch & Grow Package](${SITE}/packages/website-seo-growth-package): custom website, full SEO, Facebook and Instagram managed for 2 months and digital marketing, live in 28 days.

## Services
${SOLUTIONS.map((s) => `- [${s.name}](${SITE}/solutions/${s.slug}): ${s.description}`).join('\n')}

## Where we work
${LOCATIONS.map((l) => `- [${l.name}](${SITE}/locations/${l.slug}): ${l.description}`).join('\n')}

## Industries
${INDUSTRIES.map((x) => `- [${x.name}](${SITE}/industries/${x.slug}): ${x.description}`).join('\n')}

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
- [Pricing and cost calculator](${SITE}/pricing)
- [Contact / start a project](${SITE}/contact)
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('llms.txt written');
