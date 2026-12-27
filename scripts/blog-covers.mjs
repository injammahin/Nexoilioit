// Generates a branded 1200x630 WebP cover for every blog post: node scripts/blog-covers.mjs
import fs from 'node:fs';
import sharp from 'sharp';
import * as fa from '@fortawesome/free-solid-svg-icons';
// Long guides come from the generated index; older posts from blog.js when Node can load it.
// Every article file, including ones still queued for publishing, so each has its cover before it goes live.
const LONG = fs.readdirSync('src/data/posts').filter((f) => f.endsWith('.md')).map((f) => {
  const [slug, category, sol, title] = fs.readFileSync(`src/data/posts/${f}`, 'utf8').split(/\r?\n/, 1)[0].split('|').map((x) => x.trim());
  return { slug, category, sol, title, cover: `/images/blog/${slug}.webp` };
}).filter((p) => p.title);
let OLD = [];
try { ({ POSTS: OLD } = await import('../src/data/blog.js')); } catch { /* blog.js uses Vite-only imports; its covers already exist */ }
const POSTS = [...LONG, ...OLD.filter((p) => !p.long)];

const W = 1200, H = 630;
const THEME = {
  'Custom Software': ['faLayerGroup', '#6a3df0', '#d946ef'],
  SaaS: ['faRocket', '#4f46e5', '#22d3ee'],
  'Web Development': ['faGlobe', '#6a3df0', '#38bdf8'],
  'Web Apps': ['faBolt', '#7c3aed', '#f472b6'],
  ERP: ['faIndustry', '#4338ca', '#34d399'],
  EdTech: ['faGraduationCap', '#6d28d9', '#fbbf24'],
  CMS: ['faNewspaper', '#5b21b6', '#60a5fa'],
  'Landing Pages': ['faBullseye', '#7c3aed', '#fb7185'],
  'E-commerce': ['faBagShopping', '#6a3df0', '#fb923c'],
  'AI & Automation': ['faWandMagicSparkles', '#7c3aed', '#e879f9'],
  'SEO & Growth': ['faChartLine', '#4f46e5', '#4ade80'],
  'AI Strategy': ['faChessKnight', '#6a3df0', '#f0abfc'],
  'AI Development': ['faMicrochip', '#4f46e5', '#22d3ee'],
  'AI Tools': ['faRobot', '#7c3aed', '#38bdf8'],
  'AI Websites': ['faComments', '#6a3df0', '#34d399'],
  'Vibe Coding': ['faCode', '#7c3aed', '#fb923c'],
  'AI for Business': ['faBrain', '#5b21b6', '#f472b6'],
  'AI Search & SEO': ['faMagnifyingGlass', '#4338ca', '#a3e635'],
  'Country Guides': ['faEarthAmericas', '#4f46e5', '#38bdf8'],
  'Cost & Pricing': ['faCalculator', '#6a3df0', '#4ade80'],
  'Hiring & Outsourcing': ['faUsers', '#5b21b6', '#fbbf24'],
  'Industry Guides': ['faBuilding', '#4338ca', '#fb7185'],
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const lines = []; let cur = '';
  for (const w of text.split(' ')) { if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  lines.push(cur.trim()); return lines;
};
// deterministic pseudo-random per slug so covers stay stable between runs
const rng = (seed) => () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

function ribbons(a, b, r) {
  let out = '';
  for (let k = 0; k < 2; k++) {
    const x0 = 640 + r() * 300, sway = 120 + r() * 160, tw = r() * 6;
    for (let s = 0; s < 46; s++) {
      const o = s / 45 - 0.5, op = (0.08 + 0.3 * (1 - Math.abs(o) * 2)).toFixed(3);
      let d = '';
      for (let i = 0; i <= 24; i++) {
        const p = i / 24, y = -60 + p * (H + 120);
        const x = x0 + (p - 0.5) * 380 + Math.sin(p * 2.4 + tw) * sway + o * 130 * (0.25 + 0.75 * Math.cos(p * 2.8 + tw));
        d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      out += `<path d="${d}" stroke="url(#rb${k})" stroke-opacity="${op}" fill="none" stroke-width="1.2"/>`;
    }
  }
  return out;
}

fs.mkdirSync('public/images/blog', { recursive: true });
for (const p of POSTS) {
  if (fs.existsSync(`public/images/blog/${p.slug}.webp`) && !process.argv.includes('--all')) continue;
  const [iconName, a, b] = THEME[p.category] || THEME['Custom Software'];
  const ic = fa[iconName].icon; const [iw, ih, , , path] = ic;
  const r = rng([...p.slug].reduce((n, c) => n + c.charCodeAt(0), 0));
  const lines = wrap(p.title, 27).slice(0, 4);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="80%" cy="0%" r="120%"><stop offset="0" stop-color="#2e0e6e"/><stop offset=".45" stop-color="#1a0a2e"/><stop offset="1" stop-color="#0a0716"/></radialGradient>
    <linearGradient id="rb0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <linearGradient id="rb1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="#b9a4ff"/></linearGradient>
    <filter id="blur" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1600" height="1030"><feGaussianBlur stdDeviation="70"/></filter>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="${900 + r() * 200}" cy="${120 + r() * 120}" r="190" fill="${a}" opacity=".55" filter="url(#blur)"/>
  <circle cx="${780 + r() * 160}" cy="${460 + r() * 100}" r="150" fill="${b}" opacity=".35" filter="url(#blur)"/>
  ${ribbons(a, b, r)}
  <g transform="translate(890 205)">
    <rect width="220" height="220" rx="28" fill="url(#glass)" stroke="#fff" stroke-opacity=".22"/>
    <g transform="translate(60 60) scale(${100 / Math.max(iw, ih)})"><path d="${path}" fill="#fff" transform="translate(${(Math.max(iw, ih) - iw) / 2} ${(Math.max(iw, ih) - ih) / 2})"/></g>
  </g>
  <g font-family="Inter, 'Segoe UI', Arial, sans-serif">
    <rect x="72" y="72" width="${p.category.length * 13.2 + 44}" height="40" rx="20" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".2"/>
    <text x="92" y="98" font-size="17" fill="#d8ccff" letter-spacing="1.5">${esc(p.category.toUpperCase())}</text>
    ${lines.map((l, i) => `<text x="72" y="${200 + i * 66}" font-size="56" font-weight="500" fill="#fff" letter-spacing="-1.2">${esc(l)}</text>`).join('')}
    <text x="72" y="566" font-size="22" fill="#fff" fill-opacity=".9" font-weight="600" letter-spacing="1">NEXOLIO IT</text>
    <text x="215" y="566" font-size="18" fill="#fff" fill-opacity=".5">· nexolioit.com/insights</text>
  </g>
</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 80 }).toFile(`public/images/blog/${p.slug}.webp`);
}
console.log('covers:', POSTS.length);
