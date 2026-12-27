import Icon from '@/components/Icon';

// Helpers and the lead card for the /admin dashboard.
export const STATUS_STYLE = {
  new: 'bg-brand-50 text-brand-700', contacted: 'bg-sky-50 text-sky-700', qualified: 'bg-amber-50 text-amber-700', proposal: 'bg-violet-50 text-violet-700',
  won: 'bg-emerald-50 text-emerald-700', lost: 'bg-slate-100 text-slate-600', spam: 'bg-rose-50 text-rose-700',
};
export const when = (d) => new Date(d).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const ago = (d) => { const s = (Date.now() - new Date(d)) / 1000; return s < 3600 ? `${Math.max(1, s / 60 | 0)}m ago` : s < 86400 ? `${s / 3600 | 0}h ago` : `${s / 86400 | 0}d ago`; };
export const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');

let regionNames;
try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* very old browser */ }
export const geoName = (code) => (code ? regionNames?.of(code) || code : '');
/** Country the visitor chose, or the one Cloudflare detected from their connection. */
export const countryOf = (l) => l.country || (l.geo ? `${geoName(l.geo)} (by location)` : '');
export const countryKey = (l) => l.country || geoName(l.geo) || 'Unknown';

const SOURCE_LABEL = {
  cta: 'Page footer form', contact: 'Contact page', pricing: 'Cost calculator', team: 'Team calculator', package: '$1,899 package',
  popup: 'Pop-up', blog: 'Article (end)', 'blog-sidebar': 'Article (sidebar)',
};
export const sourceLabel = (s = '') => SOURCE_LABEL[s] || s.replace(/^location-/, 'Country page: ').replace(/^industry-/, 'Industry page: ').replace(/-/g, ' ');
export const pretty = (k) => k.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ').replace(/^./, (c) => c.toUpperCase());
export const show = (v) => (Array.isArray(v) ? v.join(', ') : v && typeof v === 'object'
  ? Object.entries(v).filter(([, n]) => n).map(([a, n]) => `${a}: ${n}`).join(', ') : String(v ?? ''));
export const extrasOf = (l) => Object.entries(l.extra || {}).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length));
export const estimateLine = (e) => (!e ? '' : e.low ? `${usd(e.low)} to ${usd(e.high)}` : e.monthly ? `${usd(e.monthly)}/month` : e.total ? usd(e.total) : '');
const initials = (l) => (l.name || l.email || '?').split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
export const searchText = (l) => [l.name, l.email, l.phone, l.company, l.country, geoName(l.geo), l.service, l.package, l.budget, l.timeline,
  l.message, l.notes, l.source, sourceLabel(l.source), l.page, show(l.extra)].join(' ').toLowerCase();

/** One lead with everything the visitor sent. Clicking opens the full panel (status, notes, estimate). */
export function LeadCard({ l, selected, open, onToggle, onOpen }) {
  const wa = (l.phone || '').replace(/\D/g, '');
  const facts = [['WhatsApp / phone', l.phone], ['Company', l.company], ['Country', countryOf(l)], ['Service', l.service], ['Package', l.package],
    ['Budget', l.budget], ['Timeline', l.timeline], ['Estimate', estimateLine(l.estimate)]].filter(([, v]) => v);
  const extras = extrasOf(l);
  const utm = Object.entries(l.utm || {}).filter(([k, v]) => v && k !== 'landing');
  const stop = (e) => e.stopPropagation();
  const via = l.referrer ? l.referrer.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : '';
  return (
    <article className={`adm-card ${open ? 'is-open' : ''} ${l.status === 'new' ? 'is-new' : ''}`} onClick={onOpen}>
      <div className="adm-card-head">
        <input type="checkbox" checked={selected} onChange={onToggle} onClick={stop} aria-label={`Select ${l.name || l.email}`} />
        <span className="adm-avatar" aria-hidden="true">{initials(l)}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] tracking-tight text-ink">{l.name || 'Unnamed lead'}</p>
          <p className="truncate text-sm text-slate">{[l.email, l.phone].filter(Boolean).join(' · ')}</p>
        </div>
        <div className="adm-card-meta">
          <span className={`rounded-full px-2.5 py-1 text-xs capitalize ${STATUS_STYLE[l.status] || ''}`}>{l.status}</span>
          <span className="adm-src">{sourceLabel(l.source)}</span>
          <span className="text-xs text-slate [font-variant-numeric:tabular-nums]" title={when(l.created)}>{ago(l.created)}</span>
        </div>
      </div>
      {!!facts.length && <dl className="adm-facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {l.message && <p className="adm-msg">{l.message}</p>}
      {!!extras.length && <dl className="adm-facts adm-facts-sm">{extras.map(([k, v]) => <div key={k}><dt>{pretty(k)}</dt><dd>{show(v)}</dd></div>)}</dl>}
      <div className="adm-card-foot">
        <p className="min-w-0 truncate text-xs text-slate">
          {l.page && <>From <span className="text-ink">{l.page}</span></>}
          {via && <> · via {via}</>}
          {utm.map(([k, v]) => <span key={k} className="adm-utm">{k.replace('utm_', '')}: {v}</span>)}
        </p>
        <div className="flex shrink-0 gap-1.5" onClick={stop}>
          {l.email && <a href={`mailto:${l.email}?subject=${encodeURIComponent('Your project with Nexolio IT')}`} className="adm-btn adm-btn-sm"><Icon className="fa-solid fa-envelope" /> Email</a>}
          {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" className="adm-btn adm-btn-sm adm-btn-wa"><Icon className="fa-brands fa-whatsapp" /> WhatsApp</a>}
          {l.phone && <a href={`tel:${l.phone}`} className="adm-btn adm-btn-sm"><Icon className="fa-solid fa-microphone" /> Call</a>}
        </div>
      </div>
    </article>
  );
}
