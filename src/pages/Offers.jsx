import { Link, useLocation } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Head, Btn } from '@/components/Ui';
import LeadForm from '@/components/LeadForm';
import { FaqList, faqLd, Paras, PostList } from '@/components/Blocks';
import { FeaturedCase, NdaNote, ReviewAside, seedOf } from '@/components/Sales';
import { PaymentAndSupport } from '@/components/ServicePricing';
import { SOLUTIONS } from '@/data/solutions';
import { POSTS } from '@/data/blog';
import { SITE } from '@/data/site';
import { waHref, lower } from '@/lib/wa';
import SLUGS from '@/data/route-slugs.json';
import { usePageData } from '@/data/pageData';

export const OFFERS = SLUGS.offers;
const INTEGRATIONS = SLUGS.integrations;
const BUDGETS = SLUGS.budgets;

// Loads this page's own JSON, then renders the page (or 404).
const withData = (kind, slugOf, Page) => function Loaded() {
  const slug = slugOf(useLocation().pathname);
  const { data, ready } = usePageData(kind, slug);
  if (!ready) return <div className="min-h-screen" />;
  return data ? <Page d={data} /> : <NotFound />;
};
const rootSlug = (p) => p.replace(/^\/|\/$/g, '');
const ORG = { '@id': `${SITE.url}/#org` };

export const OfferPage = withData('offer', rootSlug, Offer);
function Offer({ d: o }) {
  const sol = SOLUTIONS.find((s) => s.slug === o.sol);
  const posts = (o.related || []).map((r) => POSTS.find((p) => p.slug === r)).filter(Boolean);
  const more = POSTS.filter((p) => p.sol === o.sol && !posts.includes(p)).slice(0, 3 - Math.min(3, posts.length));
  const siblings = OFFERS.filter((x) => x.slug !== o.slug && x.sol === o.sol).slice(0, 6);
  const num = +(o.price.match(/\$([\d,]+)/)?.[1] || '').replace(/,/g, '') || null;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: o.h1, serviceType: sol?.name, description: o.description, url: `${SITE.url}/${o.slug}`, provider: ORG, ...(num ? { offers: { '@type': 'Offer', price: num, priceCurrency: 'USD', description: o.price } } : {}) },
    faqLd(o.faqs),
  ] };
  return (
    <>
      <PageHero seo={{ title: o.title, description: o.description, schema, trail: [['Services', '/solutions']], crumb: o.eyebrow || o.h1 }} eyebrow={o.eyebrow} title={o.h1} lead={o.lead}>
        <p className="hero-price w-full"><span className="text-ink">{o.price}</span> <span className="text-slate">· {o.priceNote}</span></p>
        <Btn href="#start" arrow className="h-12 px-7 text-base">{o.cta}</Btn>
        <Btn href={waHref(`Hi, I'm interested in: ${o.h1.replace(/[.?!]$/, '')}.`)} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </PageHero>

      <section className="section pt-4">
        <div className="shell">
          <Head eyebrow="Sound familiar?" title="When this is the right fit." />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-2">
            {o.signs.map(([t, d]) => <div key={t} className="bg-white p-7"><h3 className="text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
          </div>
        </div>
      </section>

      {o.project && <FeaturedCase slug={o.project} title="Related work we have shipped" />}

      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div><h2 className="h3">What you get</h2><ul className="mt-6 grid gap-3">{o.includes.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-6 text-ink"><Icon className="fa-solid fa-plus mt-1.5 text-[10px] text-brand-500" />{x}</li>)}</ul></div>
          <div><h2 className="h3">How it works</h2><ol className="mt-6 grid gap-5">{o.steps.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="mono text-xs text-brand-500">0{i + 1}</span><span><span className="block text-[16px] text-ink">{t}</span><span className="text-[15px] leading-6 text-slate">{d}</span></span></li>)}</ol></div>
        </div>
        {o.table && (
          <div className="shell mt-12 overflow-x-auto"><table className="tool-table"><thead><tr><th>Role</th><th>Monthly</th><th>Skills</th></tr></thead><tbody>{o.table.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
        )}
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-n max-w-none"><h2 className="h3">What to know before you start</h2><Paras items={o.body} className="mt-5 text-[16px] leading-8 text-slate" /></div>
          <aside className="grid content-start gap-6">
            <ReviewAside seed={seedOf(o.slug)} />
            {sol && <Link to={`/solutions/${sol.slug}`} className="check-cta"><span className="eyebrow !mb-1">Full service</span><span className="block text-lg text-ink">{sol.name}</span><span className="mt-1 block text-sm text-slate">{sol.lead}</span></Link>}
          </aside>
        </div>
      </section>

      <section className="section border-t bg-mist"><div className="shell"><PaymentAndSupport /></div></section>
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={o.faqs} /></div></section>

      <section className="section border-t bg-mist" id="start">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="card-x"><h2 className="h3">{o.cta}</h2><p className="mt-2 text-[15px] text-slate">Name, email and a sentence about your situation. A senior engineer replies within 24 hours.</p><LeadForm source={`offer-${o.slug}`.slice(0, 60)} service={o.h1} cta={o.cta} className="mt-6" narrow /><NdaNote className="mt-5" /></div>
          <div className="grid content-start gap-6">
            {siblings.length > 0 && <div className="card-x"><p className="eyebrow">Related offers</p><ul className="grid gap-2">{siblings.map((x) => <li key={x.slug}><Link to={`/${x.slug}`} className="link-x text-[15px]">{x.h1} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>)}</ul></div>}
          </div>
        </div>
      </section>
      {[...posts, ...more].length > 0 && <section className="section border-t"><div className="shell"><Head eyebrow="Read next" title="Guides on this topic" /><PostList posts={[...posts, ...more].slice(0, 3)} className="mt-10" /></div></section>}
    </>
  );
}

export const BudgetPage = withData('budget', rootSlug, Budget);
function Budget({ d: b }) {
  const usd = '$' + b.budget.toLocaleString('en-US');
  const schema = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: b.h1, description: b.description, author: { '@type': 'Person', name: 'Mahin Nur', '@id': `${SITE.url}/authors/mahin-nur#person` }, publisher: ORG, dateModified: '2026-12-28' }, faqLd(b.faqs)] };
  return (
    <>
      <PageHero seo={{ title: b.title, description: b.description, schema, trail: [['Free tools', '/tools']], crumb: `Budget: ${usd}` }} eyebrow={`Budget: ${usd}`} title={b.h1} lead={b.lead}>
        <Btn href="#start" arrow className="h-12 px-7 text-base">Get my fixed price</Btn>
        <Btn to="/tools" variant="ghost" className="h-12 px-7 text-base">Free cost calculators</Btn>
      </PageHero>
      <section className="section pt-4"><div className="shell max-w-4xl"><div className="short-answer"><p className="eyebrow">Short answer</p><p className="text-[17px] leading-8 text-ink">{b.short}</p></div></div></section>
      <section className="section pt-0">
        <div className="shell grid gap-5 md:grid-cols-2">
          {b.options.map((x) => (
            <div key={x.name} className="card-x">
              <h2 className="text-xl tracking-tight">{x.name}</h2>
              <p className="mt-2 text-2xl tracking-tight text-ink">{x.price} <span className="text-sm text-slate">· {x.weeks}</span></p>
              <p className="mt-1 text-sm text-slate">{x.math}</p>
              <ul className="mt-4 grid gap-2">{x.features.map((f) => <li key={f} className="flex gap-2.5 text-sm text-ink"><Icon className="fa-solid fa-plus mt-1.5 text-[9px] text-brand-500" />{f}</li>)}</ul>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {x.sol && <Link to={`/solutions/${x.sol}`} className="link-x">See the service <Icon className="fa-solid fa-arrow-right arrow" /></Link>}
                {x.example && <Link to={`/work/${x.example}`} className="link-x">Example project <Icon className="fa-solid fa-arrow-right arrow" /></Link>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div><h2 className="h3">What does not fit in {usd}</h2><ul className="mt-6 grid gap-3">{b.notPossible.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-6 text-slate"><Icon className="fa-solid fa-minus mt-1.5 text-[10px] text-rose-400" />{x}</li>)}</ul></div>
          <div><h2 className="h3">How to get more for your budget</h2><ul className="mt-6 grid gap-4">{b.tips.map(([t, d]) => <li key={t}><span className="block text-ink">{t}</span><span className="text-[15px] leading-6 text-slate">{d}</span></li>)}</ul></div>
        </div>
      </section>
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={b.faqs} /></div></section>
      <section className="section border-t bg-mist" id="start"><div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]"><div className="card-x"><h2 className="h3">Tell us your budget and goal</h2><LeadForm source="budget-page" service={`Budget ${usd}`} extra={{ budget: usd }} cta="Get my fixed price" className="mt-6" narrow /></div><div className="grid content-start gap-4">{BUDGETS.filter((x) => x.slug !== b.slug).map((x) => <Link key={x.slug} to={`/${x.slug}`} className="card-x link-x">{x.h1} <Icon className="fa-solid fa-arrow-right arrow" /></Link>)}</div></div></section>
    </>
  );
}

export const A11yPage = withData('a11y', rootSlug, A11y);
function A11y({ d: a }) {
  const schema = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Service', name: a.h1, serviceType: 'Web accessibility audit and remediation', description: a.description, url: `${SITE.url}/${a.slug}`, provider: ORG, offers: { '@type': 'Offer', price: 399, priceCurrency: 'USD' } }, faqLd(a.faqs)] };
  return (
    <>
      <PageHero seo={{ title: a.title, description: a.description, schema, trail: [['Services', '/solutions']], crumb: 'Accessibility check' }} eyebrow="Accessibility" title={a.h1} lead={a.lead}>
        <p className="hero-price w-full"><span className="text-ink">{a.price}</span></p>
        <Btn href="#start" arrow className="h-12 px-7 text-base">Book an accessibility check</Btn>
      </PageHero>
      <section className="section pt-4"><div className="shell grid gap-5 md:grid-cols-3">{a.packages.map(([n, p, d]) => <div key={n} className="card-x"><p className="text-sm text-slate">{n}</p><p className="mt-2 text-3xl tracking-tight text-ink">{p}</p><p className="mt-3 text-[15px] leading-6 text-slate">{d}</p></div>)}</div></section>
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]"><div className="prose-n max-w-none"><h2 className="h3">Why it matters now</h2><Paras items={a.why} className="mt-5 text-[16px] leading-8 text-slate" /></div><div className="card-x self-start"><p className="eyebrow">What we test</p><ul className="grid gap-2.5">{a.checks.map((x) => <li key={x} className="flex gap-3 text-[15px] text-ink"><Icon className="fa-solid fa-plus mt-1.5 text-[10px] text-brand-500" />{x}</li>)}</ul></div></div></section>
      <section className="section border-t bg-mist"><div className="shell"><Head eyebrow="How it works" title="Check, fix, re-test." /><div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">{a.steps.map(([t, d], i) => <div key={t} className="bg-white p-7"><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}</div></div></section>
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={a.faqs} /></div></section>
      <section className="section border-t bg-mist" id="start"><div className="shell max-w-3xl"><div className="card-x"><h2 className="h3">Book an accessibility check</h2><p className="mt-2 text-[15px] text-slate">Send your website address. We reply within 24 hours with a fixed price and a date.</p><LeadForm source="accessibility-check" service="Accessibility check" cta="Book my check" className="mt-6" narrow /></div></div></section>
    </>
  );
}

export const IntegrationPage = withData('integration', (p) => p.replace(/^\/integrations\/|\/$/g, ''), Integration);
function Integration({ d: g }) {
  const sol = SOLUTIONS.find((s) => s.slug === g.sol);
  const near = INTEGRATIONS.filter((x) => x.slug !== g.slug).slice(0, 15);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: g.h1, serviceType: `${g.name} integration`, areaServed: { '@type': 'Country', name: g.country }, description: g.description, url: `${SITE.url}/integrations/${g.slug}`, provider: ORG, offers: { '@type': 'Offer', price: g.price, priceCurrency: 'USD' } },
    faqLd(g.faqs),
  ] };
  return (
    <>
      <PageHero seo={{ title: g.title, description: g.description, schema, trail: [['Integrations', '/integrations']], crumb: g.name }} eyebrow={`${g.name} · ${g.country}`} title={g.h1} lead={g.lead}>
        <p className="hero-price w-full"><span className="text-ink">From ${Number(g.price).toLocaleString('en-US')}</span> <span className="text-slate">· added to a new or existing site, store or app</span></p>
        <Btn href="#start" arrow className="h-12 px-7 text-base">Get my {g.name} price</Btn>
        <Btn href={waHref(`Hi, I need ${g.name} integration.`)} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </PageHero>
      <section className="section pt-4"><div className="shell max-w-4xl"><div className="short-answer"><p className="eyebrow">What is {g.name}?</p><p className="text-[17px] leading-8 text-ink">{g.what}</p></div></div></section>
      <section className="section pt-0"><div className="shell"><Head eyebrow="What we build" title={`A complete ${g.name} integration.`} /><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{g.features.map(([t, d]) => <div key={t} className="card-x"><h3 className="text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}</div></div></section>
      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div><h2 className="h3">How we set it up</h2><ol className="mt-6 grid gap-5">{g.steps.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="mono text-xs text-brand-500">0{i + 1}</span><span><span className="block text-ink">{t}</span><span className="text-[15px] leading-6 text-slate">{d}</span></span></li>)}</ol></div>
          <div><h2 className="h3">Mistakes we fix most often</h2><ul className="mt-6 grid gap-4">{g.pitfalls.map(([t, d]) => <li key={t}><span className="block text-ink">{t}</span><span className="text-[15px] leading-6 text-slate">{d}</span></li>)}</ul></div>
        </div>
      </section>
      <section className="section border-t"><div className="shell max-w-4xl prose-n"><h2 className="h3">Doing it right</h2><Paras items={g.body} className="mt-5 text-[16px] leading-8 text-slate" />{sol && <p className="mt-5 text-[16px] leading-8 text-slate">Need the whole store or app as well? See our <Link to={`/solutions/${sol.slug}`} className="text-brand-600 underline underline-offset-2">{lower(sol.name)}</Link> service.</p>}</div></section>
      <section className="section border-t bg-mist"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={g.faqs} /></div></section>
      <section className="section border-t" id="start"><div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]"><div className="card-x"><h2 className="h3">Get my {g.name} price</h2><LeadForm source="integration" service={`${g.name} integration (${g.country})`} cta={`Get my ${g.name} price`} className="mt-6" narrow /></div><div className="card-x self-start"><p className="eyebrow">Other integrations</p><ul className="grid gap-2">{near.map((x) => <li key={x.slug}><Link to={`/integrations/${x.slug}`} className="link-x text-[15px]">{x.name} · {x.country}</Link></li>)}</ul></div></div></section>
    </>
  );
}

export function IntegrationsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: INTEGRATIONS.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/integrations/${g.slug}`, name: g.h1 })) };
  return (
    <>
      <PageHero seo={{ title: 'Local Payment and Tax Integrations: Paystack, bKash & More', description: 'Paystack, Flutterwave, M-Pesa, bKash, Razorpay, Tabby, ZATCA, Swish, Vipps and more, integrated into your website, store or app at a fixed price.', schema, crumb: 'Integrations' }}
        eyebrow="Integrations" title="Local payments and tools, connected properly." lead="Fixed-price integrations for the payment gateways and systems your customers actually use, added to a new or existing site, store or app." />
      <section className="section pt-4"><div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">{INTEGRATIONS.map((g) => <Link key={g.slug} to={`/integrations/${g.slug}`} className="card-x spot group"><p className="eyebrow">{g.country}</p><h2 className="text-xl tracking-tight">{g.name}</h2><p className="mt-2 line-clamp-3 text-[15px] leading-6 text-slate">{g.lead}</p><p className="mt-4 text-sm text-ink">From ${Number(g.price).toLocaleString('en-US')}</p></Link>)}</div></section>
    </>
  );
}

/** Every fixed-price offer and ready-made product, for the services page. */
export function OfferList() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
      {OFFERS.map((o) => <Link key={o.slug} to={`/${o.slug}`} className="group bg-white p-6 transition hover:bg-mist"><span className="block text-xs text-brand-600">{o.eyebrow}</span><span className="mt-1 block text-[15px] text-ink">{o.h1}</span><span className="mt-1 block text-sm text-slate">{o.price}</span></Link>)}
    </div>
  );
}
