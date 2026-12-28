// Every public route, for prerender and the sitemap only (kept out of the browser bundle).
import { SOLUTIONS } from '@/data/solutions';
import { PLACES, SECTORS } from '@/data/places';
import { WORK } from '@/data/site';
import { GIFT_DEMOS } from '@/data/gifts';
import { TOOLS, HUBS } from '@/data/growth';
import { LIST_META } from '@/data/lists';
import SLUGS from '@/data/route-slugs.json';
import { GROW } from '@/App';

const ROOT = [...SLUGS.offers, ...SLUGS.budgets, ...SLUGS.a11y].map((x) => [x.slug]);

export const ROUTES = ['/', '/products', '/work', ...WORK.map((w) => `/work/${w.slug}`), '/industries', '/company', '/insights', '/contact', '/privacy', '/terms', '/solutions', '/pricing', '/packages/website-seo-growth-package', '/admin', ...SOLUTIONS.map((s) => `/solutions/${s.slug}`), '/virtual-gifts', ...GIFT_DEMOS.map((g) => `/virtual-gifts/${g.slug}`), '/locations', ...PLACES.map((l) => `/locations/${l.slug}`), ...SECTORS.map((x) => `/industries/${x.slug}`),
  '/tools', ...TOOLS.map((t) => `/tools/${t.slug}`), '/for', ...SLUGS.buyers.map((x) => `/for/${x.slug}`), '/compare', ...SLUGS.compare.map((x) => `/compare/${x.slug}`),
  '/free', ...LIST_META.map((c) => `/free/${c.slug}`), '/guides', ...HUBS.map((h) => `/guides/${h.slug}`), '/thank-you', '/sample-proposal', '/authors/mahin-nur', ...GROW,
  ...ROOT.map(([s]) => '/' + s), '/integrations', ...SLUGS.integrations.map((x) => '/integrations/' + x.slug)];

