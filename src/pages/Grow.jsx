import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import { PageHero, Head, Btn } from '@/components/Ui';
import LeadForm, { Honeypot, Submit, FormError, useLead } from '@/components/LeadForm';
import { FaqList, faqLd, PostList } from '@/components/Blocks';
import { FeaturedCase, ReviewAside } from '@/components/Sales';
import { POSTS } from '@/data/blog';
import { SOLUTIONS } from '@/data/solutions';
import { SITE, FAQS, PRODUCTS } from '@/data/site';
import { TOOLS, HUBS } from '@/data/growth';
import { BUYER_FAQS } from '@/components/ServicePricing';
import { SERVICES, PAYMENT, SUPPORT } from '@/data/pricing';
import SLUGS from '@/data/route-slugs.json';
import { waHref, priceCta, lower } from '@/lib/wa';

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
const ORG = { '@id': `${SITE.url}/#org` };

/** Long-form help under each free tool: what it is for, how to use the result, and FAQs. */
function Guide({ title, intro, points, faqs }) {
  return (
    <>
      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div><h2 className="h3">{title}</h2><p className="mt-4 text-[16px] leading-8 text-slate">{intro}</p></div>
          <div className="grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2">{points.map(([t, d]) => <div key={t} className="bg-white p-6"><h3 className="text-[17px] tracking-tight text-ink">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}</div>
        </div>
      </section>
      {faqs && <section className="section border-t bg-mist"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={faqs} /></div></section>}
    </>
  );
}

/* ---------------- Site search ---------------- */

const PAGES = [
  ...SOLUTIONS.map((s) => ({ t: s.name, d: s.lead, to: `/solutions/${s.slug}`, k: 'Service' })),
  ...SLUGS.offers.map((o) => ({ t: o.h1, d: o.price || '', to: `/${o.slug}`, k: 'Offer' })),
  ...SLUGS.buyers.map((o) => ({ t: o.h1, d: '', to: `/for/${o.slug}`, k: 'For your business' })),
  ...SLUGS.compare.map((o) => ({ t: o.h1, d: '', to: `/compare/${o.slug}`, k: 'Comparison' })),
  ...SLUGS.integrations.map((o) => ({ t: o.h1, d: '', to: `/integrations/${o.slug}`, k: 'Integration' })),
  ...SLUGS.budgets.map((o) => ({ t: o.h1, d: '', to: `/${o.slug}`, k: 'Budget guide' })),
  ...TOOLS.map((t) => ({ t: t.name, d: t.intro, to: `/tools/${t.slug}`, k: 'Free tool' })),
  ...HUBS.map((h) => ({ t: h.name, d: h.lead, to: `/guides/${h.slug}`, k: 'Topic guide' })),
  { t: 'Pricing and cost calculator', d: 'Every price and an instant estimate', to: '/pricing', k: 'Page' },
  { t: 'Contact and book a call', d: 'Fixed price in 24 hours', to: '/contact', k: 'Page' },
];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9$ ]+/g, ' ');

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  useEffect(() => { setQ(params.get('q') || ''); }, [params]);
  const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
  const score = (text) => words.reduce((a, w) => a + (text.includes(w) ? 1 : 0), 0);
  const posts = useMemo(() => (words.length ? POSTS.map((p) => [p, score(norm(`${p.title} ${p.title} ${p.description} ${p.keywords.join(' ')}`))]).filter(([, n]) => n >= Math.min(words.length, 2) || (words.length === 1 && n)).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([p]) => p) : []), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  const pages = useMemo(() => (words.length ? PAGES.map((p) => [p, score(norm(`${p.t} ${p.d}`))]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([p]) => p) : []), [q]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Seo title="Search Guides, Services and Prices" description={`Search ${POSTS.length} guides, every service, price and free tool on Nexolio IT.`} noindex crumb="Search" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-10 pt-40 lg:pt-48">
          <h1 className="h2">Search {POSTS.length} guides, services and prices</h1>
          <form onSubmit={(e) => { e.preventDefault(); setParams(q ? { q } : {}); }} className="mt-6 flex max-w-2xl gap-2" role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} autoFocus type="search" placeholder="Try: LMS cost, Shopify, bKash, AI chatbot" aria-label="Search" className="field-x !h-12 flex-1" />
            <button className="h-12 rounded-full bg-brand-500 px-6 text-white">Search</button>
          </form>
        </div>
      </section>
      <section className="section pt-2">
        <div className="shell">
          {!words.length && <div className="flex flex-wrap gap-2">{['LMS cost', 'e-commerce', 'SaaS MVP', 'AI chatbot', 'WordPress', 'hire developers', 'Paystack', 'ERP'].map((x) => <button key={x} type="button" onClick={() => setParams({ q: x })} className="chip-x">{x}</button>)}</div>}
          {pages.length > 0 && <div className="mb-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2">{pages.map((p) => <Link key={p.to} to={p.to} className="bg-white p-5 transition hover:bg-mist"><span className="block text-xs text-brand-600">{p.k}</span><span className="block text-[15px] text-ink">{p.t}</span></Link>)}</div>}
          {posts.length > 0 && <PostList posts={posts} />}
          {words.length > 0 && !posts.length && !pages.length && <p className="text-slate">Nothing found for "{q}". <a href={waHref(`Hi, I was looking for "${q}" on your site.`)} target="_blank" rel="noopener" className="text-brand-600 underline">Ask us on WhatsApp</a>.</p>}
        </div>
      </section>
    </>
  );
}

/* ---------------- "Find my solution" quiz ---------------- */

const QUIZ = [
  ['What do you want to do first?', [['Sell products online', 'ecommerce-development'], ['Teach courses or run a school', 'lms-development'], ['Win more customers with a website', 'website-development'], ['Launch a software product', 'saas-development'], ['Run my company in one system', 'erp-development'], ['Save time with AI', 'ai-automation']]],
  ['Who will use it most?', [['Customers', 'c'], ['My team', 't'], ['Both', 'b']]],
  ['What is your budget?', [['Under $2,000', 2000], ['$2,000 to $5,000', 5000], ['$5,000 to $10,000', 10000], ['Over $10,000', 20000]]],
  ['When do you need it?', [['As soon as possible', 'fast'], ['In 1 to 3 months', 'normal'], ['Just exploring', 'later']]],
];

function recommend([goal, who, budget]) {
  let sol = goal;
  if (goal === 'website-development' && budget < 2000) sol = 'landing-page-design';
  if (goal === 'erp-development' && budget < 7999) sol = 'web-application-development';
  if (goal === 'saas-development' && budget < 6399) sol = who === 't' ? 'web-application-development' : 'saas-development';
  if (goal === 'ecommerce-development' && budget < 1599) sol = 'landing-page-design';
  return SOLUTIONS.find((s) => s.slug === sol);
}

const QUIZ_FAQ = [
    ['How does the quiz pick a service?', 'It weighs your main goal first, then checks your budget against our public starting prices. If the budget is below the starting price of the obvious service, it suggests the closest service that fits, for example a landing page instead of a full website, or a web application instead of a full ERP.'],
    ['Is the recommendation final?', 'No. It is a starting point for a short call. Many projects mix two services, such as an online store with a booking system. Tell us what you need in the form and we reply with a fixed price for the exact scope within 24 hours.'],
    ['Do I need to know technical terms?', 'Not at all. Answer in plain business words: what you want to sell, teach or manage, and who will use it. We translate that into features, a timeline and a price you can compare with any other quote.'],
  ];

export function QuizPage() {
  const [ans, setAns] = useState([]);
  const step = ans.length;
  const done = step === QUIZ.length;
  const s = done ? recommend(ans) : null;
  const svc = s && SERVICES.find((x) => x.sol === s.slug);
  const tool = s && TOOLS.find((t) => t.sol === s.slug);
  return (
    <>
      <Seo title="Find My Solution: 4 Questions, One Recommendation" description="Answer four quick questions about your goal, users, budget and timing, and get one recommended service with a price and next step." schema={faqLd(QUIZ_FAQ)} crumb="Find my solution" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative max-w-3xl pb-16 pt-40 lg:pt-48">
          <p className="eyebrow">Find my solution · {done ? 'Your result' : `Question ${step + 1} of ${QUIZ.length}`}</p>
          <div className="quiz-bar mt-3"><span style={{ width: `${(step / QUIZ.length) * 100}%` }} /></div>
          {!done ? (
            <>
              <h1 className="h2 mt-8">{QUIZ[step][0]}</h1>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">{QUIZ[step][1].map(([label, v]) => <button key={label} type="button" onClick={() => setAns([...ans, v])} className="quiz-opt">{label}<Icon className="fa-solid fa-arrow-right text-xs" /></button>)}</div>
              {step > 0 && <button type="button" onClick={() => setAns(ans.slice(0, -1))} className="mt-6 text-sm text-slate underline">Back</button>}
            </>
          ) : (
            <div className="mt-8">
              <h1 className="h2">We recommend: {s.name}</h1>
              <p className="lead mt-4">{s.lead}</p>
              {svc && <p className="mt-4 text-[17px] text-ink">From {usd(svc.base)} · about {Math.ceil(svc.weeks)} weeks{ans[3] === 'fast' ? ' · a priority timeline is possible' : ''}</p>}
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to={`/solutions/${s.slug}`} arrow className="h-12 px-7">See {lower(s.name)}</Btn>
                {tool && <Btn to={`/tools/${tool.slug}`} variant="ghost" className="h-12 px-7">Price it: {tool.name}</Btn>}
                <button type="button" onClick={() => setAns([])} className="text-sm text-slate underline">Start again</button>
              </div>
              <div className="card-x mt-10"><p className="text-lg text-ink">{priceCta(s.slug)} in 24 hours</p><LeadForm source="quiz" service={s.name} fields={['message']} extra={{ extra: { 'Quiz answers': ans.join(' / ') } }} cta={priceCta(s.slug)} className="mt-4" /></div>
            </div>
          )}
        </div>
      </section>
      <Guide title="Not sure what to build? Start here." intro="Most buyers know the problem, not the software name. A school wants fewer admin hours, a shop wants online orders, a founder wants paying users. These four questions turn that goal into one clear service with a starting price and a timeline, so your first call with any developer is about your business, not jargon." points={[
        ['Goal first', 'Your main goal decides the type of software: a store, a learning platform, a website, a product or an internal system.'],
        ['Users second', 'Software for customers needs polish, payments and SEO. Software for your team needs speed, roles and reports.'],
        ['Budget check', 'We compare your budget with our public starting prices, so the result is something you can actually afford.'],
        ['Timing', 'If you need it fast, we plan a smaller first version you can launch, then add features in later stages.'],
      ]} faqs={QUIZ_FAQ} />
    </>
  );
}

/* ---------------- Project brief builder ---------------- */

const BRIEF = [
  ['company', 'Your company and what it does', 'e.g. A nursing school in New York with 300 students a year'],
  ['goal', 'What should the project achieve?', 'e.g. Let students enroll and pay online, and cut admin work'],
  ['users', 'Who will use it?', 'e.g. Students, teachers and two admins'],
  ['features', 'The must-have features', 'e.g. Course pages, online payments, exams, certificates'],
  ['nice', 'Nice-to-have features for later', 'e.g. Mobile app, live classes'],
  ['tools', 'Tools it must connect to', 'e.g. Stripe, Zoom, Google Workspace'],
  ['budget', 'Budget range', 'e.g. $5,000 to $10,000'],
  ['deadline', 'Deadline or launch date', 'e.g. Before September admissions'],
];

export function BriefPage() {
  const [vals, setVals] = useState({});
  const [state, submit] = useLead('project-brief', () => ({ message: BRIEF.map(([k, q]) => `${q}: ${vals[k] || '-'}`).join('\n'), budget: vals.budget || '', extra: Object.fromEntries(BRIEF.map(([k, q]) => [q, vals[k] || ''])) }), { thanks: false });
  const filled = BRIEF.filter(([k]) => vals[k]?.trim()).length;
  return (
    <>
      <Seo title="Free Project Brief Builder: 8 Questions, Clean Brief" description="Answer 8 simple questions and get a clean software project brief by email, ready to send to any developer for an accurate quote." crumb="Project brief builder" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-10 pt-40 lg:pt-48"><p className="eyebrow">Free tool</p><h1 className="h1 max-w-3xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">Write a clear project brief in 5 minutes.</h1><p className="lead mt-5 max-w-2xl">Answer 8 simple questions. We email you a clean brief you can send to any developer, so every quote prices the same scope.</p></div>
      </section>
      <section className="section pt-2">
        <div className="shell grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {state.status === 'done' ? <div className="card-x"><h2 className="h3">Your brief is on its way.</h2><p className="mt-3 text-slate">Check your inbox. If you want our fixed price for it, simply reply to that email.</p></div> : (
            <form onSubmit={submit} className="card-x grid gap-5">
              <Honeypot />
              {BRIEF.map(([k, q, ph], i) => <label key={k} className="grid gap-2"><span className="text-sm text-ink"><span className="mono mr-2 text-xs text-brand-500">0{i + 1}</span>{q}</span><textarea rows={2} placeholder={ph} value={vals[k] || ''} onChange={(e) => setVals({ ...vals, [k]: e.target.value })} className="field-x min-h-[72px] resize-none py-3" /></label>)}
              <div className="grid gap-3 sm:grid-cols-2"><input name="name" required placeholder="Your name" aria-label="Your name" className="field-x" /><input name="email" type="email" required placeholder="Email for the brief" aria-label="Email" className="field-x" /></div>
              <Submit state={state}>Email me my brief</Submit>
              <FormError state={state} />
            </form>
          )}
          <aside className="grid content-start gap-6">
            <div className="card-x"><p className="eyebrow">Your brief so far · {filled}/8</p><dl className="grid gap-3 text-sm">{BRIEF.map(([k, q]) => <div key={k}><dt className="text-slate">{q}</dt><dd className="text-ink">{vals[k] || '…'}</dd></div>)}</dl></div>
            <ReviewAside seed={8} />
          </aside>
        </div>
      </section>
      <Guide title="Why a written brief gets you better quotes" intro="When three developers quote three different scopes, the prices cannot be compared. A one-page brief fixes that: every agency prices the same goal, users, features and deadline, so the cheapest quote is really cheaper, not just smaller. It also shortens the first call, because the basic questions are already answered." points={[
        ['Must-haves vs nice-to-haves', 'Splitting features into two lists lets a developer price a lean first version and show what the extras cost.'],
        ['Tools to connect', 'Payments, video, email and accounting tools change the price. Naming them early avoids surprise costs later.'],
        ['A real deadline', 'A launch date such as admissions or a trade show lets the developer plan stages backwards from that date.'],
        ['A budget range', 'A range is not a commitment. It tells the developer whether to suggest a ready-made tool or custom software.'],
      ]} faqs={[
        ['What happens to my brief?', 'We email it to you as a clean document you can forward to any developer. If you want our fixed price for it too, reply to that email and we answer within 24 hours. We never share your brief with anyone else.'],
        ['What if I cannot answer a question?', 'Leave it blank or write "not sure". A good developer helps you decide. Unclear answers are normal, and the brief still saves time on the first call.'],
      ]} />
    </>
  );
}

/* ---------------- Free website checker (Google PageSpeed Insights) ---------------- */

const grade = (n) => (n >= 90 ? 'good' : n >= 50 ? 'ok' : 'bad');

export function WebsiteChecker() {
  const [url, setUrl] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const run = async (e) => {
    e.preventDefault();
    let u = url.trim(); if (!u) return; if (!/^https?:\/\//.test(u)) u = 'https://' + u;
    setBusy(true); setErr(''); setRes(null);
    try {
      const cats = ['performance', 'accessibility', 'seo', 'best-practices'].map((c) => `&category=${c}`).join('');
      const r = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(u)}&strategy=mobile${cats}`);
      const j = await r.json();
      if (!j.lighthouseResult) throw new Error(j.error?.message || 'Could not check that address.');
      const c = j.lighthouseResult.categories, a = j.lighthouseResult.audits;
      setRes({ url: u, scores: [['Speed', c.performance?.score], ['Mobile and accessibility', c.accessibility?.score], ['SEO basics', c.seo?.score], ['Best practices', c['best-practices']?.score]].map(([l, v]) => [l, Math.round((v || 0) * 100)]),
        metrics: [['Largest content shows', a['largest-contentful-paint']?.displayValue], ['Layout shift', a['cumulative-layout-shift']?.displayValue], ['Total blocking time', a['total-blocking-time']?.displayValue], ['Page weight', a['total-byte-weight']?.displayValue]] });
    } catch (x) { setErr(x.message || 'Could not check that address. Please try again.'); }
    setBusy(false);
  };
  const faqs = [
    ['Where do the scores come from?', 'From Google PageSpeed Insights, the same Lighthouse test Google uses, run on a simulated mid-range phone. Scores can move a few points between runs, so look at the overall picture, not one number.'],
    ['What is a good score?', '90 to 100 is good, 50 to 89 needs work and below 50 is poor. Speed matters most on phones, where most visitors arrive and where slow pages lose them.'],
    ['What does the full review include?', 'A person checks your site by hand: speed, mobile layout, broken links, security headers, SEO titles and structured data, and how easy it is to contact you. You get a short written list of fixes in priority order, free, by email.'],
  ];
  return (
    <>
      <Seo title="Free Website Checker: Speed, Mobile and SEO Score" description="Enter your website and get a free score for speed, mobile use and SEO basics in under a minute. Then request a free full review by email." schema={faqLd(faqs)} trail={[['Free tools', '/tools']]} crumb="Website checker" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-12 pt-40 lg:pt-48">
          <p className="eyebrow">Free tool</p>
          <h1 className="h1 max-w-3xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">How fast and mobile-friendly is your website?</h1>
          <p className="lead mt-5 max-w-2xl">Enter your address for a simple score in under a minute, measured on a phone.</p>
          <form onSubmit={run} className="mt-8 flex max-w-2xl flex-wrap gap-2"><input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourwebsite.com" aria-label="Website address" className="field-x !h-12 min-w-0 flex-1" /><button disabled={busy} className="h-12 rounded-full bg-brand-500 px-6 text-white disabled:opacity-70">{busy ? 'Checking… up to 40s' : 'Check my site'}</button></form>
          {err && <p className="mt-3 text-sm text-rose-600" role="alert">{err}</p>}
        </div>
      </section>
      {res && (
        <section className="section pt-2">
          <div className="shell">
            <p className="text-sm text-slate">Results for {res.url} (mobile)</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{res.scores.map(([l, v]) => <div key={l} className={`score-card is-${grade(v)}`}><p className="text-5xl tabular-nums tracking-tight">{v}</p><p className="mt-2 text-sm">{l}</p></div>)}</div>
            <div className="mt-6 grid gap-2 text-sm text-slate sm:grid-cols-2 lg:grid-cols-4">{res.metrics.filter(([, v]) => v).map(([l, v]) => <p key={l}>{l}: <span className="text-ink">{v}</span></p>)}</div>
            <div className="card-x mt-10 max-w-3xl"><h2 className="text-xl tracking-tight text-ink">Get a free full review by email</h2><p className="mt-2 text-[15px] text-slate">A person checks your site by hand and sends a short list of fixes in priority order.</p>
              <LeadForm source="website-checker" service="Website review" fields={[]} extra={{ extra: { Website: res.url, Scores: res.scores.map(([l, v]) => `${l} ${v}`).join(', ') } }} cta="Send me the full review" className="mt-5" /></div>
          </div>
        </section>
      )}
      <Guide title="What the scores mean for your business" intro="Most visitors arrive on a phone, often on a slow connection. If the main content takes more than about 2.5 seconds to appear, many leave before they read a word, and Google uses the same speed signals when it ranks pages. The checker measures your site the way Google does, on a simulated mid-range phone." points={[
        ['Speed', 'How fast the main content appears and the page responds. Heavy images, sliders and too many plugins are the usual causes of a low score.'],
        ['Mobile and accessibility', 'Whether text is readable, buttons are easy to tap and the page works with screen readers. Low scores lose customers and can create legal risk.'],
        ['SEO basics', 'Page titles, descriptions, crawlable links and mobile-friendly layout: the technical basics Google needs before your content can rank.'],
        ['Best practices', 'Security and code health, such as HTTPS, safe scripts and no console errors. Problems here often point to an outdated theme or plugin.'],
      ]} faqs={faqs} />
    </>
  );
}

/* ---------------- Free sample shop with Velo AI ---------------- */

export function FreeShopPage() {
  const velo = PRODUCTS.find((p) => p.slug === 'velo-ai');
  const faqs = [
    ['Is the sample shop really free?', 'Yes. Velo AI is our own product. Describe your shop by voice or text and it builds a sample store with products, bKash checkout and a QR code. There is no card needed to try it.'],
    ['What can a custom store do that the sample cannot?', 'Your own domain and design, unlimited products and categories, card and local payments, stock and order management, delivery zones, SEO, and integrations with your accounting or courier tools. That is our custom e-commerce service, from $1,599.'],
    ['Can I move from the sample to a custom store later?', 'Yes. Send us the sample shop link and we use it as the starting brief: your products and categories are already described, which makes the quote faster.'],
  ];
  return (
    <>
      <Seo title="Free Online Shop Builder: Create a Sample Shop with AI" description="Describe your shop by voice or text and Velo AI builds a free sample online shop with products and bKash checkout. Upgrade to a custom store from $1,599." schema={faqLd(faqs)} trail={[['Free tools', '/tools']]} crumb="Free shop builder" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-14 pt-40 lg:pt-48">
          <p className="eyebrow">Free · Velo AI</p>
          <h1 className="h1 max-w-3xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">Create a sample online shop, free, in under a minute.</h1>
          <p className="lead mt-5 max-w-2xl">{velo?.text}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Btn href={velo?.url} arrow className="h-12 px-7 text-base">Create my free sample shop</Btn><Btn to="/solutions/ecommerce-development" variant="ghost" className="h-12 px-7 text-base">Custom store from $1,599</Btn></div>
          <div className="mt-8 flex flex-wrap gap-2">{velo?.features.map((f) => <span key={f} className="rounded-full border bg-white px-3 py-1 text-sm text-slate">{f}</span>)}</div>
        </div>
      </section>
      <section className="section pt-4">
        <div className="shell grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
          {[['1. Describe it', 'Say or type what you sell, in Bangla, Banglish or English.'], ['2. Get a sample shop', 'Velo builds products, prices and a bKash checkout with a QR code.'], ['3. Want more?', 'Send us the link for a custom store with your domain, design and every feature you need.']].map(([t, d]) => <div key={t} className="bg-white p-7"><h2 className="text-lg tracking-tight">{t}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
        </div>
      </section>
      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div><h2 className="h3">Ready for a full store?</h2><p className="mt-2 text-[15px] text-slate">Paste your sample shop link and we reply with a fixed price within 24 hours.</p><LeadForm source="velo-upgrade" service="Custom e-commerce (from Velo sample)" fields={['message']} cta="Get my store price" className="mt-6" /></div>
          <FaqList faqs={faqs} />
        </div>
      </section>
    </>
  );
}

/* ---------------- Client portal demo ---------------- */

const DEMO = {
  tasks: [['Design: student dashboard', 'Done'], ['Course builder', 'Done'], ['Stripe checkout', 'In progress'], ['Exams and auto-grading', 'In progress'], ['Certificates', 'Next'], ['Launch checklist', 'Next']],
  files: [['Proposal and scope.pdf', 'Week 1'], ['Prototype (Figma link)', 'Week 2'], ['Staging site link', 'Week 3'], ['Weekly report 4.pdf', 'Week 4']],
  invoices: [['30% to start', 'Paid'], ['40% midway', 'Due on approval of staging build'], ['30% at launch', 'Not yet due']],
};

export function PortalDemo() {
  const [tab, setTab] = useState('tasks');
  const done = DEMO.tasks.filter((t) => t[1] === 'Done').length;
  return (
    <>
      <Seo title="Client Portal Demo: Track Tasks, Files and Invoices" description="See how you track a project with Nexolio IT: tasks, files, invoices, weekly reports and a live staging link, all in one place. Interactive demo." crumb="Client portal demo" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-10 pt-40 lg:pt-48"><p className="eyebrow">Demo · sample project</p><h1 className="h1 max-w-3xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">See exactly how you will track your project.</h1><p className="lead mt-5 max-w-2xl">Working with a remote team should never feel like a black box. Every client gets a shared space with tasks, files, invoices and a weekly report. Click around this sample.</p></div>
      </section>
      <section className="section pt-2">
        <div className="shell">
          <div className="portal">
            <div className="portal-side"><p className="text-sm text-white">Sample LMS project</p><p className="text-xs text-white/50">Week 4 of 8</p><div className="quiz-bar mt-4 !bg-white/10"><span style={{ width: `${(done / DEMO.tasks.length) * 100}%` }} /></div><p className="mt-2 text-xs text-white/60">{Math.round((done / DEMO.tasks.length) * 100)}% of tasks done</p>
              {['tasks', 'files', 'invoices'].map((t) => <button key={t} type="button" onClick={() => setTab(t)} className={`portal-tab ${tab === t ? 'is-on' : ''}`}>{t[0].toUpperCase() + t.slice(1)}</button>)}</div>
            <div className="portal-main">
              {tab === 'tasks' && DEMO.tasks.map(([t, s]) => <div key={t} className="portal-row"><span>{t}</span><span className={`portal-pill is-${s.split(' ')[0].toLowerCase()}`}>{s}</span></div>)}
              {tab === 'files' && DEMO.files.map(([t, s]) => <div key={t} className="portal-row"><span>{t}</span><span className="text-sm text-slate">{s}</span></div>)}
              {tab === 'invoices' && DEMO.invoices.map(([t, s]) => <div key={t} className="portal-row"><span>{t}</span><span className="text-sm text-slate">{s}</span></div>)}
              <p className="mt-6 text-xs text-slate">Sample data for illustration. Your portal shows your own project.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section border-t bg-mist"><div className="shell grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">{[['Weekly report', 'Every week: what was done, what is next, any risks.'], ['Live staging link', 'Click through the real software from week 3.'], ['Payments by milestone', PAYMENT.map((p) => p[0]).join(' · ') + ', on approved work only.'], ['Support after launch', SUPPORT.bug]].map(([t, d]) => <div key={t} className="bg-white p-7"><h2 className="text-lg tracking-tight">{t}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}</div></section>
      <Guide title="How a project runs, week by week" intro="Every project starts with a written fixed-price proposal. After the first payment you get access to your shared space, and from then on you always know what was done this week, what comes next and what you will pay and when. Nothing is billed for work you have not seen." points={[
        ['Week 1: plan', 'Scope, pages and features are confirmed in writing, and a timeline with dates goes into the portal.'],
        ['Weeks 2 to 3: design', 'You review clickable designs and comment directly on them before any code is written.'],
        ['Build and test', 'From week 3 a live staging link lets you click through the real software while it is being built.'],
        ['Launch and care', 'We launch, hand over the code and every account, and fix bugs free for 30 days.'],
      ]} faqs={[
        ['What tools do you use for the portal?', 'A shared project board for tasks, a shared folder for files and reports, and invoices by email with a link to pay. If your company already uses Trello, Jira, Asana, Notion or Slack, we work inside your tools instead.'],
        ['How often will I hear from you?', 'You get a written report every week and can message the team on WhatsApp or email on working days. Larger projects also get a short video call each week.'],
      ]} />
    </>
  );
}

/* ---------------- What we're building ---------------- */

// Add a new entry at the top each week. Only share client work with the client's permission.
export const LOG = [
  { date: '2026-12-28', title: 'Free cost calculators and planning tools for buyers', text: 'Launched twelve free cost calculators, requirement checklists, a project brief builder and a website checker on nexolioit.com.', to: '/tools' },
  { date: '2026-12-28', title: "Case studies for Al's Night Club, MyPower and more", text: 'Published case studies for five recent builds, with screenshots and our exact role on each.', to: '/work' },
];

export function BuildingLog() {
  return (
    <>
      <Seo title="What We're Building: Weekly Progress and Launches" description="Weekly progress, screenshots and launches from the Nexolio IT studio in Dhaka, shared with client permission." crumb="What we're building" />
      <section className="hero hero-sm grid-lines relative overflow-hidden"><div className="shell relative pb-10 pt-40 lg:pt-48"><p className="eyebrow">Studio log</p><h1 className="h1 max-w-3xl">What we're building.</h1><p className="lead mt-5 max-w-2xl">Progress, launches and screenshots from the studio, updated weekly. Client work appears only with the client's permission.</p></div></section>
      <section className="section pt-2"><div className="shell max-w-3xl"><p className="mb-10 text-[16px] leading-8 text-slate">We are a small studio in Mirpur, Dhaka, building websites, online schools, stores and custom software for clients in the USA, UK, Canada, Australia and Bangladesh. This log is the honest record of what leaves our desks: new case studies, product updates, free tools and what we learned along the way. Want to see your project here next? <Link to="/contact" className="text-brand-600 underline underline-offset-2">Tell us about it</Link>.</p><ol className="log">{LOG.map((l) => <li key={l.title}><time className="mono text-xs text-brand-600" dateTime={l.date}>{new Date(l.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time><h2 className="mt-1 text-xl tracking-tight text-ink">{l.title}</h2><p className="mt-2 text-[15px] leading-7 text-slate">{l.text}</p>{l.to && <Link to={l.to} className="link-x mt-2 text-sm">See it <Icon className="fa-solid fa-arrow-right arrow" /></Link>}</li>)}</ol></div></section>
    </>
  );
}

/* ---------------- Client questions ---------------- */

export function QuestionsPage() {
  const groups = [
    ['Price and payment', [...BUYER_FAQS.slice(4), ['How do you price projects?', 'Every project gets a fixed price from our public price list: a base price for the core scope plus listed prices for each feature. You see the breakdown in writing before you pay anything.'], ['What are the payment stages?', PAYMENT.map(([p, t, d]) => `${p} ${t.toLowerCase()}: ${d}`).join(' ')]]],
    ['Working together', FAQS.map((f) => [f.q, f.a])],
    ['Hosting, security and support', BUYER_FAQS.slice(0, 4)],
  ];
  const all = groups.flatMap(([, f]) => f);
  return (
    <>
      <Seo title="Client Questions: What Buyers Ask Us on Calls" description="Straight answers to the questions buyers ask us on calls and WhatsApp: price, payment, time zones, hosting, security, support and code ownership." schema={faqLd(all)} crumb="Client questions" />
      <section className="hero hero-sm grid-lines relative overflow-hidden"><div className="shell relative pb-10 pt-40 lg:pt-48"><p className="eyebrow">Client questions</p><h1 className="h1 max-w-3xl">Every question buyers ask us, answered.</h1><p className="lead mt-5 max-w-2xl">Collected from real calls and WhatsApp chats. Missing yours? <a href={waHref('Hi, I have a question before hiring you.')} target="_blank" rel="noopener" className="text-brand-600 underline underline-offset-2">Ask us</a>.</p></div></section>
      {groups.map(([h, f]) => <section key={h} className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.6fr]"><h2 className="h3">{h}</h2><FaqList faqs={f} /></div></section>)}
    </>
  );
}

/* ---------------- Bangla page for local clients ---------------- */

// টাকায় দাম: USD মূল্য তালিকা থেকে আনুমানিক রূপান্তর। স্থানীয় বাজার অনুযায়ী এখানে বদলান।
const BDT = 122;
const tk = (usdN) => '৳' + (Math.round((usdN * BDT) / 1000) * 1000).toLocaleString('en-IN');

export function BanglaPage() {
  const items = [
    ['ব্যবসার ওয়েবসাইট', 'দ্রুত, মোবাইলে সুন্দর, গুগলে খুঁজে পাওয়া যায় এমন ওয়েবসাইট। বাংলা ও ইংরেজি দুই ভাষায়।', 1199, '/solutions/website-development'],
    ['বিকাশ পেমেন্টসহ অনলাইন শপ', 'বিকাশ, নগদ, কার্ড ও ক্যাশ অন ডেলিভারি। অর্ডার, স্টক আর ডেলিভারি এক জায়গায়।', 1599, '/solutions/ecommerce-development'],
    ['স্কুল ও কোচিং সফটওয়্যার', 'ভর্তি, বেতন আদায়, হাজিরা, পরীক্ষা ও ফলাফল, অভিভাবকের জন্য আলাদা লগইন।', 3999, '/solutions/lms-development'],
    ['ব্যবসা পরিচালনার সফটওয়্যার', 'স্টক, বিক্রি, হিসাব আর কর্মীদের তথ্য এক সফটওয়্যারে, একাধিক শাখার জন্যও।', 7999, '/solutions/erp-development'],
  ];
  const faqs = [
    ['আপনাদের অফিসে কি দেখা করা যায়?', `হ্যাঁ। আমাদের স্টুডিও ${SITE.address}। আগে থেকে সময় ঠিক করে নিন, আমরা সামনাসামনি বসে আপনার প্রজেক্ট নিয়ে কথা বলব।`],
    ['টাকা কীভাবে দিতে হয়?', 'তিন ধাপে: কাজ শুরুতে ৩০%, মাঝপথে কাজ দেখে ৪০% এবং লঞ্চের সময় ৩০%। বিকাশ, ব্যাংক ট্রান্সফার বা কার্ডে দেওয়া যায়।'],
    ['সোর্স কোড কি আমার থাকবে?', 'হ্যাঁ। শেষ পেমেন্টের পর পুরো সোর্স কোড, ডিজাইন আর সব অ্যাকাউন্ট আপনার নামে হস্তান্তর করা হয়।'],
    ['লঞ্চের পরে সাপোর্ট পাব?', 'লঞ্চের পর ৩০ দিন বিনা খরচে বাগ ঠিক করে দিই। এরপর চাইলে মাসিক রক্ষণাবেক্ষণ প্ল্যান নিতে পারেন।'],
  ];
  return (
    <div lang="bn">
      <Seo title="বাংলাদেশে ওয়েবসাইট ও সফটওয়্যার তৈরি | Nexolio IT" description="ঢাকার মিরপুরে আমাদের স্টুডিও। ব্যবসার ওয়েবসাইট, বিকাশসহ অনলাইন শপ, স্কুল ও কোচিং সফটওয়্যার। নির্দিষ্ট দামে, ২৪ ঘণ্টায় কোটেশন।" schema={faqLd(faqs)} crumb="বাংলা" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-14 pt-40 lg:pt-48">
          <p className="eyebrow">বাংলাদেশের ব্যবসার জন্য</p>
          <h1 className="h1 max-w-4xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">ওয়েবসাইট, অনলাইন শপ আর স্কুল সফটওয়্যার, ঢাকায় বসেই।</h1>
          <p className="lead mt-5 max-w-2xl">আমেরিকা, কানাডা আর অস্ট্রেলিয়ার ক্লায়েন্টদের জন্য যে মানের কাজ করি, সেই একই দল এখন আপনার ব্যবসার জন্য। মিরপুর ১২-তে আমাদের অফিসে এসে সরাসরি কথা বলুন।</p>
          <div className="mt-8 flex flex-wrap gap-3"><Btn href="#start" arrow className="h-12 px-7 text-base">২৪ ঘণ্টায় দাম জানুন</Btn><Btn href={waHref('আসসালামু আলাইকুম, আমি একটি ওয়েবসাইট/সফটওয়্যার বানাতে চাই।')} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> হোয়াটসঅ্যাপে লিখুন</Btn></div>
        </div>
      </section>
      <section className="section pt-4">
        <div className="shell grid gap-5 md:grid-cols-2">
          {items.map(([t, d, p, to]) => <div key={t} className="card-x"><h2 className="text-xl tracking-tight">{t}</h2><p className="mt-2 text-[15px] leading-7 text-slate">{d}</p><p className="mt-4 text-ink">শুরু {tk(p)} থেকে</p><Link to={to} className="link-x mt-3 text-sm">বিস্তারিত (ইংরেজিতে) <Icon className="fa-solid fa-arrow-right arrow" /></Link></div>)}
        </div>
      </section>
      <FeaturedCase slug="mypower" title="বাংলাদেশের একটি প্রজেক্ট: MyPower" />
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><h2 className="h3">সাধারণ প্রশ্ন</h2><FaqList faqs={faqs} /></div></section>
      <section className="section border-t bg-mist" id="start"><div className="shell max-w-3xl"><div className="card-x"><h2 className="h3">আপনার প্রজেক্ট সম্পর্কে লিখুন</h2><p className="mt-2 text-[15px] text-slate">নাম, ইমেইল আর এক লাইনে কী বানাতে চান। ২৪ ঘণ্টার মধ্যে নির্দিষ্ট দাম জানাব।</p><LeadForm source="bangla" service="Bangladesh project" cta="দাম জানতে চাই" className="mt-6" narrow /></div></div></section>
    </div>
  );
}

/* ---------------- One-page PDF per service ---------------- */

export function OnePager() {
  const q = useSearchParams()[0].get('s') || '';
  const [slug, setSlug] = useState(null);
  useEffect(() => setSlug(q), [q]); // read the query after hydration (the page is prerendered without it)
  if (slug === null) return <div className="min-h-screen" />;
  const s = SOLUTIONS.find((x) => x.slug === slug) || SOLUTIONS[0];
  const svc = SERVICES.find((x) => x.sol === s.slug);
  return (
    <div className="one-pager">
      <Seo title={`${s.name}: One-Page Summary`} noindex crumb="One-pager" />
      <header><img src="/images/logo-light.png" alt="Nexolio IT" height="36" /><span>nexolioit.com · {SITE.email} · WhatsApp {SITE.phone}</span></header>
      <h1>{s.h1}</h1>
      <p className="op-lead">{s.lead}</p>
      {svc && <p className="op-price">From {usd(svc.base)} · about {Math.ceil(svc.weeks)} weeks · fixed price, you own the code</p>}
      <div className="op-cols">
        <div><h2>What we build</h2><ul>{s.builds.slice(0, 6).map(([t]) => <li key={t}>{t}</li>)}</ul></div>
        <div><h2>Why Nexolio IT</h2><ul>{s.why.map((w) => <li key={w}>{w}</li>)}</ul></div>
      </div>
      <h2>Payment stages</h2><p>{PAYMENT.map(([p, t]) => `${p} ${t.toLowerCase()}`).join(' · ')}. {SUPPORT.bug}</p>
      <h2>Next step</h2><p>Free 30-minute call, then a written fixed-price proposal within 24 hours: {SITE.url}/solutions/{s.slug}</p>
      <footer>Nexolio IT · {SITE.address}</footer>
    </div>
  );
}
