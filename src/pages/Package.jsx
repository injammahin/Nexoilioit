import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import Ribbons from '@/components/Ribbons';
import { Btn } from '@/components/Ui';
import { Faq, faqSchema } from '@/components/Faq';
import LeadForm from '@/components/LeadForm';
import { SITE } from '@/data/site';
import { PACKAGE } from '@/data/pricing';
import { usd } from '@/pages/Pricing';

const PROOF = [['4.98K', 'Clicks from Google'], ['208K', 'Search impressions'], ['7.1', 'Average position (page one)'], ['Month 1', 'After launch']];

const FAQS = [
  ['What exactly do I get for $1,899?', 'A custom business website of up to 8 pages, a full SEO setup (keyword research, on-page and technical SEO, schema, sitemap, Search Console, Analytics and Google Business Profile), Facebook and Instagram created and managed for 2 months, and a digital marketing setup with Meta ads, tracking and a monthly report.'],
  ['Can you really launch in 28 days?', 'Yes. The package follows a fixed 28-day plan: discovery and keyword research, design and build, SEO and marketing setup, then launch and indexing. We agree the plan and content checklist on day one so nothing waits.'],
  ['Do you guarantee first-page rankings?', 'No honest agency can guarantee a position on Google. What we do guarantee is the work that earns rankings: fast pages, correct technical SEO, keyword-targeted content and indexing. Our own site reached an average position of 7.1 with 208K impressions in its first month using exactly this process.'],
  ['Which countries do you work with?', 'Businesses anywhere. Most package clients are in the USA, UK, Canada, Australia, Nigeria, the Middle East and Europe. We target keywords and Google Business Profile for your own city and country.'],
  ['Is ad spend included?', 'No. Advertising budget is paid directly to Meta or Google from your own account, so you stay in control. We set up the campaigns, audiences and tracking.'],
  ['What happens after the 2 months?', 'You keep everything: website, accounts, content and code. You can continue social media and SEO with a monthly care plan, or run it in-house with our handover guide.'],
];

export default function Package() {
  const url = `${SITE.url}/packages/${PACKAGE.slug}`;
  const schema = {
    '@context': 'https://schema.org', '@type': 'Service', name: PACKAGE.name, url, serviceType: 'Website development, SEO and social media marketing package',
    provider: { '@id': `${SITE.url}/#org` }, areaServed: ['US', 'GB', 'CA', 'AU', 'NG', 'AE', 'IE', 'NZ', 'ZA', 'Worldwide'],
    description: PACKAGE.tagline,
    offers: { '@type': 'Offer', price: PACKAGE.price, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url },
  };
  return (
    <>
      <Seo title="$1,899 Website + SEO + Social Media Package (28 Days)" description={`${PACKAGE.name}: a custom website, full SEO, Facebook and Instagram managed for 2 months and digital marketing for ${usd(PACKAGE.price)}. Live in ${PACKAGE.days} days. USA, UK, Canada, Australia, Nigeria.`}
        schema={[schema, faqSchema(FAQS)]} crumb={PACKAGE.name} trail={[['Pricing', '/pricing']]}
        keywords={['website and seo package', 'website design and seo package price', 'small business website package', 'seo and social media package', 'website development package', 'affordable website and digital marketing']} />

      <section className="hero hero-x grid-lines relative overflow-hidden">
        <Ribbons className="ribbons-hero" />
        <div className="shell relative grid gap-12 pb-16 pt-36 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:pb-24 lg:pt-44">
          <div>
            <p className="pill w-max text-slate" data-reveal><span className="size-1.5 rounded-full bg-brand-500" /> All-in-one launch package</p>
            <h1 className="h1 mt-6" data-reveal>Website, SEO and social media. <span className="text-grad">Live in {PACKAGE.days} days.</span></h1>
            <p className="lead mt-6 max-w-xl" data-reveal>Everything a business needs to get found on Google and start winning customers: a premium website, full SEO, Facebook and Instagram managed for 2 months, and digital marketing that brings leads.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
              <Btn to="#start" arrow className="h-12 px-7">Claim the package</Btn>
              <Btn href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in the ${PACKAGE.name} (${usd(PACKAGE.price)}).`)}`} variant="ghost" className="h-12 px-6"><Icon className="fa-brands fa-whatsapp" /> Ask on WhatsApp</Btn>
            </div>
          </div>
          <div className="price-card" data-reveal>
            <p className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">{PACKAGE.name}</p>
            <p className="mt-4 flex items-end gap-2"><span className="text-6xl tabular-nums tracking-[-0.03em] text-white">{usd(PACKAGE.price)}</span><span className="pb-2 text-white/50">one-time</span></p>
            <p className="mt-2 text-sm text-white/55">First month delivered in {PACKAGE.days} days · 2 months of social media</p>
            <ul className="mt-7 grid gap-3 border-t border-white/10 pt-6">
              {PACKAGE.groups.map(([g, items]) => <li key={g} className="flex items-start gap-3 text-[15px] text-white/80"><span className="plus-dot" aria-hidden="true">+</span><span><span className="text-white">{g}</span> <span className="text-white/50">· {items[0]}</span></span></li>)}
            </ul>
            <p className="mt-6 text-xs text-white/40">{PACKAGE.note}</p>
          </div>
        </div>
      </section>

      {/* proof */}
      <section className="section dark-band relative overflow-hidden text-white">
        <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
        <div className="shell relative">
          <p className="eyebrow !text-[#b9a4ff]">Proof, not promises</p>
          <h2 className="h2 max-w-3xl !text-white">We used this exact process on our own website. Here is Google Search Console after the first month.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {PROOF.map(([n, l]) => <div key={l} className="bg-[#0d0724]/70 p-6"><p className="text-4xl tabular-nums tracking-[-0.03em] text-white">{n}</p><p className="mt-1 text-sm text-white/55">{l}</p></div>)}
          </div>
          <figure className="mt-6 overflow-hidden rounded-[6px] border border-white/10 bg-white p-2" data-reveal>
            <img src="/images/proof/search-console.webp" alt="Google Search Console performance for nexolioit.com: 4.98K clicks, 208K impressions, 2.4% CTR, average position 7.1" width="1531" height="597" loading="lazy" className="w-full rounded-[4px]" />
            <figcaption className="px-2 pb-1 pt-3 text-xs text-slate">Google Search Console, nexolioit.com, first month after launch (web search).</figcaption>
          </figure>
        </div>
      </section>

      {/* inclusions */}
      <section className="section">
        <div className="shell">
          <p className="eyebrow">What's included</p>
          <h2 className="h2 max-w-2xl">Four services, one price, one team.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {PACKAGE.groups.map(([g, items], i) => (
              <div key={g} className="plan-card" data-reveal>
                <p className="mono text-xs text-brand-600">0{i + 1}</p>
                <p className="mt-2 text-xl tracking-tight text-ink">{g}</p>
                <ul className="mt-5 grid gap-2.5">{items.map((t) => <li key={t} className="flex gap-3 text-[15px] leading-6 text-slate"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" />{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="section border-t bg-mist">
        <div className="shell">
          <p className="eyebrow">The {PACKAGE.days}-day plan</p>
          <h2 className="h2 max-w-2xl">From kickoff to customers in four weeks.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {PACKAGE.timeline.map(([d, t], i) => (
              <li key={d} className="relative rounded-[5px] border bg-white p-6" data-reveal>
                <span className="mono grid size-8 place-items-center rounded-full bg-brand-50 text-xs text-brand-600">0{i + 1}</span>
                <p className="mt-4 text-[15px] text-ink">{d}</p>
                <p className="mt-1.5 text-sm leading-6 text-slate">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* lead form */}
      <section id="start" className="section scroll-mt-24">
        <div className="shell">
          <div className="dark-band relative grid gap-10 overflow-hidden rounded-[5px] p-8 text-white md:p-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
            <Ribbons palette="dark" strands={36} angle={-0.5} className="ribbons-cta" />
            <div className="relative">
              <p className="eyebrow !text-[#b9a4ff]">Start in 24 hours</p>
              <h2 className="h2 !text-white">Claim the {PACKAGE.name}.</h2>
              <p className="mt-4 max-w-md leading-7 text-white/65">Tell us about your business. We will reply within 24 hours with a kickoff plan, the content checklist and a time for your free call.</p>
              <p className="mono mt-8 text-5xl tracking-tight text-white">{usd(PACKAGE.price)}</p>
              <p className="mt-1 text-sm text-white/50">Live in {PACKAGE.days} days · You own everything</p>
            </div>
            <LeadForm source="package" dark service={PACKAGE.name} extra={{ package: PACKAGE.name, budget: usd(PACKAGE.price) }} fields={['phone', 'country', 'message']} cta="Claim my package" className="relative" />
          </div>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div><p className="eyebrow">FAQ</p><h2 className="h2">Package questions.</h2></div>
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  );
}
