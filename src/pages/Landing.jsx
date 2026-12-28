import { CurrencyProvider, localPrice, FX } from '@/components/Sales';
import { FROM } from '@/data/pricing';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import NotFound from '@/pages/NotFound';
import LeadForm from '@/components/LeadForm';
import { Faq, faqSchema } from '@/components/Faq';
import { Btn, Head, Cta, PageHero } from '@/components/Ui';
import { usePageData } from '@/data/pageData';
import LONG from '@/data/blog-long.json';
import { SOLUTIONS } from '@/data/solutions';
import { PLACES, REGIONS, SECTORS } from '@/data/places';
import { WORK, SITE } from '@/data/site';
import { PACKAGE } from '@/data/pricing';
import { lower } from '@/lib/wa';

const ORG = { '@id': 'https://nexolioit.com/#org' };
const NEED_ICONS = ['fa-solid fa-globe', 'fa-solid fa-shield-halved', 'fa-solid fa-credit-card', 'fa-solid fa-bolt'];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* Two-column hero: the pitch on the left, a short lead form on the right (above the fold on desktop). */
function LeadHero({ seo, eyebrow, title, lead, chips, source, service, formTitle }) {
  return (
    <section className="hero hero-sm grid-lines relative overflow-hidden">
      <Seo {...seo} />
      <div className="shell relative grid items-start gap-12 pb-16 pt-36 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:pb-24 lg:pt-44">
        <div className="min-w-0" data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1 max-w-3xl !text-[clamp(2.3rem,5vw,4rem)]">{title}</h1>
          <p className="lead mt-6 max-w-2xl">{lead}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {chips.map((c) => <li key={c} className="land-chip"><span className="plus-dot" aria-hidden="true" />{c}</li>)}
          </ul>
          <div className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t pt-6">
            {[['200+', 'Projects shipped'], ['17', 'Client countries'], ['5.0', 'Client rating']].map(([n, l]) => (
              <div key={l}><p className="text-2xl tracking-tight text-ink [font-variant-numeric:tabular-nums]">{n}</p><p className="text-xs text-slate">{l}</p></div>
            ))}
          </div>
        </div>
        <div className="land-form" data-reveal>
          <p className="eyebrow !mb-1">Free estimate in 24 hours</p>
          <h2 className="text-xl tracking-tight text-ink">{formTitle}</h2>
          <LeadForm source={source} service={service} fields={['phone', 'message']} className="mt-5" cta="Get a fixed price in 24 hours" narrow />
          <p className="mt-4 flex items-center gap-2 text-xs text-slate"><Icon className="fa-solid fa-lock" /> Private. No spam, no obligation.</p>
        </div>
      </div>
    </section>
  );
}

function Guides({ match, title }) {
  const re = new RegExp(`\\b(${match.map(esc).join('|')})\\b`, 'i');
  const posts = LONG.filter((p) => re.test(`${p.title} ${p.keywords.join(' ')}`)).slice(0, 6);
  if (!posts.length) return null;
  return (
    <section className="section border-t">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6"><Head eyebrow="Guides" title={title} /><Btn to="/insights" variant="ghost" arrow>All guides</Btn></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} to={`/insights/${p.slug}`} className="card-x group overflow-hidden p-0" data-reveal>
              <div className="aspect-[16/9] overflow-hidden border-b bg-mist"><img src={p.cover} alt={p.title} loading="lazy" decoding="async" width="1200" height="675" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
              <div className="p-6"><p className="eyebrow">{p.category}</p><h3 className="text-[17px] leading-6 tracking-tight">{p.title}</h3><p className="mt-2 text-xs text-slate">{p.read}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkStrip({ slugs, title }) {
  const items = slugs.map((s) => WORK.find((w) => w.slug === s)).filter(Boolean);
  if (!items.length) return null;
  return (
    <section className="section border-t bg-mist">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6"><Head eyebrow="Proof" title={title} /><Btn to="/work" variant="ghost" arrow>All projects</Btn></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((w) => (
            <Link key={w.slug} to="/work" className="card-x group overflow-hidden p-0" data-reveal>
              <div className="aspect-[16/10] overflow-hidden border-b bg-white"><img src={w.cover} alt={`${w.title} ${w.type} project by Nexolio IT`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" /></div>
              <div className="p-6"><p className="eyebrow">{w.type}</p><h3 className="text-lg tracking-tight">{w.title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-slate">{w.summary}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqBlock({ faqs, title }) {
  return (
    <section className="section border-t">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div><Head eyebrow="FAQ" title={title} /><Btn to="/contact" variant="ghost" arrow className="mt-6">Ask us anything</Btn></div>
        <div data-reveal><Faq items={faqs} /></div>
      </div>
    </section>
  );
}

// The offer matches the page: the website package only where websites are the main need, otherwise a quote for that service.
function PackageBand({ sol, label }) {
  if (sol && sol !== 'website-development' && sol !== 'landing-page-design') {
    const name = label || SOLUTIONS.find((s) => s.slug === sol)?.name || 'your project';
    return (
      <Link to={`/contact?service=${encodeURIComponent(name)}`} className="pkg-band mt-10 text-white" data-reveal>
        <span className="pkg-tag rounded-full bg-white px-3 py-1 text-[11px] uppercase tracking-[.08em] text-brand-600">Fixed price</span>
        <span className="min-w-0 flex-1"><span className="block text-xl tracking-tight">Get a fixed price for your {name.toLowerCase()} in 24 hours</span>
          <span className="mt-1 block text-sm text-white/70">Free 30-minute call, a written scope and milestone payments. You own 100% of the code.</span></span>
        <span className="inline-flex items-center gap-2 text-sm">Get my fixed price <Icon className="fa-solid fa-arrow-right text-xs" /></span>
      </Link>
    );
  }
  return (
    <Link to={`/packages/${PACKAGE.slug}`} className="pkg-band mt-10 text-white" data-reveal>
      <span className="pkg-tag rounded-full bg-white px-3 py-1 text-[11px] uppercase tracking-[.08em] text-brand-600">Most popular</span>
      <span className="min-w-0 flex-1"><span className="block text-xl tracking-tight">{PACKAGE.name}: website, SEO and social media for ${PACKAGE.price.toLocaleString('en-US')}</span>
        <span className="mt-1 block text-sm text-white/70">Live in {PACKAGE.days} days, with Facebook and Instagram managed for 2 months.</span></span>
      <span className="inline-flex items-center gap-2 text-sm">See the package <Icon className="fa-solid fa-arrow-right text-xs" /></span>
    </Link>
  );
}

function Prose({ paras }) {
  return paras.map((p, i) => <p key={i} className="lead mt-5 first:mt-0">{p}</p>);
}

/* ---------------- Country page ---------------- */
/** Starting prices in USD with the approximate local amount, rendered into the HTML for each country page. */
function LocalPrices({ l }) {
  const code = FX[l.currency] ? l.currency : null;
  const rows = FROM.filter((f) => f.id !== 'chatbot');
  return (
    <section className="section border-t">
      <div className="shell">
        <p className="eyebrow">Prices{code ? ` in ${code}` : ''}</p>
        <h2 className="h3">What projects cost for {l.demonym} businesses</h2>
        <p className="mt-3 max-w-2xl text-[15px] text-slate">Fixed prices in US dollars{code ? `, with approximate ${code} amounts at recent exchange rates` : ''}. You pay by milestone and own all the code. Exact price in a written proposal within 24 hours.</p>
        <div className="mt-8 overflow-x-auto"><table className="tool-table">
          <thead><tr><th>Project</th><th>From (USD)</th>{code && <th>Approx. {code}</th>}<th>Typical time</th></tr></thead>
          <tbody>{rows.map((f) => <tr key={f.id}><td><Link to={`/solutions/${f.sol}`} className="text-ink hover:text-brand-600">{f.name}</Link></td><td>${f.from.toLocaleString('en-US')}</td>{code && <td>{localPrice(f.from, code)}</td>}<td>{Math.ceil(f.weeks)}+ weeks</td></tr>)}</tbody>
        </table></div>
        <p className="mt-3 text-xs text-slate">Local amounts are a guide only; invoices are issued in USD and your bank sets the final conversion rate.</p>
      </div>
    </section>
  );
}

export function LocationPage() {
  const { slug } = useParams();
  const { data, ready } = usePageData('location', slug);
  if (!ready) return <div className="min-h-screen" />;
  return data ? <Location l={data} /> : <NotFound />;
}
function Location({ l }) {
  const url = `${SITE.url}/locations/${l.slug}`;
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'ProfessionalService', name: `Nexolio IT: software development for ${l.name}`, url, description: l.description, provider: ORG, parentOrganization: ORG,
        areaServed: { '@type': 'Country', name: l.name }, priceRange: '$399 - $40,000', image: `${SITE.url}/images/hero.png`,
        knowsAbout: SOLUTIONS.map((s) => s.name),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `Popular services in ${l.short}`, itemListElement: l.popular.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service }, priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: Number(p.price.replace(/[^0-9]/g, '')) } })) } },
      faqSchema(l.faqs),
    ],
  };
  const work = WORK.filter((w) => new RegExp(`\\b(${esc(l.name)}|${esc(l.short)})\\b`, 'i').test(w.country || '')).map((w) => w.slug).slice(0, 3);
  const near = PLACES.filter((p) => p.region === l.region && p.slug !== l.slug);
  return (
    <CurrencyProvider code={l.currency}>
      <LeadHero seo={{ title: l.title, description: l.description, schema, keywords: l.keywords, trail: [['Locations', '/locations']], crumb: l.name }}
        eyebrow={`Software development · ${l.name}`} title={l.h1} lead={l.lead} chips={l.points} source={`location-${l.slug}`}
        formTitle={`Tell us what you want to build in ${l.short}.`} />

      <section className="section pt-4">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0" data-reveal>
            <h2 className="h3 mb-6">Why {l.demonym} companies work with Nexolio IT</h2>
            <Prose paras={l.body.slice(0, 2)} />
          </div>
          <aside className="grid content-start gap-4" data-reveal>
            <div className="card-x">
              <p className="flex items-center gap-2 text-sm text-ink"><Icon className="fa-solid fa-clock text-brand-500" /> Time zones</p>
              <p className="mt-2 text-[15px] leading-6 text-slate">{l.tz}</p>
            </div>
            <div className="card-x">
              <p className="flex items-center gap-2 text-sm text-ink"><Icon className="fa-solid fa-city text-brand-500" /> Cities we serve</p>
              <p className="mt-2 text-[15px] leading-6 text-slate">{l.cities.join(', ')} and anywhere in {l.short}, fully remote.</p>
            </div>
            <div className="card-x">
              <p className="flex items-center gap-2 text-sm text-ink"><Icon className="fa-solid fa-credit-card text-brand-500" /> Pricing</p>
              <p className="mt-2 text-[15px] leading-6 text-slate">Fixed-price proposals in USD, milestone payments, and you own 100% of the code.</p>
            </div>
          </aside>
        </div>
      </section>
      <LocalPrices l={l} />

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow={`Built for ${l.short}`} title={`What ${l.demonym} projects need, handled from day one.`} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {l.needs.map((n, i) => (
              <div key={n.title} className="card-x flex gap-5" data-reveal>
                <span className="icon-tile shrink-0"><Icon className={NEED_ICONS[i % NEED_ICONS.length]} /></span>
                <div><h3 className="text-lg tracking-tight">{n.title}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{n.text}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2" data-reveal>
            <div><p className="eyebrow">Payments we integrate</p><div className="flex flex-wrap gap-2">{l.payments.map((p) => <span key={p} className="land-tag">{p}</span>)}</div></div>
            <div><p className="eyebrow">Compliance we build for</p><div className="flex flex-wrap gap-2">{l.compliance.map((p) => <span key={p} className="land-tag">{p}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head eyebrow="Pricing" title={`Popular projects in ${l.short}, with honest starting prices.`} />
            <Btn to="/pricing" arrow>Calculate my exact cost</Btn>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {l.popular.map((p) => (
              <Link key={p.service} to="/pricing" className="group bg-white p-7 transition hover:bg-mist" data-reveal>
                <p className="text-sm text-slate">{p.service}</p>
                <p className="mt-2 text-3xl tracking-tight text-ink [font-variant-numeric:tabular-nums]">{p.price.replace(/^from\s*/i, '')}<span className="ml-1 text-sm text-slate">from</span></p>
                <p className="mt-3 text-[14px] leading-6 text-slate">{p.note}</p>
                <span className="link-x mt-5 text-sm">Price it <Icon className="fa-solid fa-arrow-right arrow" /></span>
              </Link>
            ))}
          </div>
          <PackageBand sol="custom-software-development" label="software or website" />
        </div>
      </section>

      {l.body.length > 2 && (
        <section className="section border-t">
          <div className="shell max-w-3xl" data-reveal>
            <h2 className="h3 mb-6">How a project with us works from {l.short}</h2>
            <Prose paras={l.body.slice(2)} />
          </div>
        </section>
      )}

      <WorkStrip slugs={work} title={`Recent work for ${l.demonym} clients.`} />
      <Guides match={[l.name, l.short, l.demonym, ...l.cities.slice(0, 2)]} title={`Guides for ${l.demonym} businesses.`} />
      <FaqBlock faqs={l.faqs} title={`Hiring a development team from ${l.short}: your questions.`} />

      <section className="section border-t bg-mist">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Services in {l.short}</p>
            <div className="flex flex-wrap gap-2">{SOLUTIONS.map((s) => <Link key={s.slug} to={`/solutions/${s.slug}`} className="land-link">{s.name}</Link>)}</div>
          </div>
          <div>
            <p className="eyebrow">Also serving {l.region}</p>
            <div className="flex flex-wrap gap-2">{near.map((p) => <Link key={p.slug} to={`/locations/${p.slug}`} className="land-link">{p.name}</Link>)}<Link to="/locations" className="land-link">All countries</Link></div>
          </div>
        </div>
      </section>
      <Cta />
    </CurrencyProvider>
  );
}

/* ---------------- Countries hub ---------------- */
export function LocationsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: PLACES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/locations/${p.slug}`, name: `Software development in ${p.name}` })) };
  return (
    <>
      <PageHero seo={{ title: 'Software Development Company for Clients in 30 Countries', description: 'Websites, web apps, SaaS, ERP and AI software for businesses in the USA, UK, Canada, Australia, the UAE, Europe and Africa. Fixed price, 24-hour estimate.', schema, crumb: 'Locations' }}
        eyebrow="Where we work" title={<>One senior team, <span className="text-grad">clients in 30 countries.</span></>}
        lead="Pick your country to see local pricing, payment and compliance details, time-zone overlap and answers to the questions clients there ask most.">
        <Btn to="/pricing" arrow className="h-12 px-7 text-base">Price my project</Btn>
      </PageHero>
      <section className="section pt-4">
        <div className="shell grid gap-12">
          {REGIONS.map((r) => (
            <div key={r} data-reveal>
              <h2 className="text-xl tracking-tight text-ink">{r}</h2>
              <div className="mt-5 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
                {PLACES.filter((p) => p.region === r).map((p) => (
                  <Link key={p.slug} to={`/locations/${p.slug}`} className="group flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist">
                    <Icon className="fa-solid fa-location-dot text-brand-500" /><span className="flex-1">Software development in {p.short}</span><Icon className="fa-solid fa-arrow-right text-xs text-slate opacity-0 transition group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}

/* ---------------- Industry page ---------------- */
export function IndustryPage() {
  const { slug } = useParams();
  const { data, ready } = usePageData('industry', slug);
  if (!ready) return <div className="min-h-screen" />;
  return data ? <Industry x={data} /> : <NotFound />;
}
function Industry({ x }) {
  const url = `${SITE.url}/industries/${x.slug}`;
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', name: `${x.name} software development`, serviceType: `${x.name} software development`, url, description: x.description, provider: ORG, areaServed: 'Worldwide',
        hasOfferCatalog: { '@type': 'OfferCatalog', name: `${x.name} software`, itemListElement: x.builds.map((b) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: b.title, description: b.text } })) } },
      faqSchema(x.faqs),
    ],
  };
  const sols = x.sol.map((s) => SOLUTIONS.find((y) => y.slug === s)).filter(Boolean);
  return (
    <>
      <LeadHero seo={{ title: x.title, description: x.description, schema, keywords: x.keywords, trail: [['Industries', '/industries']], crumb: x.name }}
        eyebrow={`Industries · ${x.name}`} title={x.h1} lead={x.lead} chips={x.compliance.slice(0, 2).concat(['Fixed-price proposals', 'You own the code'])}
        source={`industry-${x.slug}`} service={`${x.name} software`} formTitle={`Planning ${lower(x.name)} software? Get a costed plan.`} />

      <section className="section pt-4">
        <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="min-w-0" data-reveal><h2 className="h3 mb-6">Software built for how {lower(x.name)} really works</h2><Prose paras={x.body.slice(0, 2)} /></div>
          <aside className="card-x self-start" data-reveal>
            <p className="eyebrow">Common modules</p>
            <ul className="grid gap-3">{x.modules.map((m) => <li key={m} className="flex items-center gap-3 text-[15px] text-ink"><span className="bullet" /> {m}</li>)}</ul>
          </aside>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="The problems" title={`What holds ${lower(x.name)} teams back.`} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {x.challenges.map((c, i) => (
              <div key={c.title} className="card-x" data-reveal><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg tracking-tight">{c.title}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{c.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Head eyebrow="What we build" title={`${x.name} software we design, build and run.`} />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
            {x.builds.map((b) => <div key={b.title} className="bg-white p-7" data-reveal><h3 className="text-lg tracking-tight">{b.title}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{b.text}</p></div>)}
          </div>
          <div className="mt-10 flex flex-wrap gap-2" data-reveal>{x.compliance.map((c) => <span key={c} className="land-tag"><Icon className="fa-solid fa-shield-halved mr-1.5 text-brand-500" />{c}</span>)}</div>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6"><Head eyebrow="Pricing" title="Typical budgets and timelines." /><Btn to="/pricing" arrow>Calculate my exact cost</Btn></div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
            {x.pricing.map((p) => (
              <Link key={p.name} to="/pricing" className="bg-white p-7 transition hover:bg-mist" data-reveal>
                <p className="text-sm text-slate">{p.name}</p>
                <p className="mt-2 text-3xl tracking-tight text-ink [font-variant-numeric:tabular-nums]">{p.price.replace(/^from\s*/i, '')}<span className="ml-1 text-sm text-slate">from</span></p>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate"><Icon className="fa-solid fa-clock" /> {p.weeks}</p>
              </Link>
            ))}
          </div>
          <PackageBand sol={x.sol[0]} label={`${x.name} software`} />
        </div>
      </section>

      {x.body.length > 2 && <section className="section"><div className="shell max-w-3xl" data-reveal><h2 className="h3 mb-6">How we deliver {lower(x.name)} projects</h2><Prose paras={x.body.slice(2)} /></div></section>}
      <WorkStrip slugs={x.work} title={`${x.name} work we have shipped.`} />
      <Guides match={[x.name.split(/ [&,] /)[0], ...x.keywords.slice(0, 2)]} title={`${x.name} guides.`} />
      <FaqBlock faqs={x.faqs} title={`${x.name} software: your questions.`} />

      <section className="section border-t bg-mist">
        <div className="shell grid gap-10 lg:grid-cols-2">
          <div><p className="eyebrow">Related solutions</p><div className="flex flex-wrap gap-2">{sols.map((s) => <Link key={s.slug} to={`/solutions/${s.slug}`} className="land-link">{s.name}</Link>)}</div></div>
          <div><p className="eyebrow">Other industries</p><div className="flex flex-wrap gap-2">{SECTORS.filter((s) => s.slug !== x.slug).map((s) => <Link key={s.slug} to={`/industries/${s.slug}`} className="land-link">{s.name}</Link>)}</div></div>
        </div>
      </section>
      <Cta />
    </>
  );
}
