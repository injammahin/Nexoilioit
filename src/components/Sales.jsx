import { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import DeviceStage from '@/components/DeviceStage';
import { REVIEWS } from '@/data/reviews';
import { WORK } from '@/data/site';

/* ---------- Local currency beside USD ---------- */

// Approximate rates (USD → local), rounded. Shown as "≈" next to the USD price; invoices stay in USD.
export const FX = {
  GBP: [0.79, '£'], EUR: [0.92, '€'], CAD: [1.37, 'CA$'], AUD: [1.52, 'A$'], NZD: [1.68, 'NZ$'], CHF: [0.88, 'CHF '], SEK: [10.6, 'SEK '], NOK: [10.9, 'NOK '], DKK: [6.9, 'DKK '],
  AED: [3.67, 'AED '], SAR: [3.75, 'SAR '], QAR: [3.64, 'QAR '], KWD: [0.31, 'KWD '], OMR: [0.385, 'OMR '], BHD: [0.376, 'BHD '], SGD: [1.34, 'S$'], MYR: [4.4, 'RM '],
  NGN: [1550, '₦'], ZAR: [18, 'R '], KES: [129, 'KSh '], GHS: [15, 'GH₵ '], INR: [84, '₹'],
};
const TZ = [
  [/^Europe\/London|^Europe\/(Belfast|Guernsey|Jersey|Isle_of_Man)/, 'GBP'], [/^Europe\/Zurich/, 'CHF'], [/^Europe\/Stockholm/, 'SEK'], [/^Europe\/Oslo/, 'NOK'], [/^Europe\/Copenhagen/, 'DKK'],
  [/^Europe\/(Dublin|Berlin|Paris|Madrid|Rome|Amsterdam|Brussels|Vienna|Helsinki|Lisbon|Athens|Luxembourg|Tallinn|Riga|Vilnius|Bratislava|Ljubljana|Malta|Monaco|Zagreb)/, 'EUR'],
  [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal|Moncton|Whitehorse|Yellowknife)/, 'CAD'], [/^Australia\//, 'AUD'], [/^Pacific\/Auckland/, 'NZD'],
  [/^Asia\/Dubai/, 'AED'], [/^Asia\/Riyadh/, 'SAR'], [/^Asia\/Qatar/, 'QAR'], [/^Asia\/Kuwait/, 'KWD'], [/^Asia\/Muscat/, 'OMR'], [/^Asia\/Bahrain/, 'BHD'], [/^Asia\/Singapore/, 'SGD'],
  [/^Asia\/Kuala_Lumpur/, 'MYR'], [/^Africa\/Lagos/, 'NGN'], [/^Africa\/Johannesburg/, 'ZAR'], [/^Africa\/Nairobi/, 'KES'], [/^Africa\/Accra/, 'GHS'], [/^Asia\/(Kolkata|Calcutta)/, 'INR'],
];
const visitorCurrency = () => { try { const z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; return TZ.find(([re]) => re.test(z))?.[1] || null; } catch { return null; } };

const Cur = createContext(null);
/** On a country page the currency is known while rendering, so the HTML itself carries the local price. */
export const CurrencyProvider = ({ code, children }) => <Cur.Provider value={FX[code] ? code : null}>{children}</Cur.Provider>;

export function useCurrency() {
  const fixed = useContext(Cur);
  const [code, setCode] = useState(fixed);
  useEffect(() => { if (!fixed) setCode(visitorCurrency()); }, [fixed]);
  return fixed || code;
}

const nice = (n) => (n >= 10000 ? Math.round(n / 100) * 100 : n >= 1000 ? Math.round(n / 10) * 10 : Math.round(n));
export const localPrice = (usd, code) => { const f = FX[code]; return f ? f[1] + nice(usd * f[0]).toLocaleString('en-US') : ''; };

/** "≈ £5,060" after a USD price, for visitors whose currency we know. */
export function Local({ usd, to, className = '' }) {
  const code = useCurrency();
  if (!code || !usd) return null;
  return <span className={`fx-local ${className}`} title={`Approximate ${code}. Quotes and invoices are in USD.`}>≈ {localPrice(usd, code)}{to ? ` to ${localPrice(to, code)}` : ''}</span>;
}

/* ---------- One review beside each form ---------- */

const SHORT = REVIEWS.filter((r) => r.text.length < 330);
export function ReviewAside({ seed = 0, dark, className = '' }) {
  const r = SHORT[Math.abs(seed) % SHORT.length] || REVIEWS[0];
  return (
    <figure className={`review-aside ${dark ? 'is-dark' : ''} ${className}`}>
      <span className="flex gap-0.5 text-[11px] text-amber-400">{[...Array(5)].map((_, i) => <Icon key={i} className="fa-star" />)}</span>
      <blockquote className="mt-3 text-[15px] leading-7">“{r.text.replace(/\[([^\]]+)\]/g, '$1')}”</blockquote>
      <figcaption className="mt-4 text-xs opacity-70">{r.user} · {r.country} · verified Fiverr review</figcaption>
    </figure>
  );
}
export const seedOf = (s = '') => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);

/* ---------- Who we are not for + the promise ---------- */

export const NdaNote = ({ className = '' }) => (
  <p className={`flex gap-3 text-sm leading-6 text-slate ${className}`}><Icon className="fa-solid fa-lock mt-1 text-xs text-brand-500" /><span><span className="text-ink">Private idea?</span> We sign your NDA, or send ours, before you share details. Just ask in the form.</span></p>
);

export function NotFor({ min = '$399', minSoftware = '$3,999', className = '' }) {
  const rows = [
    `Budgets under ${min}. Our smallest project is a ${min} landing page, and software starts at ${minSoftware}.`,
    'Hourly bidding with no written scope. We work to a fixed price and a signed scope.',
    'Copying a competitor screen by screen. We build around your customers and goals.',
    'Projects that must start and launch inside one week, unless it is a landing page.',
  ];
  return (
    <div className={`not-for ${className}`}>
      <p className="eyebrow">Honest fit check</p>
      <p className="text-xl tracking-tight text-ink">Who we are not the right fit for</p>
      <ul className="mt-5 grid gap-3">{rows.map((r) => <li key={r} className="flex gap-3 text-[15px] leading-6 text-slate"><Icon className="fa-solid fa-minus mt-1.5 text-[10px] text-rose-400" />{r}</li>)}</ul>
    </div>
  );
}

export const PROMISE = { title: 'Miss our deadline, get one month of care free', text: 'Your proposal has a launch date. If we miss it for reasons on our side, you get one month of our Care plan (updates, backups and uptime monitoring) at no cost, and we keep working until it is done.' };
export function Promise({ className = '' }) {
  return (
    <div className={`promise ${className}`}>
      <span className="promise-ic"><Icon className="fa-solid fa-shield-halved" /></span>
      <div><p className="text-[17px] tracking-tight text-ink">{PROMISE.title}</p><p className="mt-1 text-sm leading-6 text-slate">{PROMISE.text}</p></div>
    </div>
  );
}

/* ---------- One real project, with screenshots ---------- */

export function FeaturedCase({ slug, title, className = '' }) {
  const n = Math.max(0, WORK.findIndex((w) => w.slug === slug));
  const w = WORK[n];
  const concept = /concept|preview/i.test(w.status || '');
  title = title || (concept ? 'A build like yours' : 'A real project like yours');
  return (
    <section className={`section border-t ${className}`}>
      <div className="shell">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div><p className="eyebrow">{concept ? w.status : 'Real project'} · {w.type}</p><h2 className="h2">{title}</h2><p className="lead mt-4 max-w-2xl">{w.title}: {w.summary}</p></div>
          <Link to={`/work/${w.slug}`} className="link-x text-sm">Read the {w.title} case study <Icon className="fa-solid fa-arrow-right arrow" /></Link>
        </div>
        <div className="mt-10"><DeviceStage w={w} n={n} /></div>
      </div>
    </section>
  );
}
