import { SITE } from '@/data/site';
import { waText } from '@/lib/wa';

// Lead tracking. Every WhatsApp, email and phone click is saved for the admin dashboard (with its page),
// and, when SITE.ga4 holds a Measurement ID, sent to Google Analytics 4 with the same page.
const utm = () => { try { const s = JSON.parse(sessionStorage.getItem('nx_src') || '{}'); return s.utm?.utm_source || ''; } catch { return ''; } };

let gaReady = false;
export function initGa() {
  if (!SITE.ga4 || gaReady || typeof window === 'undefined') return;
  gaReady = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  window.gtag('config', SITE.ga4, { send_page_view: false });
  const load = () => { const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`; document.head.appendChild(s); };
  // Load after the page is interactive so analytics never slows the first paint.
  if (document.readyState === 'complete') setTimeout(load, 1500); else addEventListener('load', () => setTimeout(load, 1500), { once: true });
}
export const pageView = (path) => window.gtag?.('event', 'page_view', { page_location: location.origin + path, page_path: path, page_title: document.title });
export const gaEvent = (name, params = {}) => window.gtag?.('event', name, { page_path: location.pathname, ...params });

export function trackClick(type, label) {
  const body = JSON.stringify({ type, label, page: location.pathname, ref: document.referrer.slice(0, 300), utm: utm() });
  try { navigator.sendBeacon?.('/api/track.php', new Blob([body], { type: 'application/json' })) || fetch('/api/track.php', { method: 'POST', body, keepalive: true }); } catch { /* ignore */ }
  gaEvent({ whatsapp: 'whatsapp_click', email: 'email_click', phone: 'phone_click' }[type], { link_text: label });
}

/** One listener for the whole site: any wa.me, mailto: or tel: link counts. */
export function watchContactClicks() {
  if (typeof document === 'undefined' || location.pathname.startsWith('/admin')) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'); if (!a) return;
    const h = a.getAttribute('href');
    // A bare WhatsApp link gets a message that matches the page, e.g. "Hi, I'm interested in an LMS for my school."
    if (/^https:\/\/wa\.me\/\d+\/?$/.test(h)) a.setAttribute('href', `${h.replace(/\/$/, '')}?text=${encodeURIComponent(waText(location.pathname))}`);
    const type = /wa\.me|whatsapp\.com/.test(h) ? 'whatsapp' : h.startsWith('mailto:') ? 'email' : h.startsWith('tel:') ? 'phone' : null;
    if (type) trackClick(type, (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 80));
  }, { capture: true });
}
