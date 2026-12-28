import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Head } from '@/components/Ui';
import QuickQuote from '@/components/QuickQuote';
import { FaqList, faqLd, PostList } from '@/components/Blocks';
import { Local, Promise } from '@/components/Sales';
import { SERVICES, MODULES, estimate } from '@/data/pricing';
import { TOOLS, HUBS } from '@/data/growth';
import { SOLUTIONS } from '@/data/solutions';
import { POSTS } from '@/data/blog';
import { SITE } from '@/data/site';
import { lower } from '@/lib/wa';

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');

function examples(s) {
  const mods = s.modules;
  return [
    ['Small', s.included, []],
    ['Typical', Math.round(s.included * 1.5), mods.slice(0, 2)],
    ['Large', Math.min(s.max, s.included * 2), mods.slice(0, 4)],
  ].map(([label, units, m]) => ({ label, units, mods: m.map((k) => MODULES[k].name), e: estimate({ service: s.id, units, modules: m }) }));
}

function toolFaqs(t, s, ex) {
  return [
    [`How much does a ${t.short} cost?`, `A ${lower(s.name)} from Nexolio IT starts at ${usd(s.base)} for ${s.included} ${s.unit}. A typical project with two common features lands around ${usd(ex[1].e.low)} to ${usd(ex[1].e.high)}, and a larger build with four features around ${usd(ex[2].e.low)} to ${usd(ex[2].e.high)}. Each extra ${s.unit.replace(/s$/, '')} adds about ${usd(s.unitPrice)}.`],
    ['How accurate is this calculator?', `It uses the same price list we quote from, so most final proposals land inside the range shown. The exact fixed price comes after a free 30-minute call, in writing, within 24 hours. Once you accept it, the price does not change unless you add scope.`],
    [`How long does it take to build a ${t.short}?`, `The base version takes about ${Math.ceil(s.weeks)} weeks. The typical example above takes ${ex[1].e.weeks[0]} to ${ex[1].e.weeks[1]} weeks and the large one ${ex[2].e.weeks[0]} to ${ex[2].e.weeks[1]} weeks, including design, build, testing and launch.`],
    ['How can I lower the cost?', `Launch with the features that bring in money or save time first, and add the rest in a second phase. Use a proven design system instead of fully custom visuals for internal screens, and send your content early. Every feature you move to phase two takes its full price off the first invoice.`],
    ['Are hosting and maintenance included?', `We set up hosting on your own account at launch, so you pay the provider directly, usually $10 to $60 a month for this kind of project. After launch, care plans start at $79 a month for updates, backups and monitoring. Both are optional and you own all the code.`],
  ];
}

function LinkToThis({ t }) {
  const [copied, setCopied] = useState(false);
  const html = `<a href="${SITE.url}/tools/${t.slug}">${t.name}</a> by Nexolio IT`;
  return (
    <div className="card-x">
      <p className="eyebrow">Share this tool</p>
      <p className="text-[15px] text-slate">Writing about {t.short} budgets? Link to this free calculator so your readers can price their own project.</p>
      <code className="mt-4 block overflow-x-auto rounded-[5px] border bg-mist p-3 text-xs text-ink">{html}</code>
      <button type="button" onClick={() => { navigator.clipboard?.writeText(html); setCopied(true); }} className="chip-x mt-3 !py-1.5 text-xs">{copied ? 'Copied' : 'Copy link code'}</button>
    </div>
  );
}

export function ToolPage() {
  const { slug } = useParams();
  const t = TOOLS.find((x) => x.slug === slug);
  if (!t) return <NotFound />;
  const s = SERVICES.find((x) => x.id === t.service);
  const sol = SOLUTIONS.find((x) => x.slug === t.sol);
  const hub = HUBS.find((h) => h.sol === t.sol);
  const ex = examples(s);
  const faqs = toolFaqs(t, s, ex);
  const posts = POSTS.filter((p) => t.match.test(p.slug)).slice(0, 6);
  const url = `${SITE.url}/tools/${t.slug}`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', name: t.name, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, description: t.intro,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, publisher: { '@id': `${SITE.url}/#org` } },
    faqLd(faqs),
  ] };
  return (
    <>
      <PageHero seo={{ title: `${t.name}: Free Instant Estimate (2027)`, description: `Free ${lower(t.name)}: pick features and size, get an instant price range and timeline. ${s.name} from ${usd(s.base)}. Email yourself the quote.`.slice(0, 158), schema, trail: [['Free tools', '/tools']], crumb: t.name }}
        eyebrow="Free tool" title={t.name} lead={t.intro} />

      <section className="section pt-4"><div className="shell"><QuickQuote service={s.id} source="quote-tool" title={`Estimate your ${t.short}`} /></div></section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Head eyebrow="What drives the cost" title={`Five things that move a ${t.short} budget.`} />
            <ul className="mt-8 grid gap-3">{t.drivers.map((d, i) => <li key={d} className="flex gap-3 text-[15px] leading-6 text-ink"><span className="mono text-xs text-brand-500">0{i + 1}</span>{d}</li>)}</ul>
          </div>
          <div className="overflow-x-auto">
            <h2 className="h3">Feature price list</h2>
            <p className="mt-2 text-[15px] text-slate">The base price of {usd(s.base)} includes {s.included} {s.unit}, design, build, testing and launch. Add only what you need:</p>
            <table className="tool-table mt-6">
              <thead><tr><th>Feature</th><th>What it covers</th><th>Price</th><th>Time</th></tr></thead>
              <tbody>
                <tr><td>Extra {s.unit.replace(/s$/, '')}</td><td>Each one beyond the {s.included} included</td><td>{usd(s.unitPrice)}</td><td>{Math.round(s.unitWeeks * 5 * 10) / 10} days</td></tr>
                {s.modules.map((k) => <tr key={k}><td>{MODULES[k].name}</td><td>{MODULES[k].desc}</td><td>{usd(MODULES[k].price)}</td><td>{MODULES[k].weeks} wk</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Worked examples" title={`Three ${t.short} budgets.`} lead="Calculated with the same numbers as the tool above. Use them as a sanity check for quotes you receive." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {ex.map((x) => (
              <div key={x.label} className="card-x">
                <p className="text-sm text-slate">{x.label}</p>
                <p className="mt-2 text-3xl tabular-nums tracking-tight text-ink">{usd(x.e.low)} to {usd(x.e.high)}</p>
                <Local usd={x.e.low} to={x.e.high} className="mt-1 block text-sm text-slate" />
                <p className="mt-1 text-sm text-slate">{x.e.weeks[0]} to {x.e.weeks[1]} weeks</p>
                <ul className="mt-5 grid gap-2 text-sm text-ink"><li>{x.units} {s.unit}</li>{(x.mods.length ? x.mods : ['No add-on features']).map((m) => <li key={m}>{m}</li>)}</ul>
              </div>
            ))}
          </div>
          <Promise className="mt-10" />
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div><h2 className="h3">Questions about {t.short} costs</h2><FaqList faqs={faqs} className="mt-6" /></div>
          <div className="grid content-start gap-6">
            <div className="card-x">
              <p className="eyebrow">Next step</p>
              <p className="text-[15px] text-slate">See what is included, real projects and our process on the <Link to={`/solutions/${t.sol}`} className="text-brand-600 underline underline-offset-2">{lower(sol.name)}</Link> page{hub && <>, or read every article in our <Link to={`/guides/${hub.slug}`} className="text-brand-600 underline underline-offset-2">{hub.name}</Link></>}.</p>
            </div>
            <LinkToThis t={t} />
          </div>
        </div>
      </section>

      {posts.length > 0 && <section className="section border-t bg-mist"><div className="shell"><Head eyebrow="Read next" title={`Guides on ${t.short} costs and planning`} /><PostList posts={posts} className="mt-10" /></div></section>}
      <ToolGrid exclude={t.slug} title="More free cost calculators" />
    </>
  );
}

export function ToolGrid({ exclude, title = 'Free cost calculators' }) {
  return (
    <section className="section border-t">
      <div className="shell">
        <Head eyebrow="Free tools" title={title} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {TOOLS.filter((t) => t.slug !== exclude).map((t) => {
            const s = SERVICES.find((x) => x.id === t.service);
            return (
              <Link key={t.slug} to={`/tools/${t.slug}`} className="group flex items-center gap-4 bg-white p-6 transition hover:bg-mist">
                <span className="icon-box !size-10"><Icon className="fa-solid fa-calculator" /></span>
                <span className="flex-1"><span className="block text-[15px] text-ink">{t.name}</span><span className="text-sm text-slate">From {usd(s.base)}</span></span>
                <Icon className="fa-solid fa-arrow-right text-xs text-slate transition group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ToolsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Free software cost calculators', itemListElement: TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/tools/${t.slug}`, name: t.name })) };
  return (
    <>
      <PageHero seo={{ title: 'Free Software Cost Calculators: LMS, App, Store & More', description: 'Free cost calculators for LMS, e-commerce, mobile apps, SaaS, websites, ERP and AI. Pick features, get an instant price range and timeline.', schema, crumb: 'Free tools' }}
        eyebrow="Free tools" title={<>What will your project cost? <span className="text-grad">Find out in 60 seconds.</span></>}
        lead="Twelve free calculators built on the same price list we quote from. Pick the size and features, see a price range and timeline, and email yourself the breakdown if you like." />
      <section className="section pt-4">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TOOLS.map((t) => {
            const s = SERVICES.find((x) => x.id === t.service);
            return (
              <Link key={t.slug} to={`/tools/${t.slug}`} className="card-x spot group" data-reveal>
                <span className="icon-box"><Icon className="fa-solid fa-calculator" /></span>
                <h2 className="mt-6 text-xl tracking-tight">{t.name}</h2>
                <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-slate">{t.intro}</p>
                <p className="mt-4 text-sm text-ink">From {usd(s.base)} · about {Math.ceil(s.weeks)} weeks</p>
                <span className="link-x mt-5 text-sm">Open the calculator <Icon className="fa-solid fa-arrow-right arrow" /></span>
              </Link>
            );
          })}
        </div>
      </section>
      <section className="section border-t">
        <div className="shell max-w-3xl">
          <h2 className="h3">How these calculators work</h2>
          <p className="lead mt-5">Each tool starts from a base price that covers design, build, testing and launch for a set size, such as {SERVICES[7].included} screens for an LMS or {SERVICES[1].included} pages for a website. Every extra unit and every feature you switch on adds its listed price and time. The result is shown as a range because the final number depends on details only a short call can settle, like how custom the design is or how messy your old data is.</p>
          <p className="lead mt-5">The numbers are the same ones we use in written proposals. If you want the exact fixed price, use the form inside any calculator: you get the breakdown by email and a senior engineer replies within 24 hours.</p>
        </div>
      </section>
    </>
  );
}
