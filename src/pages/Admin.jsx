import { useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '@/components/Icon';
import { LeadCard, STATUS_STYLE, when, ago, usd, geoName, countryOf, countryKey, sourceLabel, pretty, show, extrasOf, searchText } from '@/pages/AdminCard';

// Leads dashboard. Talks to /api/admin.php (PHP, session cookie). Not indexed.
const api = async (a, body) => {
  const r = await fetch(`/api/admin.php?a=${a}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-NX': '1' }, body: JSON.stringify(body), credentials: 'same-origin' } : { credentials: 'same-origin' });
  const j = await r.json().catch(() => ({ ok: false, error: 'Server error' }));
  if (r.status === 401 && a !== 'login') throw Object.assign(new Error('auth'), { auth: true });
  if (!j.ok) throw new Error(j.error || 'Request failed');
  return j;
};

function csv(rows) {
  const cols = ['created', 'status', 'name', 'email', 'phone', 'company', 'country', 'geo', 'service', 'package', 'budget', 'timeline', 'source', 'message', 'estimate', 'page', 'referrer', 'utm', 'extra', 'notes'];
  const esc = (v) => { const s = v && typeof v === 'object' ? JSON.stringify(v) : String(v ?? ''); const t = /^[=+\-@]/.test(s) ? `'${s}` : s; return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const text = '\uFEFF' + [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: `nexolio-leads-selected-${new Date().toISOString().slice(0, 10)}.csv` });
  a.click(); URL.revokeObjectURL(a.href);
}

function Login({ onIn }) {
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try { onIn(await api('login', f)); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  };
  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-login-card">
        <img src="/images/logo-light.png" alt="Nexolio IT" width="147" height="44" className="h-10 w-auto" />
        <h1 className="mt-8 text-2xl tracking-tight text-ink">Leads dashboard</h1>
        <p className="mt-1 text-sm text-slate">Sign in to see every enquiry from the website.</p>
        <label className="mt-7 grid gap-2"><span className="text-sm text-ink">Email</span><input name="email" type="email" required autoComplete="username" className="field-x" /></label>
        <label className="mt-4 grid gap-2"><span className="text-sm text-ink">Password</span><input name="password" type="password" required autoComplete="current-password" className="field-x" /></label>
        {err && <p role="alert" className="mt-4 text-sm text-rose-600">{err}</p>}
        <button disabled={busy} className="mt-6 h-12 w-full rounded-full bg-brand-500 text-white transition hover:bg-brand-700 disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

function Password({ onClose }) {
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget));
    if (f.next !== f.again) return setMsg(['err', 'New passwords do not match.']);
    try { await api('password', f); setMsg(['ok', 'Password changed.']); setTimeout(onClose, 900); } catch (x) { setMsg(['err', x.message]); }
  };
  return (
    <div className="adm-modal" role="dialog" aria-modal="true" aria-label="Change password" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} className="adm-modal-card">
        <p className="text-xl tracking-tight text-ink">Change password</p>
        {[['current', 'Current password'], ['next', 'New password (8+ characters)'], ['again', 'Repeat new password']].map(([n, l]) => (
          <label key={n} className="mt-4 grid gap-2"><span className="text-sm text-ink">{l}</span><input name={n} type="password" required minLength={n === 'current' ? 1 : 8} className="field-x" autoComplete={n === 'current' ? 'current-password' : 'new-password'} /></label>
        ))}
        {msg && <p className={`mt-4 text-sm ${msg[0] === 'ok' ? 'text-emerald-600' : 'text-rose-600'}`}>{msg[1]}</p>}
        <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={onClose} className="chip-x">Cancel</button><button className="h-10 rounded-full bg-brand-500 px-5 text-sm text-white">Save</button></div>
      </form>
    </div>
  );
}

function Detail({ lead, statuses, onSave, onDelete, onClose }) {
  const [notes, setNotes] = useState(lead.notes || '');
  useEffect(() => setNotes(lead.notes || ''), [lead.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const e = lead.estimate;
  const rows = [['Email', lead.email], ['Phone / WhatsApp', lead.phone], ['Company', lead.company], ['Country', countryOf(lead)], ['Service', lead.service], ['Package', lead.package], ['Budget', lead.budget], ['Timeline', lead.timeline], ['Form', sourceLabel(lead.source)], ['Page', lead.page], ['Came from', lead.referrer || 'Direct'], ['Received', when(lead.created)]].filter(([, v]) => v);
  const utm = Object.entries(lead.utm || {}).filter(([, v]) => v);
  const wa = (lead.phone || '').replace(/\D/g, '');
  return (
    <aside className="adm-drawer" aria-label="Lead details">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0"><p className="truncate text-2xl tracking-tight text-ink">{lead.name || lead.email || 'Unnamed lead'}</p><p className="mt-1 text-sm text-slate">{lead.service || 'General enquiry'} · {ago(lead.created)}</p></div>
        <button onClick={onClose} className="adm-icon" aria-label="Close"><Icon className="fa-solid fa-xmark" /></button>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {lead.email && <a href={`mailto:${lead.email}?subject=${encodeURIComponent('Your project with Nexolio IT')}`} className="adm-btn"><Icon className="fa-solid fa-envelope" /> Email</a>}
        {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" className="adm-btn"><Icon className="fa-brands fa-whatsapp" /> WhatsApp</a>}
        {lead.phone && <a href={`tel:${lead.phone}`} className="adm-btn"><Icon className="fa-solid fa-microphone" /> Call</a>}
      </div>
      <label className="mt-6 grid gap-2"><span className="text-xs uppercase tracking-[.1em] text-slate">Status</span>
        <select value={lead.status} onChange={(ev) => onSave({ id: lead.id, status: ev.target.value })} className="field-x capitalize">{statuses.map((s) => <option key={s} value={s}>{s}</option>)}</select>
      </label>
      {lead.message && <div className="mt-6"><p className="text-xs uppercase tracking-[.1em] text-slate">Message</p><p className="mt-2 whitespace-pre-wrap rounded-[5px] bg-mist p-4 text-[15px] leading-6 text-ink">{lead.message}</p></div>}
      {e && (
        <div className="mt-6 rounded-[5px] border p-4">
          <p className="text-xs uppercase tracking-[.1em] text-slate">Calculator estimate</p>
          {e.low && <p className="mt-2 text-2xl tabular-nums tracking-tight text-ink">{usd(e.low)} to {usd(e.high)}</p>}
          {e.monthly && <p className="mt-2 text-2xl tabular-nums tracking-tight text-ink">{usd(e.monthly)}/month · {usd(e.total)} total</p>}
          <dl className="mt-3 grid gap-1.5 text-sm">
            {Object.entries(e).filter(([k]) => !['low', 'high', 'total', 'monthly', 'type'].includes(k)).map(([k, v]) => [k, k === 'weeks' && Array.isArray(v) ? `${v[0]} to ${v[1]} weeks` : v]).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-24 shrink-0 capitalize text-slate">{k}</dt><dd className="min-w-0 text-ink">{Array.isArray(v) ? v.join(', ') || 'None' : typeof v === 'object' ? Object.entries(v).filter(([, n]) => n).map(([a, n]) => `${a} × ${n}`).join(', ') : String(v)}</dd></div>)}
          </dl>
        </div>
      )}
      <dl className="mt-6 grid gap-2.5 text-sm">{rows.map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-32 shrink-0 text-slate">{k}</dt><dd className="min-w-0 break-words text-ink">{v}</dd></div>)}</dl>
      {!!extrasOf(lead).length && <dl className="mt-5 grid gap-2.5 border-t pt-5 text-sm">{extrasOf(lead).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-32 shrink-0 text-slate">{pretty(k)}</dt><dd className="min-w-0 break-words text-ink">{show(v)}</dd></div>)}</dl>}
      {!!utm.length && <div className="mt-5 flex flex-wrap gap-1.5">{utm.map(([k, v]) => <span key={k} className="rounded-full bg-mist px-2.5 py-1 text-xs text-slate">{k}: {v}</span>)}</div>}
      <label className="mt-6 grid gap-2"><span className="text-xs uppercase tracking-[.1em] text-slate">Private notes</span>
        <textarea value={notes} onChange={(ev) => setNotes(ev.target.value)} rows={4} className="field-x h-auto py-3" placeholder="Call notes, next steps…" />
      </label>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button onClick={() => onDelete([lead.id])} className="text-sm text-rose-600 hover:underline">Delete lead</button>
        <button onClick={() => onSave({ id: lead.id, notes })} disabled={notes === (lead.notes || '')} className="h-10 rounded-full bg-brand-500 px-5 text-sm text-white disabled:opacity-40">Save notes</button>
      </div>
    </aside>
  );
}

const NAVS = [['overview', 'Overview', 'fa-solid fa-layer-group'], ['leads', 'Leads', 'fa-solid fa-envelope'], ['bookings', 'Bookings', 'fa-solid fa-calendar-days'], ['clicks', 'WhatsApp & clicks', 'fa-brands fa-whatsapp'], ['pages', 'Top pages', 'fa-solid fa-globe'], ['settings', 'Settings', 'fa-solid fa-lock']];
const DAY = 864e5;
const callAt = (l) => l.extra?.['Call time (UTC)'];
const EV = { whatsapp: ['WhatsApp', 'fa-brands fa-whatsapp', 'is-wa'], email: ['Email', 'fa-solid fa-envelope', 'is-mail'], phone: ['Phone', 'fa-solid fa-microphone', 'is-tel'] };
const inDays = (iso, d) => new Date(iso) > Date.now() - d * DAY;
const count = (arr, key) => Object.entries(arr.reduce((a, x) => { const k = key(x); if (k) a[k] = (a[k] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);

function Kpi({ label, value, sub, icon, hot }) {
  return <div className={`adm-kpi ${hot ? 'is-hot' : ''}`}><span className="adm-kpi-ic"><Icon className={icon} /></span><p className="text-sm text-slate">{label}</p><p className="mt-1 text-[2rem] tabular-nums tracking-[-0.03em] text-ink">{value}</p>{sub && <p className="text-xs text-slate">{sub}</p>}</div>;
}

function Trend({ leads, events, days = 30 }) {
  const cols = [...Array(days)].map((_, i) => { const d = new Date(Date.now() - (days - 1 - i) * DAY).toISOString().slice(0, 10); return { d, l: leads.filter((x) => x.created.slice(0, 10) === d).length, w: events.filter((x) => x.at.slice(0, 10) === d).length }; });
  const max = Math.max(1, ...cols.map((c) => Math.max(c.l, c.w)));
  return (
    <div className="adm-panel">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-ink">Last {days} days</p><p className="flex gap-4 text-xs text-slate"><span className="flex items-center gap-1.5"><i className="adm-dot bg-brand-500" />Leads</span><span className="flex items-center gap-1.5"><i className="adm-dot bg-emerald-500" />Contact clicks</span></p></div>
      <div className="adm-trend mt-6">{cols.map((c) => <div key={c.d} className="adm-trend-col" title={`${c.d}: ${c.l} leads, ${c.w} clicks`}><span className="bg-brand-500" style={{ height: `${(c.l / max) * 100}%` }} /><span className="bg-emerald-500" style={{ height: `${(c.w / max) * 100}%` }} /></div>)}</div>
      <div className="mt-2 flex justify-between text-[11px] text-slate"><span>{cols[0].d.slice(5)}</span><span>Today</span></div>
    </div>
  );
}

function Rank({ title, rows, empty, fmt = (k) => k }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <div className="adm-panel">
      <p className="text-ink">{title}</p>
      <div className="mt-4 grid gap-2.5">{rows.length ? rows.slice(0, 8).map(([k, n]) => <div key={k} className="adm-rank"><span className="adm-rank-bar" style={{ width: `${(n / max) * 100}%` }} /><span className="relative min-w-0 truncate text-sm text-ink">{fmt(k)}</span><span className="relative text-sm tabular-nums text-slate">{n}</span></div>) : <p className="text-sm text-slate">{empty}</p>}</div>
    </div>
  );
}

function PagesTable({ leads, events }) {
  const map = {};
  leads.forEach((l) => { const p = l.page || '(unknown)'; (map[p] ||= { l: 0, w: 0, e: 0, b: 0 }).l++; if (callAt(l)) map[p].b++; });
  events.forEach((e) => { const p = e.page || '(unknown)'; map[p] ||= { l: 0, w: 0, e: 0, b: 0 }; if (e.type === 'whatsapp') map[p].w++; else map[p].e++; });
  const rows = Object.entries(map).sort((a, b) => (b[1].l + b[1].w + b[1].e) - (a[1].l + a[1].w + a[1].e));
  return (
    <div className="adm-panel overflow-x-auto !p-0">
      <table className="adm-tbl"><thead><tr><th>Page</th><th>Leads</th><th>Bookings</th><th>WhatsApp</th><th>Email / phone</th><th>Total</th></tr></thead>
        <tbody>{rows.length ? rows.map(([p, r]) => <tr key={p}><td><a href={p} target="_blank" rel="noopener" className="hover:text-brand-500">{p}</a></td><td>{r.l}</td><td>{r.b}</td><td>{r.w}</td><td>{r.e}</td><td className="text-ink">{r.l + r.w + r.e}</td></tr>) : <tr><td colSpan={6} className="text-center text-slate">No activity yet.</td></tr>}</tbody>
      </table>
    </div>
  );
}

function Clicks({ events }) {
  const [type, setType] = useState('all');
  const list = events.filter((e) => type === 'all' || e.type === type);
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">{Object.entries(EV).map(([k, [l, ic]]) => <Kpi key={k} label={`${l} clicks · 30 days`} value={events.filter((e) => e.type === k && inDays(e.at, 30)).length} sub={`${events.filter((e) => e.type === k).length} all time`} icon={ic} />)}</div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2"><Rank title="Pages that drive WhatsApp" rows={count(events.filter((e) => e.type === 'whatsapp'), (e) => e.page)} empty="No WhatsApp clicks yet." /><Rank title="Countries" rows={count(events, (e) => e.geo)} empty="No clicks yet." fmt={geoName} /></div>
      <div className="adm-bar mt-4"><select value={type} onChange={(e) => setType(e.target.value)} className="field-x w-auto" aria-label="Type"><option value="all">All clicks</option>{Object.entries(EV).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select><span className="text-sm text-slate">{list.length} clicks</span></div>
      <div className="adm-panel overflow-x-auto !p-0">
        <table className="adm-tbl"><thead><tr><th>When</th><th>Type</th><th>Page</th><th>Button</th><th>Country</th><th>Device</th><th>Source</th></tr></thead>
          <tbody>{list.length ? list.slice(0, 500).map((e) => <tr key={e.id}><td title={when(e.at)}>{ago(e.at)}</td><td><span className={`adm-ev ${EV[e.type]?.[2]}`}><Icon className={EV[e.type]?.[1]} /> {EV[e.type]?.[0]}</span></td><td><a href={e.page} target="_blank" rel="noopener" className="hover:text-brand-500">{e.page}</a></td><td className="max-w-[180px] truncate">{e.label}</td><td>{geoName(e.geo) || '-'}</td><td>{e.mobile ? 'Mobile' : 'Desktop'}</td><td>{e.utm || (e.ref ? new URL(e.ref, location.href).hostname : 'Direct')}</td></tr>) : <tr><td colSpan={7} className="text-center text-slate">No clicks recorded yet. Every WhatsApp, email and phone click on the site appears here.</td></tr>}</tbody>
        </table>
      </div>
    </>
  );
}

function Bookings({ leads, onOpen }) {
  const all = leads.filter(callAt).sort((a, b) => callAt(a).localeCompare(callAt(b)));
  const up = all.filter((l) => new Date(callAt(l)) > Date.now() - 3600e3), past = all.filter((l) => new Date(callAt(l)) <= Date.now() - 3600e3).reverse();
  const Row = ({ l }) => {
    const t = new Date(callAt(l));
    return (
      <button onClick={() => onOpen(l.id)} className="adm-book">
        <span className="adm-book-date"><span className="text-xs uppercase">{t.toLocaleDateString('en-GB', { month: 'short' })}</span><span className="text-2xl leading-none text-ink">{t.getDate()}</span><span className="text-xs">{t.toLocaleDateString('en-GB', { weekday: 'short' })}</span></span>
        <span className="min-w-0 flex-1 text-left"><span className="block truncate text-ink">{l.name || l.email}</span><span className="block truncate text-sm text-slate">{l.extra['Call time (Dhaka)']} · their time {l.extra['Call booked']}</span><span className="block truncate text-xs text-slate">{l.email}{l.phone ? ` · ${l.phone}` : ''}</span></span>
        <span className={`hidden rounded-full px-2.5 py-1 text-xs capitalize sm:inline ${STATUS_STYLE[l.status] || ''}`}>{l.status}</span>
      </button>
    );
  };
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3"><Kpi label="Upcoming calls" value={up.length} icon="fa-solid fa-calendar-days" hot={up.length > 0} /><Kpi label="Next 7 days" value={up.filter((l) => new Date(callAt(l)) < Date.now() + 7 * DAY).length} icon="fa-solid fa-clock" /><Kpi label="All bookings" value={all.length} icon="fa-solid fa-layer-group" /></div>
      <p className="mt-8 text-ink">Upcoming</p>
      <div className="mt-3 grid gap-2.5">{up.length ? up.map((l) => <Row key={l.id} l={l} />) : <p className="adm-empty">No upcoming calls. Bookings from the contact page calendar appear here.</p>}</div>
      {past.length > 0 && <><p className="mt-8 text-ink">Past</p><div className="mt-3 grid gap-2.5 opacity-75">{past.slice(0, 50).map((l) => <Row key={l.id} l={l} />)}</div></>}
    </>
  );
}

function Dashboard({ me, onOut }) {
  const [view, setView] = useState(() => (typeof location !== 'undefined' && location.hash.slice(1)) || 'overview');
  const [mini, setMini] = useState(() => { try { return localStorage.getItem('nx_adm_mini') === '1'; } catch { return false; } });
  const [drawer, setDrawer] = useState(false);
  const [leads, setLeads] = useState([]);
  const [events, setEvents] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [q, setQ] = useState(''); const [status, setStatus] = useState('all'); const [src, setSrc] = useState('all'); const [range, setRange] = useState('all');
  const [sel, setSel] = useState(new Set());
  const [open, setOpen] = useState(null);
  const [pw, setPw] = useState(!me.changed);
  const [toast, setToast] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [mail, setMail] = useState(null);

  const go = (v) => { setView(v); setDrawer(false); history.replaceState(null, '', `#${v}`); };
  const toggleMini = () => setMini((m) => { try { localStorage.setItem('nx_adm_mini', m ? '0' : '1'); } catch { /* ignore */ } return !m; });
  const load = useCallback(async (quiet) => {
    try {
      const j = await api('list');
      setLeads((old) => { if (quiet && j.leads.length > old.length) setToast(`${j.leads.length - old.length} new lead${j.leads.length - old.length > 1 ? 's' : ''}`); return j.leads; });
      setEvents(j.events || []); setStatuses(j.statuses); setMail(j.mail || null); setLoaded(true);
    } catch (e) { if (e.auth) onOut(); }
  }, [onOut]);
  useEffect(() => { load(); const t = setInterval(() => load(true), 30000); return () => clearInterval(t); }, [load]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 4000); return () => clearTimeout(t); }, [toast]);

  const sources = useMemo(() => [...new Set(leads.map((l) => l.source).filter(Boolean))], [leads]);
  const list = useMemo(() => {
    const since = { all: 0, today: Date.now() - DAY, week: Date.now() - 7 * DAY, month: Date.now() - 30 * DAY }[range];
    const s = q.toLowerCase();
    return leads.filter((l) => (status === 'all' || l.status === status) && (src === 'all' || l.source === src) && new Date(l.created) >= since && (!s || searchText(l).includes(s)));
  }, [leads, q, status, src, range]);

  const save = async (patch) => { const j = await api('update', patch); setLeads((ls) => ls.map((l) => (l.id === j.lead.id ? j.lead : l))); setToast('Saved'); };
  const del = async (ids) => {
    if (!confirm(`Delete ${ids.length} lead${ids.length > 1 ? 's' : ''}? This cannot be undone.`)) return;
    await api('delete', { ids }); setLeads((ls) => ls.filter((l) => !ids.includes(l.id))); setSel(new Set()); if (open && ids.includes(open)) setOpen(null); setToast('Deleted');
  };
  const allOn = list.length > 0 && list.every((l) => sel.has(l.id));
  const toggleAll = () => setSel(allOn ? new Set() : new Set(list.map((l) => l.id)));
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const current = leads.find((l) => l.id === open);

  const l30 = leads.filter((l) => inDays(l.created, 30)), l7 = leads.filter((l) => inDays(l.created, 7));
  const wa30 = events.filter((e) => e.type === 'whatsapp' && inDays(e.at, 30));
  const fresh = leads.filter((l) => l.status === 'new').length;
  const upcoming = leads.filter((l) => callAt(l) && new Date(callAt(l)) > Date.now()).length;
  const badge = { leads: fresh, bookings: upcoming };
  const title = NAVS.find((n) => n[0] === view)?.[1] || 'Overview';

  return (
    <div className={`adm-shell ${mini ? 'is-mini' : ''} ${drawer ? 'is-drawer' : ''}`}>
      <aside className="adm-side" aria-label="Admin navigation">
        <div className="adm-side-head">
          <img src="/apple-touch-icon.png" alt="" width="32" height="32" className="size-8 rounded-[6px]" />
          <span className="adm-side-text"><span className="block text-sm text-white">Nexolio IT</span><span className="block text-xs text-white/50">Lead console</span></span>
        </div>
        <nav className="adm-nav">
          {NAVS.map(([k, l, ic]) => (
            <button key={k} onClick={() => go(k)} className={`adm-nav-i ${view === k ? 'is-on' : ''}`} title={mini ? l : undefined} aria-current={view === k ? 'page' : undefined}>
              <Icon className={ic} /><span className="adm-side-text flex-1 text-left">{l}</span>{badge[k] > 0 && <span className="adm-badge">{badge[k]}</span>}
            </button>
          ))}
        </nav>
        <div className="adm-side-foot">
          <a href="/" target="_blank" rel="noopener" className="adm-nav-i" title={mini ? 'Open website' : undefined}><Icon className="fa-solid fa-arrow-up-right-from-square" /><span className="adm-side-text">Open website</span></a>
          <button onClick={async () => { await api('logout', {}).catch(() => {}); onOut(); }} className="adm-nav-i" title={mini ? 'Log out' : undefined}><Icon className="fa-solid fa-xmark" /><span className="adm-side-text">Log out</span></button>
          <button onClick={toggleMini} className="adm-collapse" aria-label={mini ? 'Expand sidebar' : 'Collapse sidebar'}><Icon className={`fa-solid ${mini ? 'fa-chevron-right' : 'fa-chevron-left'}`} /><span className="adm-side-text">Collapse</span></button>
        </div>
      </aside>
      {drawer && <div className="adm-scrim lg:hidden" onClick={() => setDrawer(false)} />}

      <div className="adm-body">
        <header className="adm-topbar">
          <button onClick={() => setDrawer(true)} className="adm-icon lg:hidden" aria-label="Open menu"><Icon className="fa-solid fa-bars" /></button>
          <div className="min-w-0 flex-1"><h1 className="truncate text-xl tracking-tight text-ink">{title}</h1><p className="hidden items-center gap-2 text-xs text-slate sm:flex"><span className="live-dot" /> Live · refreshes every 30 seconds</p></div>
          {mail && <span title={`${mail.info} · ${when(mail.at)}`} className={`hidden rounded-full px-2.5 py-1 text-xs md:inline ${mail.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{mail.ok ? 'Email alerts on' : 'Email alerts failing'}</span>}
          <a href="/api/admin.php?a=export" className="adm-btn"><Icon className="fa-solid fa-arrow-up rotate-180" /><span className="hidden sm:inline">Export CSV</span></a>
        </header>

        <main className="adm-main">
          {mail && !mail.ok && <p className="adm-warn">Email alerts are not being delivered: {mail.info}. Leads are still saved here.</p>}
          {!me.changed && <p className="adm-warn">You are using the default password. Change it in Settings so nobody else can open your leads.</p>}

          {view === 'overview' && <>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              <Kpi label="Leads · 30 days" value={l30.length} sub={`${l7.length} in the last 7 days`} icon="fa-solid fa-envelope" />
              <Kpi label="New, not contacted" value={fresh} sub="Reply within 24 hours" icon="fa-solid fa-bolt" hot={fresh > 0} />
              <Kpi label="Upcoming calls" value={upcoming} sub={`${leads.filter(callAt).length} booked in total`} icon="fa-solid fa-calendar-days" />
              <Kpi label="WhatsApp clicks · 30 days" value={wa30.length} sub={`${events.filter((e) => inDays(e.at, 30)).length} contact clicks in all`} icon="fa-brands fa-whatsapp" />
            </div>
            <div className="mt-4"><Trend leads={leads} events={events} /></div>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              <Rank title="Pages bringing leads" rows={count(leads, (l) => l.page)} empty="No leads yet." />
              <Rank title="Forms" rows={count(leads, (l) => sourceLabel(l.source))} empty="No leads yet." />
              <Rank title="Countries" rows={count(leads, countryKey)} empty="No leads yet." />
            </div>
            <div className="mt-4 adm-panel">
              <div className="flex items-center justify-between"><p className="text-ink">Latest leads</p><button onClick={() => go('leads')} className="text-sm text-brand-500 hover:underline">See all</button></div>
              <div className="mt-4 grid gap-3">{leads.slice(0, 4).map((l) => <LeadCard key={l.id} l={l} selected={false} open={false} onToggle={() => {}} onOpen={() => setOpen(l.id)} />)}{loaded && !leads.length && <p className="text-sm text-slate">No leads yet. They appear here the moment someone submits a form.</p>}</div>
            </div>
          </>}

          {view === 'leads' && <>
            <div className="adm-bar">
              <label className="relative min-w-[220px] flex-1"><Icon className="fa-solid fa-globe pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone, message…" className="field-x pl-10" aria-label="Search leads" /></label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="field-x w-auto capitalize" aria-label="Status"><option value="all">All statuses</option>{statuses.map((s) => <option key={s} value={s}>{s}</option>)}</select>
              <select value={src} onChange={(e) => setSrc(e.target.value)} className="field-x w-auto capitalize" aria-label="Form"><option value="all">All forms</option>{sources.map((s) => <option key={s} value={s}>{sourceLabel(s)}</option>)}</select>
              <select value={range} onChange={(e) => setRange(e.target.value)} className="field-x w-auto" aria-label="Date"><option value="all">All time</option><option value="today">Last 24 hours</option><option value="week">Last 7 days</option><option value="month">Last 30 days</option></select>
            </div>
            {sel.size > 0 && (
              <div className="adm-sel">
                <span className="text-sm">{sel.size} selected</span>
                <button onClick={() => csv(leads.filter((l) => sel.has(l.id)))} className="adm-btn !border-white/20 !bg-white/10 !text-white">Download selected</button>
                <button onClick={() => del([...sel])} className="adm-btn !border-rose-400/40 !bg-rose-500/20 !text-white">Delete selected</button>
                <button onClick={() => setSel(new Set())} className="ml-auto text-sm text-white/60 hover:text-white">Clear</button>
              </div>
            )}
            <div className="adm-list-head">
              <label className="flex items-center gap-3 text-sm text-slate"><input type="checkbox" checked={allOn} onChange={toggleAll} aria-label="Select all" /> Select all</label>
              <span className="text-xs text-slate">Click a lead for status, notes and the full estimate</span>
            </div>
            <div className="grid gap-3">
              {!loaded && <p className="adm-empty">Loading leads…</p>}
              {loaded && !list.length && <p className="adm-empty">{leads.length ? 'No leads match these filters.' : 'No leads yet. They will appear here the moment someone submits a form.'}</p>}
              {list.map((l) => <LeadCard key={l.id} l={l} selected={sel.has(l.id)} open={open === l.id} onToggle={() => toggle(l.id)} onOpen={() => setOpen(l.id)} />)}
            </div>
            <p className="mt-4 text-xs text-slate">Showing {list.length} of {leads.length} leads</p>
          </>}

          {view === 'bookings' && <Bookings leads={leads} onOpen={setOpen} />}
          {view === 'clicks' && <Clicks events={events} />}
          {view === 'pages' && <><p className="mb-4 text-sm text-slate">Every page that produced a lead, a call booking or a WhatsApp, email or phone click.</p><PagesTable leads={leads} events={events} /></>}
          {view === 'settings' && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="adm-panel"><p className="text-ink">Account</p><p className="mt-2 text-sm text-slate">Signed in as {me.email}</p><button onClick={() => setPw(true)} className="adm-btn mt-5">Change password</button></div>
              <div className="adm-panel"><p className="text-ink">Email alerts</p><p className="mt-2 text-sm text-slate">{mail ? `${mail.ok ? 'Working' : 'Failing'}: ${mail.info} (${when(mail.at)})` : 'No email sent yet. The status appears after the first lead.'}</p></div>
              <div className="adm-panel"><p className="text-ink">Export</p><p className="mt-2 text-sm text-slate">Download every lead with all fields as a spreadsheet.</p><a href="/api/admin.php?a=export" className="adm-btn mt-5">Download CSV</a></div>
              <div className="adm-panel"><p className="text-ink">Click history</p><p className="mt-2 text-sm text-slate">{events.length} WhatsApp, email and phone clicks stored (the newest 20,000 are kept).</p><button onClick={async () => { if (!confirm('Delete all click history?')) return; await api('clear-events', {}); setEvents([]); setToast('Click history cleared'); }} className="adm-btn mt-5 !text-rose-600">Clear click history</button></div>
            </div>
          )}
        </main>
      </div>

      {current && <><div className="adm-scrim" onClick={() => setOpen(null)} /><Detail lead={current} statuses={statuses} onSave={save} onDelete={del} onClose={() => setOpen(null)} /></>}
      {pw && <Password onClose={() => setPw(false)} />}
      {toast && <div className="adm-toast" role="status">{toast}</div>}
    </div>
  );
}

export default function Admin() {
  const [me, setMe] = useState(undefined);
  useEffect(() => { api('me').then(setMe).catch(() => setMe(null)); }, []);
  const out = useCallback(() => setMe(null), []);
  return (
    <>
      <title>Leads dashboard | Nexolio IT</title>
      <meta name="robots" content="noindex, nofollow" />
      {me === undefined ? <div className="adm-login"><span className="spin spin-dark" /></div> : me ? <Dashboard me={me} onOut={out} /> : <Login onIn={setMe} />}
    </>
  );
}
