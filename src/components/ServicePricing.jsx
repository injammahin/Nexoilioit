import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { Btn, Head } from '@/components/Ui';
import { SERVICES, MODULES, CARE } from '@/data/pricing';
import { SITE } from '@/data/site';

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
const round = (n) => Math.round(n / 50) * 50 - 1;

/** Three honest price points for one service, all computed from the calculator's own numbers. */
export function tiersFor(sol) {
  const s = SERVICES.find((x) => x.sol === sol);
  if (!s) return null;
  const mods = s.modules.map((k) => [k, MODULES[k]]).filter(([, m]) => m);
  const pick = (n) => mods.slice(0, n);
  const t = (name, extraUnits, n, note) => {
    const m = pick(n);
    const price = s.base + extraUnits * s.unitPrice + m.reduce((a, [, x]) => a + x.price, 0);
    const weeks = s.weeks + extraUnits * s.unitWeeks + m.reduce((a, [, x]) => a + x.weeks, 0);
    return { name, price: extraUnits || n ? round(price) : s.base, weeks: Math.ceil(weeks), units: s.included + extraUnits, mods: m.map(([, x]) => x.name), note };
  };
  return { s, tiers: [
    t('Starter', 0, 0, 'Everything you need to launch'),
    t('Growth', Math.round(s.included * 0.5), 2, 'Most popular for growing teams'),
    t('Scale', s.included, 4, 'For larger scope and integrations'),
  ] };
}

export function ServicePricing({ sol, name }) {
  const d = tiersFor(sol);
  if (!d) return null;
  const { s, tiers } = d;
  return (
    <section className="section border-t" id="pricing">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Head eyebrow="Pricing" title={`${name} pricing`} lead={`Fixed prices in USD. Pay by milestone, own 100% of the code. These match our cost calculator; your exact price comes in a written proposal within 24 hours.`} />
          <Btn to="/pricing" variant="ghost" arrow>Open the calculator</Btn>
        </div>
        <div className="sp-grid mt-12">
          {tiers.map((t, i) => (
            <div key={t.name} className={`sp-card ${i === 1 ? 'is-pop' : ''}`} data-reveal>
              {i === 1 && <span className="sp-tag">Most popular</span>}
              <p className="text-sm text-slate">{t.name}</p>
              <p className="mt-2 text-4xl tabular-nums tracking-[-0.03em] text-ink">{i === 0 ? '' : ''}{usd(t.price)}</p>
              <p className="mt-1 text-sm text-slate">{i === 0 ? 'starting price' : 'typical project'} · about {t.weeks} week{t.weeks > 1 ? 's' : ''}</p>
              <p className="mt-4 text-[15px] text-ink">{t.note}</p>
              <ul className="mt-4 grid gap-2.5 text-[14px] text-slate">
                <li className="flex gap-2.5"><Icon className="fa-solid fa-plus mt-1 text-[10px] text-brand-500" />{t.units} {s.unit} included</li>
                {(t.mods.length ? t.mods : ['Responsive design for every screen', 'Technical SEO basics and fast loading', 'Launch, hosting setup and handover']).map((m) => <li key={m} className="flex gap-2.5"><Icon className="fa-solid fa-plus mt-1 text-[10px] text-brand-500" />{m}</li>)}
              </ul>
              <Btn to={`/contact?service=${encodeURIComponent(name)}`} variant={i === 1 ? 'primary' : 'ghost'} className="mt-7 w-full">Get a fixed price in 24 hours</Btn>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate">Optional care plans after launch from {usd(CARE[1].month)} a month. Not sure what you need? <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="text-brand-500 underline underline-offset-2">Ask us on WhatsApp</a>.</p>
      </div>
    </section>
  );
}

/** The five things buyers worry about, answered plainly. Also used as FAQ schema. */
export const BUYER_FAQS = [
  ['Who hosts it, and what does hosting cost?', `We set up hosting on an account in your name (for example AWS, DigitalOcean, Vercel or your existing cPanel), so you are never locked in. Most small business sites and apps run on roughly $5 to $50 a month; we tell you the exact running costs in the proposal before you commit.`],
  ['How do you keep the software secure?', 'HTTPS everywhere, hashed passwords, role-based access, input validation, regular dependency updates and daily backups on care plans. Sensitive data is only collected when needed, and we follow the data protection law of your market (for example GDPR or CCPA).'],
  ['What support do I get after launch?', `Every project includes a handover and a bug-fix period after launch. After that you can pay per request or choose a care plan from ${usd(CARE[1].month)} a month for updates, backups and monitoring, up to ${usd(CARE[3].month)} a month with priority support.`],
  ['Who owns the code and the design?', 'You do: 100% of the source code, designs, content and accounts transfer to you on final payment. The code lives in your own repository, so any developer can continue the work.'],
  ['What happens if the project runs late?', 'Every proposal lists milestones with dates, and you pay per approved milestone, so you never pay ahead for work you have not seen. If a date is at risk we tell you early with a new plan, and the agreed fixed price does not change because of our delays.'],
];

export function BuyerAnswers({ className = '' }) {
  const icons = ['fa-solid fa-globe', 'fa-solid fa-shield-halved', 'fa-solid fa-clock', 'fa-solid fa-lock', 'fa-solid fa-calendar-days'];
  return (
    <section className={`section border-t bg-mist ${className}`}>
      <div className="shell">
        <Head eyebrow="Before you hire" title="Hosting, security, support, ownership and deadlines." lead="The questions every buyer should ask, answered up front." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BUYER_FAQS.map(([q, a], i) => (
            <div key={q} className="ba-card" data-reveal>
              <span className="ba-ic"><Icon className={icons[i]} /></span>
              <h3 className="mt-4 text-lg tracking-tight text-ink">{q}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate">{a}</p>
            </div>
          ))}
          <Link to="/contact" className="ba-card ba-cta" data-reveal>
            <span className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Still unsure?</span>
            <span className="mt-3 block text-xl tracking-tight text-white">Ask us anything on a free 30-minute call.</span>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-white">Get a fixed price in 24 hours <Icon className="fa-solid fa-arrow-right text-xs" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
