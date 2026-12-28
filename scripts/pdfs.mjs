// One-page PDF per service (public/pdf/<slug>.pdf), printed from /one-pager?s=<slug> by headless Chrome.
// Run locally after a build, then commit the PDFs (the server has no Chrome):
//   php -S 127.0.0.1:8099 -t dist
//   chrome --headless=new --remote-debugging-port=9333
//   node scripts/pdfs.mjs [http://127.0.0.1:8099] [9333]
import fs from 'node:fs';
import { SOLUTIONS } from '../src/data/solutions.js';

const BASE = process.argv[2] || 'http://127.0.0.1:8099';
const PORT = process.argv[3] || '9333';
const out = new URL('../public/pdf/', import.meta.url);
fs.mkdirSync(out, { recursive: true });

const tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
let id = 0; const pending = {};
const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending[m.id]) pending[m.id](m.result); };
await new Promise((r) => (ws.onopen = r));
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 1400, deviceScaleFactor: 1, mobile: false });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const s of SOLUTIONS) {
  await send('Page.navigate', { url: `${BASE}/one-pager?s=${s.slug}` });
  await sleep(2500);
  const { data } = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync(new URL(`${s.slug}.pdf`, out), Buffer.from(data, 'base64'));
  console.log('pdf', s.slug);
}
ws.close();
