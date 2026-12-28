import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Btn, Head, Cta } from '@/components/Ui';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SOLUTIONS } from '@/data/solutions';
import { PLACES as LOCATIONS } from '@/data/places';
import { PROCESS, SITE, STACK, WORK } from '@/data/site';
import { ServicePricing, ServiceDetails, BuyerAnswers, BUYER_FAQS, tiersFor } from '@/components/ServicePricing';
import QuickQuote from '@/components/QuickQuote';
import Reviews from '@/components/Reviews';
import LeadForm from '@/components/LeadForm';
import { NdaNote, FeaturedCase, Local, NotFor, Promise, ReviewAside, seedOf } from '@/components/Sales';
import { priceCta, waHref, waText, lower } from '@/lib/wa';
import { TOOLS, HUBS } from '@/data/growth';
import SLUGS from '@/data/route-slugs.json';
import { SERVICES as GROWTH } from '@/data/site';

const ORG = { '@id': 'https://nexolioit.com/#org' };
// Clickable service titles: "Custom LMS Development from $6,399 | Nexolio IT"
const TITLE = {
  'custom-software-development': 'Custom Software Development', 'website-development': 'Business Website Development', 'web-application-development': 'Web App Development',
  'saas-development': 'SaaS Development', 'cms-development': 'WordPress & CMS Development', 'landing-page-design': 'Landing Page Design', 'erp-development': 'Custom ERP Development',
  'lms-development': 'Custom LMS Development', 'ecommerce-development': 'E-commerce Website Development', 'ai-automation': 'AI Automation Services',
};
const AREAS = ['United States', 'Canada', 'United Kingdom', 'Nigeria', 'Australia'].map((name) => ({ '@type': 'Country', name }));
const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

function Faq({ faqs }) {
  return (
    <section className="section border-t">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <Head eyebrow="FAQ" title="Questions, answered." />
        <Accordion type="single" collapsible className="border-t" data-reveal>
          {faqs.map(([q, a], i) => (
            <AccordionItem key={i} value={`f${i}`}>
              <AccordionTrigger className="py-6 text-[17px] hover:no-underline focus-visible:ring-0">{q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-7 text-slate">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function WorkStrip({ slugs, title }) {
  const items = slugs.map((s) => WORK.find((w) => w.slug === s)).filter(Boolean);
  return (
    <section className="section border-t bg-mist">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6"><Head eyebrow="Proof" title={title} /><Btn to="/work" variant="ghost" arrow>All projects</Btn></div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map((w) => (
            <Link key={w.slug} to={`/work/${w.slug}`} className="card-x group overflow-hidden p-0" data-reveal>
              <div className="aspect-[16/10] overflow-hidden border-b bg-white"><img src={w.cover} alt={`${w.title} ${w.type} project by Nexolio IT`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" /></div>
              <div className="p-6"><p className="eyebrow">{w.type}</p><h3 className="text-lg tracking-tight">{w.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate">{w.summary}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Related({ current }) {
  return (
    <section className="section border-t">
      <div className="shell">
        <Head eyebrow="Everything we build" title="Explore related solutions." />
        <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-5">
          {SOLUTIONS.filter((s) => s.slug !== current).map((s) => (
            <Link key={s.slug} to={`/solutions/${s.slug}`} className="group flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist">
              <Icon className={`${s.icon} text-brand-500`} /><span className="flex-1">{s.name}</span><Icon className="fa-solid fa-arrow-right text-xs text-slate opacity-0 transition group-hover:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SolutionPage() {
  const { slug } = useParams();
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  const tiers = tiersFor(s.slug);
  const base = tiers?.tiers[0].price;
  const weeks = tiers?.s.weeks;
  const url = `${SITE.url}/solutions/${s.slug}`;
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', '@id': `${url}#service`, ...(base ? { offers: { '@type': 'Offer', price: base, priceCurrency: 'USD', description: `${s.name} from $${base.toLocaleString('en-US')}`, url: `${url}#pricing` } } : {}), name: s.name, serviceType: s.name, description: s.description, provider: ORG, areaServed: AREAS, url,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.builds.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })) } },
      faqLd([...s.faqs, ...BUYER_FAQS]),
    ],
  };
  const title = base ? `${TITLE[s.slug] || s.name} from $${base.toLocaleString('en-US')}` : s.title;
  const lead = s.work?.[0];
  const tool = TOOLS.find((t) => t.sol === s.slug);
  const hub = HUBS.find((h) => h.sol === s.slug);
  return (
    <>
      <PageHero seo={{ title, description: s.description, schema, trail: [['Solutions', '/solutions']], crumb: s.name }} eyebrow={s.name} title={s.h1} lead={s.lead}>
        {base && (
          <p className="hero-price w-full">
            <span className="text-ink">From ${base.toLocaleString('en-US')}</span> <Local usd={base} className="text-slate" /> <span className="text-slate">· launch in about {Math.ceil(weeks)} weeks · fixed price, you own the code</span>
          </p>
        )}
        <Btn href="#estimate" arrow className="h-12 px-7 text-base">{priceCta(s.slug)}</Btn>
        <Btn href={waHref(waText('', s.slug))} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </PageHero>

      {lead && <FeaturedCase slug={lead} title={`A real ${lower(s.name)} project`} className="!border-t-0 pt-6" />}
      <WorkStrip slugs={s.work} title="Screenshots from projects we have shipped." />

      <section className="section border-t">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-n max-w-none" data-reveal>
            <p className="eyebrow">What's included</p>
            <h2 className="h3">What is {s.name.replace(/ (Development|Design)$/, (m) => m.toLowerCase())}?</h2>
            {s.intro.map((p, i) => <p key={i} className="lead mt-5">{p}</p>)}
          </div>
          <aside className="card-x self-start" data-reveal>
            <p className="eyebrow">Why Nexolio IT</p>
            <ul className="mt-2 grid gap-4">{s.why.map((w) => <li key={w} className="flex items-center gap-3 text-[15px] text-ink"><span className="bullet" /> {w}</li>)}</ul>
            <Promise className="mt-7 border-t pt-6" />
          </aside>
        </div>
        <div className="shell mt-16">
          <h2 className="h3">{s.name} services</h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
            {s.builds.map(([t, d]) => (
              <div key={t} className="bg-white p-7" data-reveal><h3 className="text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <ServicePricing sol={s.slug} name={s.name} />
      {tiers && <section className="section pt-0"><div className="shell"><QuickQuote sol={s.slug} source="quote-service" /></div></section>}
      <ServiceDetails sol={s.slug} name={s.name} />

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="How we work" title="A clear process from idea to launch." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">
            {PROCESS.map((p, i) => <div key={p.t} className="bg-white p-7" data-reveal><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg">{p.t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{p.d}</p></div>)}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link to="/sample-proposal" className="link-x">See a sample proposal and timeline <Icon className="fa-solid fa-arrow-right arrow" /></Link>
            {tool && <Link to={`/tools/${tool.slug}`} className="link-x">Free {lower(tool.name)} <Icon className="fa-solid fa-arrow-right arrow" /></Link>}
            {hub && <Link to={`/guides/${hub.slug}`} className="link-x">{hub.name}: every article <Icon className="fa-solid fa-arrow-right arrow" /></Link>}
            <a href={`/pdf/${s.slug}.pdf`} download className="link-x">Download a one-page PDF for your team <Icon className="fa-solid fa-arrow-right arrow" /></a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-2" data-reveal>{STACK.map((t) => <span key={t} className="rounded-full border bg-white px-4 py-1.5 text-sm text-slate">{t}</span>)}</div>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell"><Head eyebrow="Reviews" title="What clients say after launch." className="mb-12" /><Reviews /></div>
      </section>

      <BuyerAnswers />
      <Faq faqs={s.faqs} />

      <section className="section border-t bg-mist" id="start">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="card-x" data-reveal>
            <p className="eyebrow">Short form</p>
            <h2 className="h3">{priceCta(s.slug)} in 24 hours</h2>
            <p className="mt-2 text-[15px] text-slate">Name, email and one sentence about the project. A senior engineer replies with a fixed price.</p>
            <LeadForm source="solution" service={s.name} cta={priceCta(s.slug)} className="mt-6" narrow /><NdaNote className="mt-5" />
          </div>
          <div className="grid content-start gap-6">
            <ReviewAside seed={seedOf(s.slug) + 1} />
            <NotFor />
          </div>
        </div>
      </section>
      <Related current={s.slug} />
    </>
  );
}

export function SolutionsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SOLUTIONS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/solutions/${s.slug}`, name: s.name })) };
  return (
    <>
      <PageHero seo={{ title: 'Services: Software, Websites, SaaS, LMS, ERP & AI', description: 'Every service with prices: custom software, websites, web apps, SaaS, LMS, ERP, e-commerce, AI, SEO and lead generation, plus fixed-price offers.', schema, crumb: 'Services' }}
        eyebrow="Services" title={<>Whatever you need to build, <span className="text-grad">we build it.</span></>} lead="Custom software, websites, SaaS, ERP, LMS, CMS, e-commerce and AI, delivered by one senior team." />
      <section className="section pt-8">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <Link key={s.slug} to={`/solutions/${s.slug}`} className="card-x spot group relative" data-reveal>
              <span className="icon-box"><Icon className={s.icon} /></span>
              <h2 className="mt-6 text-xl tracking-tight">{s.name}</h2>
              <p className="mt-2 text-[15px] leading-6 text-slate">{s.lead}</p>
              <span className="link-x mt-6 text-sm">Learn more <Icon className="fa-solid fa-arrow-right arrow" /></span>
            </Link>
          ))}
        </div>
        <div className="shell mt-20">
          <Head eyebrow="Growth" title="Marketing services to fill what we build." />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {GROWTH.filter((g) => /growth|lead/.test(g.slug)).map((g) => (
              <div key={g.slug} className="card-x"><span className="icon-box"><Icon className={g.icon} /></span><h2 className="mt-6 text-xl tracking-tight">{g.title}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{g.long}</p>
                <div className="mt-4 flex flex-wrap gap-2">{g.points.map((x) => <span key={x} className="rounded-full border px-3 py-1 text-xs text-slate">{x}</span>)}</div>
                <Link to="/packages/website-seo-growth-package" className="link-x mt-5 text-sm">$1,899 Website + SEO package <Icon className="fa-solid fa-arrow-right arrow" /></Link></div>
            ))}
          </div>
        </div>
        <div className="shell mt-20">
          <Head eyebrow="Fixed-price offers" title="Specific jobs, clear prices." lead="Ready-made software, rescues, reviews and add-ons for one clear problem each." />
          <div className="mt-8 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {[...SLUGS.offers, ...SLUGS.a11y].map((o) => <Link key={o.slug} to={`/${o.slug}`} className="bg-white p-6 transition hover:bg-mist"><span className="block text-xs text-brand-600">{o.eyebrow || 'Offer'}</span><span className="mt-1 block text-[15px] text-ink">{o.h1}</span>{o.price && <span className="mt-1 block text-sm text-slate">{o.price}</span>}</Link>)}
          </div>
          {SLUGS.integrations.length > 0 && <p className="mt-6 text-sm text-slate">Local payments and tools: <Link to="/integrations" className="text-brand-600 underline underline-offset-2">{SLUGS.integrations.length} integrations</Link> such as {SLUGS.integrations.slice(0, 4).map((x) => x.h1.split(' ')[0]).join(', ')}.</p>}
        </div>
        <div className="shell mt-16">
          <p className="eyebrow">Where we work</p>
          <div className="flex flex-wrap gap-2">{LOCATIONS.map((l) => <Link key={l.slug} to={`/locations/${l.slug}`} className="rounded-full border px-4 py-2 text-sm text-ink transition hover:border-brand-300 hover:text-brand-600">{l.name}</Link>)}</div>
        </div>
      </section>
      <Cta />
    </>
  );
}
