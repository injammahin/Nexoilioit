// Builds src/data/blog-long.json (titles, descriptions, dates; no bodies) from src/data/posts/*.md.
// Bodies stay in the .md files and load per article, so the blog list stays fast.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('src/data/posts');
const out = path.resolve('src/data/blog-long.json');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : [];

// Stable pseudo-random order so country and topic guides interleave on the blog.
const hash = (s) => [...s].reduce((h, c) => (Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0), 2166136261);
const posts = [];
for (const f of files) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n');
  const [head, ...rest] = raw.split('\n');
  const parts = head.split('|');
  if (parts.length !== 7) { console.warn('skip (bad header):', f); continue; }
  const [slug, category, sol, title, meta, description, kw] = parts.map((s) => s.trim());
  const words = rest.join(' ').split(/\s+/).filter(Boolean).length;
  if (slug !== f.replace(/\.md$/, '')) console.warn('slug/file mismatch:', f);
  posts.push({ slug, category, sol, title, meta, description, keywords: kw.split(';').map((s) => s.trim()).filter(Boolean), words, read: `${Math.max(1, Math.round(words / 230))} min read`, cover: `/images/blog/${slug}.webp`, long: true });
}
posts.sort((a, b) => hash(a.slug) - hash(b.slug));
const start = new Date('2026-12-26');
posts.forEach((p, i) => { const d = new Date(start); d.setDate(d.getDate() - i); p.date = d.toISOString().slice(0, 10); });
fs.writeFileSync(out, JSON.stringify(posts));
console.log(`blog-long.json: ${posts.length} long articles`);
