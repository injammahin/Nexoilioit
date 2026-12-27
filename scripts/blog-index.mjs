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
// Publishing queue: every article gets a fixed date in publish-schedule.json (kept in git).
// New articles take the next free slots, PER_DAY a day, and a build only includes articles whose date has come,
// so a large batch goes live as a steady daily stream instead of all at once (safer for Google, fresher sitemap).
const PER_DAY = Number(process.env.NX_PER_DAY || 5);
const schedFile = path.resolve('src/data/publish-schedule.json');
const sched = fs.existsSync(schedFile) ? JSON.parse(fs.readFileSync(schedFile, 'utf8')) : {};
const iso = (d) => d.toISOString().slice(0, 10);
const today = iso(new Date());
posts.sort((a, b) => hash(a.slug) - hash(b.slug));
const fresh = posts.filter((p) => !sched[p.slug]);
if (fresh.length) {
  const perDay = {};
  for (const d of Object.values(sched)) perDay[d] = (perDay[d] || 0) + 1;
  const day = new Date(Math.max(Date.now(), ...Object.values(sched).map((d) => +new Date(d))));
  if (!perDay[iso(day)] || iso(day) < today) day.setTime(+new Date(today));
  for (const p of fresh) {
    while ((perDay[iso(day)] || 0) >= PER_DAY) day.setDate(day.getDate() + 1);
    sched[p.slug] = iso(day); perDay[iso(day)] = (perDay[iso(day)] || 0) + 1;
  }
}
for (const k of Object.keys(sched)) if (!posts.some((p) => p.slug === k)) delete sched[k];
fs.writeFileSync(schedFile, JSON.stringify(Object.fromEntries(Object.entries(sched).sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))), null, 1));
posts.forEach((p) => { p.date = sched[p.slug]; });
const live = posts.filter((p) => p.date <= today);
fs.writeFileSync(out, JSON.stringify(live));
const queued = posts.length - live.length;
console.log(`blog-long.json: ${live.length} live articles, ${queued} queued${queued ? ` (last goes live ${Object.values(sched).sort().pop()})` : ''}`);
