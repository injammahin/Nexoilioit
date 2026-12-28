// Sends every form on the site to /api/lead.php (stored for the /admin dashboard).

const KEY = 'nx_src';

/* ---------- Cloudflare Turnstile (bot check) ----------
   The site key comes from the server with the form token (it is on only when the server has both keys),
   so the website and the server always agree. The script loads only when someone starts a form. */
let ts = null;
let tsKey = '';
function loadTurnstile() {
  if (!tsKey || typeof window === 'undefined') return Promise.resolve(false);
  if (ts) return ts.ready;
  ts = { id: null, done: null };
  ts.ready = new Promise((resolve) => {
    window.__nxTurnstile = () => {
      const box = document.createElement('div');
      box.className = 'ts-box';
      document.body.appendChild(box);
      ts.id = window.turnstile.render(box, {
        sitekey: tsKey, execution: 'execute', appearance: 'interaction-only',
        callback: (t) => ts.done?.(t), 'error-callback': () => ts.done?.(''), 'timeout-callback': () => ts.done?.(''),
      });
      resolve(true);
    };
    const el = document.createElement('script');
    el.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__nxTurnstile';
    el.async = true; el.defer = true;
    el.onerror = () => resolve(false);
    document.head.appendChild(el);
  });
  return ts.ready;
}
/** A fresh one-time Turnstile token ('' when Turnstile is off or could not load: the server decides). */
async function turnstileToken() {
  if (!tsKey) return '';
  const ok = await Promise.race([loadTurnstile(), new Promise((r) => setTimeout(() => r(false), 8000))]);
  if (!ok || !window.turnstile) return '';
  return new Promise((resolve) => {
    const timer = setTimeout(() => { ts.done = null; resolve(''); }, 60000); // time to solve a visible challenge
    ts.done = (t) => { clearTimeout(timer); ts.done = null; resolve(t || ''); };
    window.turnstile.reset(ts.id);
    window.turnstile.execute(ts.id);
  });
}
if (typeof document !== 'undefined') {
  const warm = (e) => {
    if (!e.target.closest?.('form')) return;
    document.removeEventListener('focusin', warm);
    prepareLead()?.then((c) => { if (c?.ts) { tsKey = c.ts; loadTurnstile(); } });
  };
  document.addEventListener('focusin', warm);
}

/** Remember where the visitor came from (UTM tags, first referrer, landing page) for the whole visit. */
export function trackSource() {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'].forEach((k) => q.get(k) && (utm[k] = q.get(k)));
    sessionStorage.setItem(KEY, JSON.stringify({ utm, referrer: document.referrer, landing: location.pathname }));
  } catch { /* storage blocked */ }
}

const source = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; } };

// ---- Bot protection: one-time server token + small proof of work (invisible to people) ----
const K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
/** First 32 bits of SHA-256 of an ASCII string (all the proof of work needs). */
function sha256w0(str) {
  const n = str.length, len = ((n + 9 + 63) >> 6) << 6, m = new Uint8Array(len);
  for (let i = 0; i < n; i++) m[i] = str.charCodeAt(i);
  m[n] = 0x80; const bits = n * 8; m[len - 4] = bits >>> 24; m[len - 3] = bits >>> 16; m[len - 2] = bits >>> 8; m[len - 1] = bits;
  let [a0, b0, c0, d0, e0, f0, g0, h0] = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const w = new Uint32Array(64);
  for (let o = 0; o < len; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3];
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      w[i] = (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) + w[i - 16] + (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10)) + w[i - 7];
    }
    let a = a0, b = b0, c = c0, d = d0, e = e0, f = f0, g = g0, h = h0;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    a0 = (a0 + a) | 0; b0 = (b0 + b) | 0; c0 = (c0 + c) | 0; d0 = (d0 + d) | 0; e0 = (e0 + e) | 0; f0 = (f0 + f) | 0; g0 = (g0 + g) | 0; h0 = (h0 + h) | 0;
  }
  return a0 >>> 0;
}

let challenge = null;
/** Fetch the one-time token early (when a form is shown) so it is old enough by the time someone submits. */
export function prepareLead() {
  if (typeof window === 'undefined') return null;
  if (!challenge || Date.now() - challenge.at > 90 * 60 * 1000) {
    challenge = { at: Date.now(), p: fetch('/api/lead.php?a=token', { cache: 'no-store' }).then((r) => r.json()).catch(() => null) };
  }
  return challenge.p;
}

async function solve() {
  const c = await prepareLead();
  if (!c?.token) { challenge = null; throw new Error('Could not reach the server. Please try again or message us on WhatsApp.'); } // next try fetches a new token
  if (c.ts) tsKey = c.ts; // Turnstile is on: the server sent its site key
  const wait = 3200 - (Date.now() - challenge.at);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const limit = 2 ** (32 - c.bits);
  for (let n = 0; ; ) {
    const end = n + 4000;
    for (; n < end; n++) if (sha256w0(`${c.token}:${n}`) < limit) { challenge = null; return { token: c.token, pow: String(n) }; }
    await new Promise((r) => setTimeout(r, 0)); // keep the page responsive
  }
}

/** Mark a form's start time (and fetch its token): submissions in under 1.5s are treated as bots by the server. */
export const formStart = () => { prepareLead(); return Date.now(); };

/**
 * @param {string} from  where the lead came from: contact, pricing, package, popup, blog, cta…
 * @param {object} fields name, email, phone, company, country, service, budget, timeline, message, package, estimate, extra
 */
export async function sendLead(from, fields, started) {
  if (fields.website) return { ok: true }; // honeypot filled
  const s = source();
  const base = {
    ...fields,
    source: from,
    page: location.pathname,
    referrer: s.referrer || document.referrer,
    utm: { ...s.utm, landing: s.landing },
    t: started ? Date.now() - started : 5000,
  };
  // One automatic retry with a fresh token on a server or network hiccup.
  // Safe: the server ignores an identical lead sent twice within 10 minutes, so it is never stored twice.
  const post = async () => {
    const r = await fetch('/api/lead.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...(await solve()), cf: await turnstileToken(), ...base }) });
    return { r, j: await r.json().catch(() => ({})) };
  };
  try {
    let res;
    try { res = await post(); } catch { res = null; }
    if (!res || res.r.status >= 500) { await new Promise((ok) => setTimeout(ok, 800)); res = await post(); }
    const { r, j } = res;
    if (!r.ok || !j.ok) throw new Error(j.error || 'Could not send. Please try again or message us on WhatsApp.');
    try { localStorage.setItem('nx_lead', String(Date.now())); } catch { /* ignore */ }
    window.gtag?.('event', 'generate_lead', { form: from, page_path: location.pathname, service: fields.service || '', booked_call: !!fields.call_utc });
    if (fields.call_utc) window.gtag?.('event', 'book_call', { form: from, page_path: location.pathname });
    window.fbq?.('track', 'Lead');
    return j;
  } catch (e) {
    throw new Error(e.message === 'Failed to fetch' ? 'Network error. Please try again or message us on WhatsApp.' : e.message);
  }
}

export const hasLead = () => { try { return !!localStorage.getItem('nx_lead'); } catch { return false; } };
