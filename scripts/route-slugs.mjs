// Prebuild: slug lists for the route table, so App.jsx never bundles the full page data,
// and a copy of the checklists for the PHP follow-up emails.
import fs from 'fs';
const file = (f) => new URL(`../src/data/${f}`, import.meta.url);
const read = (f, empty = []) => { if (!fs.existsSync(file(f))) fs.writeFileSync(file(f), JSON.stringify(empty)); return JSON.parse(fs.readFileSync(file(f), 'utf8')); };
const pick = (x) => ({ slug: x.slug, sol: x.sol, h1: x.h1, ...(x.price ? { price: String(x.price) } : {}), ...(x.eyebrow ? { eyebrow: x.eyebrow } : {}) });
const offers = ['offers.json', 'offers2.json', 'offers3.json', 'offers4.json', 'offers5.json'].flatMap((f) => read(f));
const a11y = read('a11y.json', {});
const out = {
  buyers: read('buyers.json').map((x) => ({ ...pick(x), priceFrom: x.priceFrom, weeks: x.weeks, project: x.project })),
  compare: [...read('compare.json'), ...read('alternatives.json')].map((x) => ({ ...pick(x), short: x.short })),
  offers: offers.map(pick),
  budgets: read('budgets.json').map(pick),
  integrations: read('integrations.json').map((x) => ({ ...pick(x), name: x.name, country: x.country, lead: x.lead })),
  a11y: a11y.slug ? [pick({ ...a11y, sol: 'website-development' })] : [],
};
// one small JSON per page, so a visitor downloads only the page they open
const pages = new URL('../src/data/pages/', import.meta.url);
fs.rmSync(pages, { recursive: true, force: true });
const put = (kind, list) => { fs.mkdirSync(new URL(`${kind}/`, pages), { recursive: true }); for (const x of list) fs.writeFileSync(new URL(`${kind}/${x.slug}.json`, pages), JSON.stringify(x)); };
put('offer', offers); put('location', read('locations.json')); put('industry', read('industries.json')); put('buyer', read('buyers.json')); put('compare', [...read('compare.json'), ...read('alternatives.json')]); put('budget', read('budgets.json')); put('integration', read('integrations.json')); if (a11y.slug) put('a11y', [a11y]);
fs.writeFileSync(file('route-slugs.json'), JSON.stringify(out) + '\n');
fs.copyFileSync(file('checklists.json'), new URL('../public/api/_checklists.json', import.meta.url));
console.log('route slugs:', Object.entries(out).map(([k, v]) => `${v.length} ${k}`).join(', '));
