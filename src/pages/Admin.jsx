import { useCallback, useEffect, useMemo, useState } from 'react';
import Icon from '@/components/Icon';

// Leads dashboard. Talks to /api/admin.php (PHP, session cookie). Not indexed.
const api = async (a, body) => {
  const r = await fetch(`/api/admin.php?a=${a}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-NX': '1' }, body: JSON.stringify(body), credentials: 'same-origin' } : { credentials: 'same-origin' });
  const j = await r.json().catch(() => ({ ok: false, error: 'Server error' }));
  if (r.status === 401 && a !== 'login') throw Object.assign(new Error('auth'), { auth: true });
  if (!j.ok) throw new Error(j.error || 'Request failed');
  return j;
};

const STATUS_STYLE = {
  new: 'bg-brand-50 text-brand-700', contacted: 'bg-sky-50 text-sky-700', qualified: 'bg-amber-50 text-amber-700', proposal: 'bg-violet-50 text-violet-700',
  won: 'bg-emerald-50 text-emerald-700', lost: 'bg-slate-100 text-slate-600', spam: 'bg-rose-50 text-rose-700',
};
const when = (d) => new Date(d).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const ago = (d) => { const s = (Date.now() - new Date(d)) / 1000; return s < 3600 ? `${Math.max(1, s / 60 | 0)}m ago` : s < 86400 ? `${s / 3600 | 0}h ago` : `${s / 86400 | 0}d ago`; };
const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');

function csv(rows) {
  const cols = ['created', 'status', 'name', 'email', 'phone', 'company', 'country', 'service', 'package', 'budget', 'timeline', 'source', 'message', 'estimate', 'page', 'referrer', 'utm', 'notes'];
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
  const rows = [['Email', lead.email], ['Phone / WhatsApp', lead.phone], ['Company', lead.company], ['Country', lead.country], ['Service', lead.service], ['Package', lead.package], ['Budget', lead.budget], ['Timeline', lead.timeline], ['Form', lead.source], ['Page', lead.page], ['Came from', lead.referrer || 'Direct'], ['Received', when(lead.created)]].filter(([, v]) => v);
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

function Dashboard({ me, onOut }) {
  const [leads, setLeads] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [q, setQ] = useState(''); const [status, setStatus] = useState('all'); const [src, setSrc] = useState('all'); const [range, setRange] = useState('all');
  const [sel, setSel] = useState(new Set());
  const [open, setOpen] = useState(null);
  const [pw, setPw] = useState(!me.changed);
  const [toast, setToast] = useState('');
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async (quiet) => {
    try {
      const j = await api('list');
      setLeads((old) => { if (quiet && j.leads.length > old.length) setToast(`${j.leads.length - old.length} new lead${j.leads.length - old.length > 1 ? 's' : ''}`); return j.leads; });
      setStatuses(j.statuses); setLoaded(true);
    } catch (e) { if (e.auth) onOut(); }
  }, [onOut]);
  useEffect(() => { load(); const t = setInterval(() => load(true), 30000); return () => clearInterval(t); }, [load]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 4000); return () => clearTimeout(t); }, [toast]);

  const sources = useMemo(() => [...new Set(leads.map((l) => l.source).filter(Boolean))], [leads]);
  const list = useMemo(() => {
    const since = { all: 0, today: Date.now() - 864e5, week: Date.now() - 7 * 864e5, month: Date.now() - 30 * 864e5 }[range];
    const s = q.toLowerCase();
    return leads.filter((l) => (status === 'all' || l.status === status) && (src === 'all' || l.source === src) && new Date(l.created) >= since &&
      (!s || [l.name, l.email, l.phone, l.company, l.country, l.service, l.message, l.notes].join(' ').toLowerCase().includes(s)));
  }, [leads, q, status, src, range]);

  const week = leads.filter((l) => new Date(l.created) > Date.now() - 7 * 864e5).length;
  const stats = [['Total leads', leads.length], ['New, not contacted', leads.filter((l) => l.status === 'new').length], ['Last 7 days', week], ['Won', leads.filter((l) => l.status === 'won').length]];
  const top = Object.entries(leads.reduce((a, l) => ((a[l.country || 'Unknown'] = (a[l.country || 'Unknown'] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const save = async (patch) => { const j = await api('update', patch); setLeads((ls) => ls.map((l) => (l.id === j.lead.id ? j.lead : l))); setToast('Saved'); };
  const del = async (ids) => {
    if (!confirm(`Delete ${ids.length} lead${ids.length > 1 ? 's' : ''}? This cannot be undone.`)) return;
    await api('delete', { ids }); setLeads((ls) => ls.filter((l) => !ids.includes(l.id))); setSel(new Set()); if (open && ids.includes(open)) setOpen(null); setToast('Deleted');
  };
  const allOn = list.length > 0 && list.every((l) => sel.has(l.id));
  const toggleAll = () => setSel(allOn ? new Set() : new Set(list.map((l) => l.id)));
  const toggle = (id) => setSel((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const current = leads.find((l) => l.id === open);

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="flex items-center gap-4"><img src="/images/logo-light.png" alt="Nexolio IT" width="147" height="44" className="h-9 w-auto" /><span className="hidden h-6 w-px bg-[var(--border)] sm:block" /><span className="hidden text-sm text-slate sm:block">Leads</span></div>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 text-xs text-slate md:flex"><span className="live-dot" /> Live · refreshes every 30s</span>
          <a href="/api/admin.php?a=export" className="adm-btn"><Icon className="fa-solid fa-arrow-up rotate-180" /> Download all (CSV)</a>
          <button onClick={() => setPw(true)} className="adm-btn">Password</button>
          <button onClick={async () => { await api('logout', {}).catch(() => {}); onOut(); }} className="adm-btn">Log out</button>
        </div>
      </header>

      <main className="adm-main">
        {!me.changed && <p className="adm-warn">You are using the default password. Change it now so nobody else can open your leads.</p>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(4,1fr)_1.3fr]">
          {stats.map(([l, n], i) => <div key={l} className={`adm-stat ${i === 1 && n ? 'is-hot' : ''}`}><p className="text-sm text-slate">{l}</p><p className="mt-2 text-4xl tabular-nums tracking-[-0.03em] text-ink">{n}</p></div>)}
          <div className="adm-stat"><p className="text-sm text-slate">Top countries</p><div className="mt-2 grid gap-1">{top.length ? top.map(([c, n]) => <p key={c} className="flex justify-between text-sm"><span className="truncate text-ink">{c}</span><span className="tabular-nums text-slate">{n}</span></p>) : <p className="text-sm text-slate">No leads yet</p>}</div></div>
        </div>

        <div className="adm-bar">
          <label className="relative min-w-[220px] flex-1"><Icon className="fa-solid fa-globe pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone, message…" className="field-x pl-10" aria-label="Search leads" /></label>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="field-x w-auto capitalize" aria-label="Status"><option value="all">All statuses</option>{statuses.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          <select value={src} onChange={(e) => setSrc(e.target.value)} className="field-x w-auto capitalize" aria-label="Form"><option value="all">All forms</option>{sources.map((s) => <option key={s} value={s}>{s}</option>)}</select>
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

        <div className="adm-table">
          <div className="adm-row adm-head">
            <input type="checkbox" checked={allOn} onChange={toggleAll} aria-label="Select all" />
            <span>Lead</span><span className="hidden md:block">Service / estimate</span><span className="hidden lg:block">Country</span><span className="hidden lg:block">Form</span><span>Status</span><span className="hidden sm:block text-right">Received</span>
          </div>
          {!loaded && <p className="p-10 text-center text-sm text-slate">Loading leads…</p>}
          {loaded && !list.length && <p className="p-14 text-center text-slate">{leads.length ? 'No leads match these filters.' : 'No leads yet. They will appear here the moment someone submits a form.'}</p>}
          {list.map((l) => (
            <div key={l.id} className={`adm-row ${open === l.id ? 'is-open' : ''} ${l.status === 'new' ? 'is-new' : ''}`} onClick={() => setOpen(l.id)}>
              <input type="checkbox" checked={sel.has(l.id)} onChange={() => toggle(l.id)} onClick={(e) => e.stopPropagation()} aria-label={`Select ${l.name || l.email}`} />
              <span className="min-w-0"><span className="block truncate text-[15px] text-ink">{l.name || '—'}</span><span className="block truncate text-xs text-slate">{l.email || l.phone}</span></span>
              <span className="hidden min-w-0 md:block"><span className="block truncate text-sm text-ink">{l.package || l.service || '—'}</span><span className="block truncate text-xs text-slate">{l.estimate?.low ? `${usd(l.estimate.low)} to ${usd(l.estimate.high)}` : l.budget || ''}</span></span>
              <span className="hidden truncate text-sm text-slate lg:block">{l.country || '—'}</span>
              <span className="hidden truncate text-sm capitalize text-slate lg:block">{l.source}</span>
              <span><span className={`rounded-full px-2.5 py-1 text-xs capitalize ${STATUS_STYLE[l.status] || ''}`}>{l.status}</span></span>
              <span className="hidden text-right text-xs text-slate sm:block" title={when(l.created)}>{ago(l.created)}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate">Showing {list.length} of {leads.length} leads · Signed in as {me.email}</p>
      </main>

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
