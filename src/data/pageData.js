import { useEffect, useState } from 'react';
import SLUGS from '@/data/route-slugs.json';

// Per-page JSON (written by scripts/route-slugs.mjs): each page downloads only its own data.
const FILES = import.meta.glob('./pages/*/*.json', { import: 'default' });
const cache = {};
const ROOT = Object.fromEntries([...SLUGS.offers.map((x) => [x.slug, 'offer']), ...SLUGS.budgets.map((x) => [x.slug, 'budget']), ...SLUGS.a11y.map((x) => [x.slug, 'a11y'])]);

/** Which data file a path needs, or null. */
export function dataFor(path) {
  const p = path.replace(/\/$/, '');
  const m = p.match(/^\/integrations\/([^/]+)$/);
  if (m) return ['integration', m[1]];
  const n = p.match(/^\/(for|compare|locations|industries)\/([^/]+)$/);
  if (n) return [{ for: 'buyer', compare: 'compare', locations: 'location', industries: 'industry' }[n[1]], n[2]];
  const s = p.slice(1);
  return ROOT[s] ? [ROOT[s], s] : null;
}
export function loadPage(kind, slug) {
  const k = `${kind}/${slug}`;
  if (k in cache) return Promise.resolve(cache[k]);
  const f = FILES[`./pages/${k}.json`];
  return f ? f().then((d) => (cache[k] = d)) : Promise.resolve((cache[k] = null));
}
/** Page data, loaded before render on first visit (prerender + hydration) and on demand after client navigation. */
export function usePageData(kind, slug) {
  const k = `${kind}/${slug}`;
  const [, tick] = useState(0);
  const ready = k in cache;
  useEffect(() => { if (!ready) loadPage(kind, slug).then(() => tick((n) => n + 1)); }, [k, ready]); // eslint-disable-line react-hooks/exhaustive-deps
  return { data: cache[k] ?? null, ready };
}
