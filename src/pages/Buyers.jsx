import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Head, Btn } from '@/components/Ui';
import LeadForm from '@/components/LeadForm';
import { FaqList, faqLd, Paras, PostList } from '@/components/Blocks';
import { NdaNote, FeaturedCase, Local, NotFor, Promise, ReviewAside, seedOf } from '@/components/Sales';
import { FeaturePrices } from '@/components/QuickQuote';
import SLUGS from '@/data/route-slugs.json';
import { usePageData } from '@/data/pageData';
import { SOLUTIONS } from '@/data/solutions';
import { TOOLS, HUBS } from '@/data/growth';
import { listFor } from '@/data/lists';
import { POSTS } from '@/data/blog';
import { SITE } from '@/data/site';
import { priceCta, waHref } from '@/lib/wa';

const BUYERS = SLUGS.buyers;

export function BuyerPage() {
  const { slug } = useParams();
  const { data, ready } = usePageData('buyer', slug);
  if (!ready) return <div className="min-h-screen" />;
  return data ? <Buyer b={data} /> : <NotFound />;
}
function Buyer({ b }) {
  const sol = SOLUTIONS.find((s) => s.slug === b.sol);
  const tool = TOOLS.find((t) => t.sol === b.sol);
  const hub = HUBS.find((h) => h.sol === b.sol);
  const list = listFor(b.sol);
  const posts = POSTS.filter((p) => p.sol === b.sol).slice(0, 3);
  const siblings = BUYERS.filter((x) => x.slug !== b.slug && (x.sol === b.sol || x.project === b.project)).slice(0, 6);
  const url = `${SITE.url}/for/${b.slug}`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: b.h1, serviceType: sol.name, description: b.description, url, provider: { '@id': `${SITE.url}/#org` }, audience: { '@type': 'Audience', audienceType: b.audience },
      offers: { '@type': 'Offer', price: b.priceFrom, priceCurrency: 'USD', url } },
    faqLd(b.faqs),
  ] };
  const wa = `Hi, I'm interested in ${b.h1.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())}.`;
  return (
    <>
      <PageHero seo={{ title: b.title, description: b.description, schema, trail: [['Who we help', '/for']], crumb: b.h1 }} eyebrow={`For ${b.audience}`} title={b.h1} lead={b.lead}>
        <p className="hero-price w-full"><span className="text-ink">From ${b.priceFrom.toLocaleString('en-US')}</span> <Local usd={b.priceFrom} className="text-slate" /> <span className="text-slate">· typical {b.typical} · {b.weeks}</span></p>
        <Btn href="#start" arrow className="h-12 px-7 text-base">{priceCta(b.sol)}</Btn>
        <Btn href={waHref(wa)} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </PageHero>

      <section className="section pt-4">
        <div className="shell">
          <Head eyebrow="The problem" title={`What ${b.audience} struggle with.`} />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-2">
            {b.pains.map(([t, d]) => <div key={t} className="bg-white p-7"><h3 className="text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
          </div>
        </div>
      </section>

      <FeaturedCase slug={b.project} title={`Built for a business like yours`} />
      <section className="section pt-0"><div className="shell max-w-3xl"><p className="text-[16px] leading-8 text-slate">{b.projectNote} <Link to={`/work/${b.project}`} className="text-brand-600 underline underline-offset-2">Read the case study</Link>.</p></div></section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="What's included" title={`Features ${b.audience} actually use.`} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {b.features.map(([t, d]) => <div key={t} className="card-x"><Icon className="fa-solid fa-plus text-xs text-brand-500" /><h3 className="mt-4 text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-n max-w-none"><h2 className="h3">A practical guide for {b.audience}</h2><Paras items={b.body} className="mt-5 text-[16px] leading-8 text-slate" /></div>
          <aside className="grid content-start gap-6">
            <div className="card-x"><p className="eyebrow">How it works</p><ol className="grid gap-4">{b.steps.map(([t, d], i) => <li key={t} className="flex gap-3"><span className="mono text-xs text-brand-500">0{i + 1}</span><span><span className="block text-[15px] text-ink">{t}</span><span className="text-sm text-slate">{d}</span></span></li>)}</ol></div>
            <Promise />
          </aside>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <h2 className="h3">Prices</h2>
          <p className="mt-2 max-w-2xl text-[15px] text-slate">From ${b.priceFrom.toLocaleString('en-US')}, typically {b.typical}. The price list below is the one every proposal uses{tool && <>; or price your own build with the <Link to={`/tools/${tool.slug}`} className="text-brand-600 underline underline-offset-2">{tool.name}</Link></>}.</p>
          <FeaturePrices sol={b.sol} className="mt-6" />
        </div>
      </section>

      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions, answered." /><FaqList faqs={b.faqs} /></div></section>

      <section className="section border-t bg-mist" id="start">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="card-x"><h2 className="h3">{priceCta(b.sol)} in 24 hours</h2><p className="mt-2 text-[15px] text-slate">Name, email and a sentence about what you need.</p><LeadForm source="buyer-page" service={`${sol.name} (${b.audience})`} cta={priceCta(b.sol)} extra={{ extra: { page: b.slug } }} className="mt-6" narrow /><NdaNote className="mt-5" /></div>
          <div className="grid content-start gap-6">
            <ReviewAside seed={seedOf(b.slug)} />
            {list && <Link to={`/free/${list.slug}`} className="check-cta"><span className="eyebrow !mb-1">Not ready yet?</span><span className="block text-lg text-ink">Free {list.title}</span><span className="link-x mt-2 text-sm">Get the checklist <Icon className="fa-solid fa-arrow-right arrow" /></span></Link>}
            <NotFor />
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-2">
            <div><p className="eyebrow">Related</p><ul className="grid gap-2 text-[15px]"><li><Link to={`/solutions/${b.sol}`} className="link-x">{sol.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>{hub && <li><Link to={`/guides/${hub.slug}`} className="link-x">{hub.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>}{siblings.map((x) => <li key={x.slug}><Link to={`/for/${x.slug}`} className="link-x">{x.h1} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>)}</ul></div>
          </div>
          {posts.length > 0 && <PostList posts={posts} className="mt-12" />}
        </div>
      </section>
    </>
  );
}

export function BuyersIndex() {
  const groups = SOLUTIONS.map((s) => [s, BUYERS.filter((b) => b.sol === s.slug)]).filter(([, l]) => l.length);
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: BUYERS.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/for/${b.slug}`, name: b.h1 })) };
  return (
    <>
      <PageHero seo={{ title: 'Who We Build For: Schools, Tutors, Stores and More', description: 'Websites, LMS platforms and online stores for nursing schools, tutors, carpet stores, mortgage brokers and more, each backed by a real project.', schema, crumb: 'Who we help' }}
        eyebrow="Who we help" title="Software for your kind of business." lead="Pages written for specific buyers, each one backed by a real project we have shipped for that kind of business." />
      <section className="section pt-4">
        <div className="shell grid gap-12">
          <div className="grid max-w-4xl gap-5 text-[16px] leading-8 text-slate">
            <p>A nursing school, a private tutor and a carpet store all need software, but not the same software. A nursing school needs clinical-hour tracking and exam records; a tutor needs packages, a calendar and reminders; a flooring retailer needs a catalogue, sample orders and in-home measure booking. Generic agency pages skip those details, so every page below starts from what that kind of business actually does each day.</p>
            <p>Each page links to a real project we shipped for a similar business, lists the features that matter most, shows prices from our standard price list and answers the questions those buyers ask us most. If your business is not listed, the closest page is still a good starting point, and the fixed-price quote is the same either way.</p>
          </div>
          {groups.map(([s, l]) => (
            <div key={s.slug}>
              <h2 className="text-xl tracking-tight text-ink">{s.name}</h2>
              <div className="mt-5 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
                {l.map((b) => <Link key={b.slug} to={`/for/${b.slug}`} className="group bg-white p-6 transition hover:bg-mist"><span className="block text-[15px] text-ink">{b.h1}</span><span className="mt-1 block text-sm text-slate">From ${b.priceFrom.toLocaleString('en-US')} · {b.weeks}</span></Link>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
