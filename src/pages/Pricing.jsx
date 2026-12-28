import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { PageHero, Btn, Cta } from '@/components/Ui';
import { Faq } from '@/components/Faq';
import { Honeypot, LeadDone, Submit, FormError, useLead } from '@/components/LeadForm';
import CountrySelect from '@/components/CountrySelect';
import { SITE } from '@/data/site';
import { BuyerAnswers } from '@/components/ServicePricing';
import { SERVICES, MODULES, DESIGN, SPEED, TEAM, CARE, HOURLY, WEEKS_PER_MONTH, FROM, PACKAGE, estimate } from '@/data/pricing';

export const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');

const FAQS = [
  ['How accurate is the cost calculator?', 'The calculator uses the same rates we quote with, so most projects land inside the range shown. After a free 30-minute discovery call you receive a fixed-price proposal within 24 hours, and that price does not change unless you change the scope.'],
  ['Do you charge by the hour, per project or per month?', 'All three. Defined projects are fixed price with milestone payments. Ongoing product work runs on a dedicated team billed monthly or weekly. Small tasks are billed hourly at $29.'],
  ['How do payments work?', 'Fixed-price projects are split into milestones, typically a deposit to start and the rest as each milestone is delivered and approved. Monthly teams are invoiced at the start of each month. We accept bank transfer, Wise, Payoneer and card payments.'],
  ['Which currency do you charge in?', 'Quotes are in US dollars. Clients in the UK, Europe, Canada, Australia, Nigeria and elsewhere can pay in USD or the equivalent in their own currency through Wise or a card.'],
  ['What is not included in the price?', 'Third-party costs such as domains, hosting, paid plugins, app store fees, AI usage fees and advertising spend are billed by those providers. We tell you about each one upfront in the proposal.'],
  ['Do I own the code?', 'Yes. You own 100% of the code, designs and content once the project is paid. Everything lives in accounts you control.'],
  ['Can I start small and add features later?', 'Yes, and we recommend it. Launch the version that solves the core problem, then add modules once real users confirm what they need. Every module in the calculator can be added later.'],
];

/** Smoothly tweens to a new value (respects reduced motion). */
function useTween(value, ms = 450) {
  const [v, setV] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(value); from.current = value; return; }
    const a = from.current, t0 = performance.now(); let id;
    const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; const n = a + (value - a) * e; setV(n); from.current = n; if (k < 1) id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [value, ms]);
  return v;
}
const Money = ({ n }) => <>{usd(Math.round(useTween(n) / 10) * 10)}</>;

/** Fixed bar on phones: live estimate + jump to the proposal form, shown while the calculator is on screen. */
function MobileBar({ low, high, target }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const calc = document.getElementById('calculator'), sum = target.current;
    if (!calc || !sum) return;
    let inCalc = false, inSum = false;
    const upd = () => { setOn(inCalc && !inSum); document.documentElement.classList.toggle('has-calc-bar', inCalc && !inSum); };
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.target === calc) inCalc = e.isIntersecting; else inSum = e.isIntersecting; }); upd(); }, { threshold: [0, 0.15] });
    io.observe(calc); io.observe(sum);
    return () => { io.disconnect(); document.documentElement.classList.remove('has-calc-bar'); };
  }, [target]);
  return (
    <div className={`calc-bar lg:hidden ${on ? 'is-on' : ''}`} aria-hidden={!on}>
      <span className="min-w-0"><span className="block text-[11px] uppercase tracking-[.12em] text-white/50">Your estimate</span><span className="block truncate text-lg tabular-nums text-white"><Money n={low} /> – <Money n={high} /></span></span>
      <button type="button" tabIndex={on ? 0 : -1} onClick={() => target.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="h-11 shrink-0 rounded-full bg-white px-5 text-sm text-ink">Get proposal</button>
    </div>
  );
}

function Stepper({ value, onChange, min = 0, max = 10, label }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Fewer ${label}`}>−</button>
      <span className="tabular-nums">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} aria-label={`More ${label}`}>+</button>
    </div>
  );
}

function Seg({ options, value, onChange, name }) {
  return (
    <div className="seg" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button key={o.id} type="button" role="radio" aria-checked={value === o.id} onClick={() => onChange(o.id)} className={value === o.id ? 'is-on' : ''}>
          <span className="text-[15px] text-ink">{o.name}</span>
          <span className="text-xs text-slate">{o.desc}</span>
        </button>
      ))}
    </div>
  );
}

/** Estimate summary + lead form (sticky on desktop). */
function Summary({ title, total, low, high, weeks, lines, footnote, payload, onReset, share, sumRef }) {
  const [state, submit] = useLead('pricing', () => payload);
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(share()); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return (
    <aside ref={sumRef} className="calc-summary scroll-mt-24">
      <div className="relative">
        <p className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">{title}</p>
        <p className="mt-3 whitespace-nowrap text-[clamp(1.85rem,3.2vw,2.5rem)] leading-none tracking-[-0.03em] tabular-nums text-white"><Money n={low} /><span className="mx-2 text-white/35">–</span><Money n={high} /></p>
        <p className="mt-2.5 text-sm text-white/55">Most likely <span className="tabular-nums text-white"><Money n={total} /></span>{weeks && <> · <span className="text-white">{weeks}</span></>}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">{['Fixed price', 'Milestone payments', 'You own the code'].map((t) => <span key={t} className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11px] text-white/70">{t}</span>)}</div>
        <ul className="mt-6 grid gap-2 border-t border-white/10 pt-5 text-sm">
          {lines.map(([l, v]) => <li key={l} className="flex justify-between gap-4 text-white/70"><span className="min-w-0 truncate">{l}</span><span className="shrink-0 tabular-nums text-white">{typeof v === 'number' ? usd(v) : v}</span></li>)}
        </ul>
        {footnote && <p className="mt-4 text-xs leading-5 text-white/45">{footnote}</p>}
        {(share || onReset) && (
          <div className="mt-4 flex gap-4 text-xs">
            {share && <button type="button" onClick={copy} className="text-white/60 underline-offset-4 hover:text-white hover:underline">{copied ? 'Link copied' : 'Copy link to this estimate'}</button>}
            {onReset && <button type="button" onClick={onReset} className="text-white/60 underline-offset-4 hover:text-white hover:underline">Reset</button>}
          </div>
        )}
      </div>
      <div className="relative mt-7 border-t border-white/10 pt-6">
        {state.status === 'done' ? <LeadDone dark name={state.name} note="We are preparing your fixed-price proposal. Expect it within 24 hours, plus a link to book your free discovery call." /> : (
          <form onSubmit={submit} className="relative grid gap-3">
            <p className="text-lg tracking-tight text-white">Lock in an exact, fixed price</p>
            <p className="-mt-1 text-sm text-white/55">Get a detailed proposal for this estimate within 24 hours.</p>
            <Honeypot />
            <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className="field-x field-dark" />
            <input name="email" type="email" required autoComplete="email" placeholder="Work email" aria-label="Work email" className="field-x field-dark" />
            <input name="phone" type="tel" autoComplete="tel" placeholder="WhatsApp (optional)" aria-label="WhatsApp" className="field-x field-dark" />
            <div className="cs-dark"><CountrySelect name="country" /></div>
            <textarea name="message" rows={2} placeholder="Anything we should know? (optional)" aria-label="Notes" className="field-x field-dark h-auto resize-y py-3" />
            <FormError state={state} dark />
            <Submit state={state} className="w-full">Get my fixed-price proposal</Submit>
            <p className="text-center text-xs text-white/40">Free, no obligation · Reply within 24 hours</p>
          </form>
        )}
      </div>
    </aside>
  );
}

function ProjectCalc() {
  const [service, setService] = useState('website');
  const s = SERVICES.find((x) => x.id === service);
  const [units, setUnits] = useState(s.included);
  const [mods, setMods] = useState([]);
  const [design, setDesign] = useState('custom');
  const [speed, setSpeed] = useState('standard');
  const pick = (id) => { const n = SERVICES.find((x) => x.id === id); setService(id); setUnits(n.included); setMods([]); };
  const toggle = (m) => setMods((a) => (a.includes(m) ? a.filter((x) => x !== m) : [...a, m]));
  const e = useMemo(() => estimate({ service, units, modules: mods, design, speed }), [service, units, mods, design, speed]);
  const sumRef = useRef(null);
  // Restore a shared estimate (?s=web&u=8&m=cms,seo&d=premium&t=priority) after hydration.
  useEffect(() => {
    const q = new URLSearchParams(location.search), sv = SERVICES.find((x) => x.id === q.get('s'));
    if (!sv) return;
    setService(sv.id);
    setUnits(Math.min(sv.max, Math.max(1, +q.get('u') || sv.included)));
    setMods((q.get('m') || '').split(',').filter((m) => sv.modules.includes(m)));
    if (DESIGN.some((d) => d.id === q.get('d'))) setDesign(q.get('d'));
    if (SPEED.some((d) => d.id === q.get('t'))) setSpeed(q.get('t'));
  }, []);
  const share = () => `${location.origin}/pricing?${new URLSearchParams({ s: service, u: units, m: mods.join(','), d: design, t: speed })}#calculator`;
  const reset = () => { pick('website'); setDesign('custom'); setSpeed('standard'); };
  const lines = [...e.lines, ...(e.design.mult !== 1 ? [[`${e.design.name} design`, `×${e.design.mult}`]] : []), ...(e.speed.mult !== 1 ? [[`${e.speed.name} timeline`, `×${e.speed.mult}`]] : [])];

  return (
    <div className="calc-grid">
      <div className="grid min-w-0 gap-10">
        <fieldset className="min-w-0">
          <legend className="calc-step"><span>01</span> What do you want to build?</legend>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((x) => (
              <button key={x.id} type="button" onClick={() => pick(x.id)} aria-pressed={service === x.id} className={`calc-card ${service === x.id ? 'is-on' : ''}`}>
                <span className="icon-tile"><Icon className={x.icon} /></span>
                <span className="mt-3.5 block text-[15px] text-ink">{x.name}</span>
                <span className="block text-xs tabular-nums text-slate">from {usd(x.base)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="calc-step"><span>02</span> How big is it?</legend>
          <div className="mt-5 rounded-[5px] border bg-white p-5">
            <div className="flex items-baseline justify-between"><span className="text-[15px] text-ink capitalize">{s.unit}</span><span className="text-3xl tabular-nums tracking-tight text-ink">{units}</span></div>
            <input type="range" min={1} max={s.max} value={units} onChange={(ev) => setUnits(+ev.target.value)} className="range-x mt-4 w-full" aria-label={`Number of ${s.unit}`} style={{ '--p': `${((units - 1) / (s.max - 1)) * 100}%` }} />
            <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-slate"><span>1</span><span>{s.max}</span></div>
            <p className="mt-2 text-xs text-slate">{s.included} {s.unit} included in the base price · each extra {usd(s.unitPrice)}</p>
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="calc-step"><span>03</span> Features and modules</legend>
          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {s.modules.map((m) => {
              const on = mods.includes(m), x = MODULES[m];
              return (
                <button key={m} type="button" onClick={() => toggle(m)} aria-pressed={on} className={`calc-mod ${on ? 'is-on' : ''}`}>
                  <span className="calc-mod-sign" aria-hidden="true">{on ? '−' : '+'}</span>
                  <span className="min-w-0 flex-1 text-left"><span className="block text-[15px] text-ink">{x.name}</span><span className="block truncate text-xs text-slate">{x.desc}</span></span>
                  <span className="shrink-0 text-sm tabular-nums text-ink">+{usd(x.price)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="calc-step"><span>04</span> Design level</legend>
          <div className="mt-5"><Seg options={DESIGN} value={design} onChange={setDesign} name="Design level" /></div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="calc-step"><span>05</span> Timeline</legend>
          <div className="mt-5"><Seg options={SPEED} value={speed} onChange={setSpeed} name="Timeline" /></div>
        </fieldset>
      </div>
      <MobileBar low={e.low} high={e.high} target={sumRef} />
      <Summary sumRef={sumRef} share={share} onReset={reset} title={`${s.name} estimate`} total={e.total} low={e.low} high={e.high} weeks={`${e.weeks[0]} to ${e.weeks[1]} weeks`} lines={lines}
        footnote="Fixed price after a free discovery call. Hosting, domains, paid APIs and ad spend are separate."
        payload={{ service: s.name, budget: `${usd(e.low)} to ${usd(e.high)}`, timeline: `${e.weeks[0]}-${e.weeks[1]} weeks`, estimate: { type: 'project', service: s.name, units: `${units} ${s.unit}`, modules: mods.map((m) => MODULES[m].name), design: e.design.name, speed: e.speed.name, low: e.low, high: e.high, total: e.total, weeks: e.weeks } }} />
    </div>
  );
}

function TeamCalc() {
  const [team, setTeam] = useState({ dev: 1, senior: 0, ai: 0, design: 0, qa: 0, pm: 0 });
  const [unit, setUnit] = useState('month');
  const [len, setLen] = useState(3);
  const monthly = TEAM.reduce((a, r) => a + team[r.id] * r.month, 0);
  const months = unit === 'month' ? len : len / WEEKS_PER_MONTH;
  const total = monthly * months;
  const lines = TEAM.filter((r) => team[r.id]).map((r) => [`${team[r.id]} × ${r.name}`, `${usd(r.month * team[r.id])}/mo`]);
  const people = Object.values(team).reduce((a, b) => a + b, 0);
  const sumRef = useRef(null);
  return (
    <div className="calc-grid">
      <div className="grid min-w-0 gap-10">
        <fieldset className="min-w-0">
          <legend className="calc-step"><span>01</span> Build your dedicated team</legend>
          <div className="mt-5 grid grid-cols-1 gap-2">
            {TEAM.map((r) => (
              <div key={r.id} className={`calc-mod ${team[r.id] ? 'is-on' : ''}`}>
                <span className="min-w-0 flex-1"><span className="block text-[15px] text-ink">{r.name}</span><span className="block text-xs text-slate">{usd(r.month)} per month · {usd(r.month / WEEKS_PER_MONTH)} per week, full-time</span></span>
                <Stepper value={team[r.id]} onChange={(v) => setTeam((t) => ({ ...t, [r.id]: v }))} max={8} label={r.name} />
              </div>
            ))}
          </div>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="calc-step"><span>02</span> For how long?</legend>
          <div className="mt-5 rounded-[5px] border bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="seg seg-sm" role="radiogroup" aria-label="Billing unit">
                {[['week', 'Weeks'], ['month', 'Months']].map(([id, n]) => <button key={id} type="button" role="radio" aria-checked={unit === id} className={unit === id ? 'is-on' : ''} onClick={() => { setUnit(id); setLen(id === 'week' ? 4 : 3); }}>{n}</button>)}
              </div>
              <span className="text-2xl tabular-nums tracking-tight text-ink">{len} {unit}{len > 1 ? 's' : ''}</span>
            </div>
            <input type="range" min={1} max={unit === 'week' ? 26 : 24} value={len} onChange={(ev) => setLen(+ev.target.value)} className="range-x mt-4 w-full" aria-label="Duration" style={{ '--p': `${((len - 1) / ((unit === 'week' ? 26 : 24) - 1)) * 100}%` }} />
            <p className="mt-2 text-xs text-slate">Scale the team up or down with two weeks' notice. Small tasks: {usd(HOURLY)}/hour.</p>
          </div>
        </fieldset>
      </div>
      <MobileBar low={total * 0.95} high={total * 1.05} target={sumRef} />
      <Summary sumRef={sumRef} onReset={() => { setTeam({ dev: 1, senior: 0, ai: 0, design: 0, qa: 0, pm: 0 }); setUnit('month'); setLen(3); }} title="Dedicated team estimate" total={total} low={total * 0.95} high={total * 1.05} weeks={`${people} ${people === 1 ? 'person' : 'people'}, ${usd(monthly)}/month`} lines={lines.length ? lines : [['Add at least one role', '']]}
        footnote="Billed monthly in advance. Includes project management tools, code reviews and weekly demos."
        payload={{ service: 'Dedicated team', budget: `${usd(monthly)}/month`, timeline: `${len} ${unit}s`, estimate: { type: 'team', team, unit, length: len, monthly, total: Math.round(total) } }} />
    </div>
  );
}

export default function Pricing() {
  const [tab, setTab] = useState('project');
  const schema = {
    '@context': 'https://schema.org', '@type': 'OfferCatalog', name: 'Nexolio IT pricing', url: `${SITE.url}/pricing`,
    itemListElement: [
      ...FROM.map((f) => ({ '@type': 'Offer', name: f.name, url: `${SITE.url}/solutions/${f.sol}`, priceCurrency: 'USD', priceSpecification: { '@type': 'PriceSpecification', minPrice: f.from, priceCurrency: 'USD' }, seller: { '@id': `${SITE.url}/#org` } })),
      { '@type': 'Offer', name: PACKAGE.name, url: `${SITE.url}/packages/${PACKAGE.slug}`, price: PACKAGE.price, priceCurrency: 'USD', seller: { '@id': `${SITE.url}/#org` } },
    ],
  };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return (
    <>
      <PageHero
        seo={{ title: 'Pricing & Cost Calculator: Websites, Software & AI', description: 'Transparent prices for websites, web apps, SaaS, ERP, LMS, e-commerce and AI software. Estimate your cost in 60 seconds, fixed quote in 24h.', schema: [schema, faq], keywords: ['website development cost', 'software development pricing', 'app development cost calculator', 'AI development cost', 'hire dedicated developers price'] }}
        eyebrow="Pricing"
        title={<>Know your cost <span className="text-grad">in 60 seconds.</span></>}
        lead="Pick what you want to build, choose features, and see a real price range and timeline instantly. Then lock in a fixed price with a free proposal."
      >
        <Btn to="#calculator" arrow>Open the calculator</Btn>
        <Btn to={`/packages/${PACKAGE.slug}`} variant="ghost">{PACKAGE.name}: {usd(PACKAGE.price)}</Btn>
        <ul className="mt-4 flex w-full flex-wrap gap-x-6 gap-y-2 text-sm text-slate">
          {['Fixed-price proposals in 24h', '200+ projects in 17 countries', '5.0 client rating', 'You own 100% of the code'].map((t) => <li key={t} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-brand-500" />{t}</li>)}
        </ul>
      </PageHero>

      <section className="section pt-4">
        <div className="shell">
          <Link to={`/packages/${PACKAGE.slug}`} className="pkg-band group" data-reveal>
            <span className="pkg-tag">Most popular</span>
            <span className="min-w-0 flex-1"><span className="block text-xl tracking-tight text-white md:text-2xl">{PACKAGE.name}: website, full SEO, 2 months of social media and digital marketing</span><span className="mt-1 block text-sm text-white/60">Everything to launch and start getting customers, delivered in {PACKAGE.days} days.</span></span>
            <span className="text-4xl tabular-nums tracking-tight text-white">{usd(PACKAGE.price)}</span>
            <span className="link-x !text-white">See the package <Icon className="fa-solid fa-arrow-right arrow" /></span>
          </Link>
        </div>
      </section>

      <section id="calculator" className="section scroll-mt-24 pt-0">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow">Cost calculator</p><h2 className="h2 max-w-2xl">Estimate your project.</h2></div>
            <div className="seg seg-sm" role="tablist" aria-label="Pricing model">
              {[['project', 'Fixed-price project'], ['team', 'Monthly / weekly team']].map(([id, n]) => <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-on' : ''} onClick={() => setTab(id)}>{n}</button>)}
            </div>
          </div>
          {tab === 'project' ? <ProjectCalc /> : <TeamCalc />}
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <p className="eyebrow">Starting prices</p>
          <h2 className="h2 max-w-2xl">Clear starting points for every service.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <Link key={s.id} to={`/solutions/${s.sol}`} className="group bg-white p-6 transition hover:bg-mist">
                <span className="icon-tile"><Icon className={s.icon} /></span>
                <p className="mt-4 text-[15px] text-ink">{s.name}</p>
                <p className="mt-1 text-sm text-slate">from <span className="tabular-nums text-ink">{usd(s.base)}</span> · {s.weeks}+ weeks</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <p className="eyebrow">After launch</p>
          <h2 className="h2 max-w-2xl">Care plans that keep you fast, safe and growing.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {CARE.filter((c) => c.month).map((c, i) => (
              <div key={c.id} className={`plan-card ${i === 1 ? 'is-featured' : ''}`}>
                {i === 1 && <span className="pkg-tag !static mb-4 inline-block">Recommended</span>}
                <p className="text-lg text-ink">{c.name}</p>
                <p className="mt-3"><span className="text-4xl tabular-nums tracking-tight text-ink">{usd(c.month)}</span><span className="text-slate"> / month</span></p>
                <p className="mt-3 text-[15px] leading-6 text-slate">{c.desc}</p>
                <Btn to={`/contact?service=${encodeURIComponent(`${c.name} care plan`)}`} variant={i === 1 ? 'primary' : 'ghost'} className="mt-6 w-full">Choose {c.name}</Btn>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div><p className="eyebrow">Pricing FAQ</p><h2 className="h2">Questions about cost.</h2></div>
          <Faq items={FAQS} />
        </div>
      </section>
      <BuyerAnswers />
      <Cta />
    </>
  );
}
