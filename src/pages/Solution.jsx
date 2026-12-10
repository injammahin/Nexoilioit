import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Btn, Head, Cta } from '@/components/Ui';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SOLUTIONS, LOCATIONS } from '@/data/solutions';
import { PROCESS, SITE, STACK, WORK } from '@/data/site';

const ORG = { '@id': 'https://nexolioit.com/#org' };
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
            <Link key={w.slug} to={`/work#${w.slug}`} className="card-x group overflow-hidden p-0" data-reveal>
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
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', name: s.name, serviceType: s.name, description: s.description, provider: ORG, areaServed: AREAS, url: `${SITE.url}/solutions/${s.slug}`,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: s.name, itemListElement: s.builds.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })) } },
      faqLd(s.faqs),
    ],
  };
  return (
    <>
      <PageHero seo={{ title: s.title, description: s.description, schema, trail: [['Solutions', '/solutions']], crumb: s.name }} eyebrow={s.name} title={s.h1} lead={s.lead}>
        <Btn to={`/contact?service=${encodeURIComponent(s.name)}`} arrow className="h-12 px-7 text-base">Get a free proposal</Btn>
        <Btn to="/work" variant="ghost" className="h-12 px-7 text-base">See our work</Btn>
      </PageHero>

      <section className="section pt-8">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-n max-w-none" data-reveal>
            <h2 className="h3">What is {s.name.toLowerCase()}?</h2>
            {s.intro.map((p, i) => <p key={i} className="lead mt-5">{p}</p>)}
          </div>
          <aside className="card-x self-start" data-reveal>
            <p className="eyebrow">Why Nexolio IT</p>
            <ul className="mt-2 grid gap-4">{s.why.map((w) => <li key={w} className="flex items-center gap-3 text-[15px] text-ink"><span className="bullet" /> {w}</li>)}</ul>
            <div className="mt-7 grid grid-cols-3 gap-3 border-t pt-6 text-center">
              {[['200+', 'Projects'], ['17', 'Countries'], ['5.0', 'Rating']].map(([n, l]) => <div key={l}><p className="text-2xl tracking-tight text-ink">{n}</p><p className="text-xs text-slate">{l}</p></div>)}
            </div>
          </aside>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="What we build" title={`${s.name} services`} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
            {s.builds.map(([t, d]) => (
              <div key={t} className="bg-white p-7" data-reveal><h3 className="text-lg tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Head eyebrow="How we work" title="A clear process from idea to launch." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">
            {PROCESS.map((p, i) => <div key={p.t} className="bg-white p-7" data-reveal><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg">{p.t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{p.d}</p></div>)}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-2" data-reveal>{STACK.map((t) => <span key={t} className="rounded-full border px-4 py-1.5 text-sm text-slate">{t}</span>)}</div>
        </div>
      </section>

      <WorkStrip slugs={s.work} title={`${s.name} projects we have shipped.`} />
      <Faq faqs={s.faqs} />
      <Related current={s.slug} />
      <Cta />
    </>
  );
}

export function LocationPage() {
  const { slug } = useParams();
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) return <NotFound />;
  const schema = { '@context': 'https://schema.org', '@type': 'Service', name: `Software development for ${l.name}`, serviceType: 'Software development', provider: ORG, areaServed: { '@type': 'Country', name: l.name }, description: l.description };
  const work = WORK.filter((w) => w.country?.includes(l.name === 'United States' ? 'USA' : l.name)).slice(0, 3).map((w) => w.slug);
  return (
    <>
      <PageHero seo={{ title: l.title, description: l.description, schema, crumb: l.name }} eyebrow={`${l.name}`} title={l.h1} lead={l.lead}>
        <Btn to="/contact" arrow className="h-12 px-7 text-base">Start a project</Btn>
      </PageHero>
      <section className="section pt-8">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <h2 className="h3">Why {l.demonym} companies choose Nexolio IT</h2>
            {l.body.map((p, i) => <p key={i} className="lead mt-5">{p}</p>)}
          </div>
          <aside className="card-x self-start" data-reveal>
            <ul className="grid gap-4">{l.points.map((w) => <li key={w} className="flex items-center gap-3 text-[15px] text-ink"><span className="bullet" /> {w}</li>)}</ul>
          </aside>
        </div>
      </section>
      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Services" title={`What we build for ${l.demonym} businesses`} />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTIONS.map((s) => (
              <Link key={s.slug} to={`/solutions/${s.slug}`} className="group flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist"><Icon className={`${s.icon} text-brand-500`} /><span className="flex-1">{s.name}</span></Link>
            ))}
          </div>
        </div>
      </section>
      {work.length > 0 && <WorkStrip slugs={work} title={`Recent work for ${l.demonym} clients.`} />}
      <Cta />
    </>
  );
}

export function SolutionsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: SOLUTIONS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/solutions/${s.slug}`, name: s.name })) };
  return (
    <>
      <PageHero seo={{ title: 'Software Development Solutions: Websites, SaaS, ERP, LMS, CMS & AI', description: 'Every type of software we build: custom software, websites, web apps, SaaS, CMS, landing pages, ERP, LMS, e-commerce and AI automation.', schema, crumb: 'Solutions' }}
        eyebrow="Solutions" title={<>Whatever you need to build, <span className="text-grad">we build it.</span></>} lead="Custom software, websites, SaaS, ERP, LMS, CMS, e-commerce and AI, delivered by one senior team." />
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
        <div className="shell mt-16">
          <p className="eyebrow">Where we work</p>
          <div className="flex flex-wrap gap-2">{LOCATIONS.map((l) => <Link key={l.slug} to={`/locations/${l.slug}`} className="rounded-full border px-4 py-2 text-sm text-ink transition hover:border-brand-300 hover:text-brand-600">{l.name}</Link>)}</div>
        </div>
      </section>
      <Cta />
    </>
  );
}
