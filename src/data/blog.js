// Every article is long-form (1,000+ words). Metadata is in blog-long.json (built by scripts/blog-index.mjs);
// each body is its own lazily loaded .md chunk so the blog list never downloads every article.
import LONG from './blog-long.json';

const BODIES = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default' });
const cache = {};
export const POSTS = LONG.map((p) => ({ ...p, excerpt: p.description, body: null }));
/** Article text if already loaded. */
export const bodyOf = (p) => p.body ?? cache[p.slug] ?? null;
/** Load an article's text (used before prerender/hydration and on client navigation). */
export function loadBody(slug) {
  if (cache[slug] != null) return Promise.resolve(cache[slug]);
  const load = BODIES[`./posts/${slug}.md`];
  if (!load) return Promise.resolve(null);
  return load().then((raw) => (cache[slug] = raw.replace(/\r\n/g, '\n').split('\n').slice(1).join('\n').trim()));
}
POSTS.sort((a, b) => b.date.localeCompare(a.date));
export const CATEGORIES = [...new Set(POSTS.map((p) => p.category))];
