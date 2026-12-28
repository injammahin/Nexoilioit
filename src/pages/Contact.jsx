import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '@/components/Ui';
import Ribbons from '@/components/Ribbons';
import CountrySelect from '@/components/CountrySelect';
import BookCall from '@/components/BookCall';
import { SERVICES, SITE } from '@/data/site';
import { Honeypot, LeadDone, Submit, FormError, useLead, HeardSelect } from '@/components/LeadForm';

const BUDGETS = ['Under $2.5k', '$2.5k – $10k', '$10k – $25k', '$25k+'];
const CLOCKS = [['New York', 'America/New_York', 'GMT−5'], ['Toronto', 'America/Toronto', 'GMT−5'], ['London', 'Europe/London', 'GMT+0'], ['Sydney', 'Australia/Sydney', 'GMT+11']];
const STEPS = [['Reply within 24h', 'A senior engineer reads your brief and replies with questions or a first take.'], ['Free discovery call', '30 minutes to align on goals, scope and timeline.'], ['Clear proposal', 'Fixed scope, milestones and price. No surprises.']];

function Clocks() {
  const [now, setNow] = useState(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[5px] border border-white/10 bg-white/10">
      {CLOCKS.map(([city, tz, off]) => (
        <div key={city} className="bg-[#140a2e]/60 px-4 py-3 backdrop-blur">
          <p className="text-xs text-white/45">{city}</p>
          <p className="mono mt-0.5 text-lg text-white">{now ? now.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit' }) : off}</p>
        </div>
      ))}
    </div>
  );
}

function Chips({ name, options, defaultValue }) {
  const [v, setV] = useState(defaultValue);
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup">
      <input type="hidden" name={name} value={v} />
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={v === o} onClick={() => setV(o)} className={`chip-x ${v === o ? 'is-on' : ''}`}>{o}</button>
      ))}
    </div>
  );
}

const F = ({ label, children, className = '' }) => <label className={`grid gap-2 ${className}`}><span className="text-sm text-ink">{label}</span>{children}</label>;

export default function Contact() {
  const [params] = useSearchParams();
  const [state, submit] = useLead('contact', (f) => ({ extra: { ...(f.call_utc ? { 'Call booked': f.call_local, 'Call time (Dhaka)': f.call_dhaka, 'Call time (UTC)': f.call_utc } : {}), ...(f.nda ? { NDA: 'Wants an NDA before sharing details' } : {}) } }));
  const pre = params.get('service');
  const base = SERVICES.map((s) => s.title);
  const svc = pre && !base.includes(pre) ? [pre, ...base] : base;

  return (
    <>
      <PageHero
        seo={{ title: 'Contact: Start a Project', description: 'Tell Nexolio IT about your website, SaaS, AI or growth project. We reply within 24 hours to clients in the USA, Canada, UK and Nigeria.' }}
        eyebrow="Contact"
        title={<>Let's talk about <span className="text-grad">what you're building.</span></>}
        lead="Share a few details and we'll reply within 24 hours with next steps and a time for a free discovery call."
      />
      <section className="section pt-4">
        <div className="shell grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          {/* left: brand panel */}
          <aside className="dark-band relative flex flex-col gap-10 overflow-hidden rounded-[5px] p-8 text-white md:p-10" data-reveal>
            <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
            <Ribbons palette="dark" strands={40} angle={-0.5} className="ribbons-cta" />
            <div className="relative">
              <p className="eyebrow !text-[#b9a4ff]">What happens next</p>
              <ol className="mt-6 grid gap-6">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="mono grid size-8 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-xs text-[#b9a4ff]">0{i + 1}</span>
                    <span><span className="block text-white">{t}</span><span className="mt-1 block text-sm leading-6 text-white/55">{d}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative grid gap-2">
              {[['fa-solid fa-envelope', 'Email us', SITE.email, `mailto:${SITE.email}`], ['fa-brands fa-whatsapp', 'WhatsApp', SITE.phone, `https://wa.me/${SITE.whatsapp}`]].map(([ic, l, v, href]) => (
                <a key={l} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="group flex items-center gap-4 rounded-[5px] border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur transition hover:border-white/25 hover:bg-white/10">
                  <span className="grid size-9 place-items-center rounded-full bg-white/10 text-[#d8ccff]"><Icon className={ic} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs text-white/45">{l}</span><span className="block truncate text-[15px]">{v}</span></span>
                  <Icon className="fa-solid fa-arrow-right text-xs text-white/40 transition group-hover:translate-x-1 group-hover:text-white" />
                </a>
              ))}
            </div>
            <p className="relative flex items-start gap-3 text-sm leading-6 text-white/70"><Icon className="fa-solid fa-location-dot mt-1 text-[#b9a4ff]" /><span>Studio: {SITE.address}</span></p>
            <div className="relative mt-auto">
              <p className="mb-3 text-xs uppercase tracking-[.12em] text-white/45">Local time for our clients</p>
              <Clocks />
            </div>
          </aside>

          {/* right: form */}
          {state.status === 'done' ? <div className="form-x grid place-items-center text-center" data-reveal><LeadDone name={state.name} /></div> : <form onSubmit={submit} className="form-x relative grid gap-x-5 gap-y-6 md:grid-cols-2" data-reveal>
            <Honeypot />
            <div className="md:col-span-2">
              <h2 className="text-2xl tracking-tight text-ink">Tell us about your project</h2>
              <p className="mt-1.5 text-sm text-slate">Three fields and you are done. Everything else is optional.</p>
            </div>
            <F label="Full name *"><input name="name" required autoComplete="name" placeholder="Jane Cooper" className="field-x" /></F>
            <F label="Work email *"><input type="email" name="email" required autoComplete="email" placeholder="jane@company.com" className="field-x" /></F>
            <F label="Project details *" className="md:col-span-2"><textarea name="message" rows={4} required placeholder="Goals, timeline, links to anything we should see…" className="field-x h-auto resize-y py-3" /></F>
            <BookCall />
            <details className="more-x md:col-span-2">
              <summary><span>Add more details</span><span className="text-sm text-slate">Optional: WhatsApp, company, country, service and budget</span></summary>
              <div className="mt-5 grid gap-x-5 gap-y-6 md:grid-cols-2">
                <F label="WhatsApp / phone"><input type="tel" name="phone" autoComplete="tel" placeholder="+1 555 000 0000" className="field-x" /></F>
                <F label="Company"><input name="company" autoComplete="organization" placeholder="Company name" className="field-x" /></F>
                <div className="grid gap-2"><span className="text-sm text-ink">Country</span><CountrySelect name="country" /></div>
                <div className="grid gap-2.5 md:col-span-2"><span className="text-sm text-ink">What do you need?</span><Chips name="service" options={svc} defaultValue={svc.includes(pre) ? pre : svc[0]} /></div>
                <div className="grid gap-2.5 md:col-span-2"><span className="text-sm text-ink">Budget</span><Chips name="budget" options={BUDGETS} defaultValue={BUDGETS[1]} /></div>
              </div>
            </details>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 md:col-span-2">
              <p className="flex items-center gap-2 text-sm text-slate"><Icon className="fa-solid fa-bolt text-brand-500" /> We reply within 24 hours. Your details stay private.</p>
              <HeardSelect className="md:col-span-2" />
              <label className="nda-row md:col-span-2"><input type="checkbox" name="nda" value="yes" /> <span><span className="text-ink">Private idea? Send me an NDA first.</span> <span className="text-slate">We sign yours or ours before you share any details.</span></span></label>
              <Submit state={state}>Get a fixed price in 24 hours</Submit>
            </div>
            <div className="md:col-span-2"><FormError state={state} /></div>
          </form>}
        </div>
      </section>
    </>
  );
}
