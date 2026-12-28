import { useMemo, useState } from 'react';
import Icon from '@/components/Icon';
import { Honeypot, Submit, FormError, useLead } from '@/components/LeadForm';
import { SERVICES, MODULES, estimate } from '@/data/pricing';
import { Local, ReviewAside, seedOf } from '@/components/Sales';
import { lower } from '@/lib/wa';

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');

/**
 * The price calculator in a compact form for service pages and cost articles: the estimate shows first,
 * then "Email me this quote" sends the visitor a copy (and us the lead with the full breakdown).
 */
export default function QuickQuote({ sol, service, source = 'quote', title }) {
  const options = service ? SERVICES.filter((s) => s.id === service) : SERVICES.filter((s) => s.sol === sol);
  const [sid, setSid] = useState((options[0] || SERVICES[1]).id);
  const s = SERVICES.find((x) => x.id === sid);
  const [units, setUnits] = useState(s.included);
  const [mods, setMods] = useState(() => s.modules.slice(0, 2));
  const pickService = (id) => { const n = SERVICES.find((x) => x.id === id); setSid(id); setUnits(n.included); setMods(n.modules.slice(0, 2)); };
  const e = useMemo(() => estimate({ service: sid, units, modules: mods }), [sid, units, mods]);
  const [state, submit] = useLead(`${source}`, () => ({
    service: s.name,
    estimate: { service: s.name, low: e.low, high: e.high, total: e.total, weeks: e.weeks, size: `${units} ${s.unit}`, modules: mods.map((m) => MODULES[m].name), lines: e.lines },
  }));
  const toggle = (m) => setMods((x) => (x.includes(m) ? x.filter((y) => y !== m) : [...x, m]));

  return (
    <div className="qq" id="estimate">
      <div className="qq-head">
        <div>
          <p className="text-xs uppercase tracking-[.12em] text-brand-600">Instant estimate</p>
          <p className="mt-1 text-xl tracking-tight text-ink">{title || `What would your ${lower(s.name)} cost?`}</p>
        </div>
        {options.length > 1 && <div className="flex flex-wrap gap-2">{options.map((o) => <button key={o.id} type="button" onClick={() => pickService(o.id)} className={`chip-x !py-1.5 text-xs ${o.id === sid ? '!border-brand-500 !bg-brand-50' : ''}`}>{o.name}</button>)}</div>}
      </div>

      <div className="qq-body">
        <div className="min-w-0">
          <label className="block">
            <span className="flex justify-between text-sm text-ink"><span>Size</span><span className="tabular-nums text-slate">{units} {s.unit}</span></span>
            <input type="range" min={Math.max(1, Math.round(s.included / 2))} max={s.max} value={units} onChange={(ev) => setUnits(+ev.target.value)} className="qq-range mt-3 w-full" aria-label={`Number of ${s.unit}`} />
          </label>
          <p className="mt-6 text-sm text-ink">Features</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {s.modules.map((m) => (
              <button key={m} type="button" onClick={() => toggle(m)} className={`qq-mod ${mods.includes(m) ? 'is-on' : ''}`} aria-pressed={mods.includes(m)}>
                <Icon className={`fa-solid ${mods.includes(m) ? 'fa-minus' : 'fa-plus'} text-[9px]`} /> {MODULES[m].name} <span className="text-slate">{usd(MODULES[m].price)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="qq-result">
          <p className="text-sm text-white/60">Your estimate</p>
          <p className="mt-1 text-[2.1rem] tabular-nums leading-tight tracking-[-0.02em] text-white">{usd(e.low)} to {usd(e.high)}</p>
          <Local usd={e.low} to={e.high} className="block text-sm text-white/70" />
          <p className="mt-1 text-sm text-white/60">{e.weeks[0]} to {e.weeks[1]} weeks · fixed price after a free call</p>
          <table className="qq-lines mt-5"><tbody>{e.lines.map(([l, v]) => <tr key={l}><td>{l}</td><td>{usd(v)}</td></tr>)}</tbody></table>
          {state.status === 'done' ? (
            <p className="mt-5 rounded-[6px] bg-white/10 p-4 text-sm text-white">Sent. Check your inbox for this quote. A senior engineer will follow up with an exact fixed price within 24 hours.</p>
          ) : (
            <form onSubmit={submit} className="mt-5 grid gap-2.5">
              <Honeypot />
              <p className="text-sm text-white">Email me this quote</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className="field-x field-dark" />
                <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className="field-x field-dark" />
              </div>
              <Submit state={state} className="w-full">Email me this quote</Submit>
              <p className="text-xs text-white/50">Free. You get the breakdown by email, then an exact fixed price within 24 hours.</p>
              <FormError state={state} dark />
            </form>
          )}
        </div>
      </div>
      <ReviewAside seed={seedOf(sol)} className="qq-review" />
    </div>
  );
}

/** Static price table by feature (prerendered, so search engines and AI answers can read the prices). */
export function FeaturePrices({ sol, service, className = '' }) {
  const s = SERVICES.find((x) => x.id === service) || SERVICES.find((x) => x.sol === sol);
  if (!s) return null;
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="tool-table">
        <thead><tr><th>Item</th><th>What it covers</th><th>Price (USD)</th><th>Adds</th></tr></thead>
        <tbody>
          <tr><td>{s.name} base</td><td>{s.included} {s.unit}, design, build, testing and launch</td><td>{usd(s.base)}</td><td>{Math.ceil(s.weeks)} weeks</td></tr>
          <tr><td>Each extra {s.unit.replace(/s$/, '')}</td><td>Beyond the {s.included} included</td><td>{usd(s.unitPrice)}</td><td>{Math.round(s.unitWeeks * 5 * 10) / 10} days</td></tr>
          {s.modules.map((k) => <tr key={k}><td>{MODULES[k].name}</td><td>{MODULES[k].desc}</td><td>{usd(MODULES[k].price)}</td><td>{MODULES[k].weeks} wk</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}
