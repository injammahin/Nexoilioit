import Counter from '@/components/Counter';
import Icon from '@/components/Icon';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import HeroGlobe from '@/components/HeroGlobe';
import Reviews from '@/components/Reviews';
import Platforms from '@/components/Platforms';
import WorkShowcase from '@/components/WorkShowcase';
import Ribbons from '@/components/Ribbons';
import { SOLUTIONS } from '@/data/solutions';
import { Btn, Head, Cta, Products } from '@/components/Ui';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FAQS, PROCESS, SERVICES, SITE, STACK, STATS, WORK } from '@/data/site';
import { PACKAGE, FROM } from '@/data/pricing';

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Home() {
  return (
    <>
      <Seo title="Custom Software & Websites for a Fixed Price" description="Custom software and websites built for a fixed price: web apps, SaaS, LMS, e-commerce and AI. See your estimate in 60 seconds, exact quote in 24 hours." schema={faqSchema} />

      {/* HERO */}
      <section className="hero-x relative overflow-hidden">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="grid-lines absolute inset-0 -z-10" aria-hidden="true" />
        <Ribbons className="ribbons-home-r" strands={60} angle={0.45} />
        <Ribbons className="ribbons-home-l" strands={50} angle={0.55} speed={0.8} />
        <div className="shell relative pt-36 text-center lg:pt-44">
          <Link to="/products" className="pill mx-auto" data-reveal><span className="pill-dot" /> New: Velo AI builds online shops from your voice <Icon className="fa-solid fa-chevron-right text-[9px] text-slate" /></Link>
          <h1 className="h1 mx-auto mt-8 max-w-5xl !text-[clamp(2.4rem,6.2vw,5rem)]" data-reveal>
            Custom software and websites,<br className="hidden sm:block" /> <span className="text-grad">built for a fixed price.</span>
          </h1>
          <p className="lead mx-auto mt-7 max-w-2xl" data-reveal>
            See your estimate in 60 seconds.<br className="hidden sm:block" /> Get an exact quote within 24 hours.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3" data-reveal>
            <Btn to="/pricing" arrow className="h-12 px-7 text-base">Get my price</Btn>
            <Btn to="/work" variant="ghost" className="h-12 px-7 text-base">See our work</Btn>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate" data-reveal>
            <span className="flex items-center gap-1.5"><span className="flex text-amber-400">{[...Array(5)].map((_, i) => <Icon key={i} className="fa-star text-xs" />)}</span><span className="font-medium text-ink">5.0</span> client rating</span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span>Clients in 17 countries</span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span>Reply within 24 hours</span>
          </div>
          <div className="globe-crop relative mx-auto mt-10 aspect-[900/400] max-w-[900px] overflow-hidden" data-reveal><div className="relative">
            <div className="globe-glow" aria-hidden="true" />
            <HeroGlobe />
          </div></div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="shell py-8" aria-label="Clients and projects">
        <p className="text-center text-sm text-slate">Websites and software we have built for</p>
        <ul className="client-strip mt-5">
          {WORK.filter((w) => !/concept|preview/i.test(w.status || '') && w.slug !== 'bd3schools').map((w) => <li key={w.slug}><Link to={`/work/${w.slug}`} title={`${w.title} case study`}>{w.logo ? <img src={w.logo} alt={w.title} height="28" loading="lazy" decoding="async" /> : <span>{w.title}</span>}</Link></li>)}
        </ul>
      </section>

      {/* PLATFORMS */}
      <Platforms />

      {/* WORK: strongest projects first */}
      <WorkShowcase />


      {/* STATS */}
      <section className="shell grid grid-cols-2 divide-x border-x md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="px-6 py-14 text-center md:px-8" data-reveal>
            <p className="stat"><Counter value={s.n} decimals={s.d || 0} suffix={s.s} /></p>
            <p className="mt-1 text-sm text-slate">{s.l}</p>
          </div>
        ))}
      </section>

      {/* SERVICES */}
      <section className="section relative overflow-hidden border-t bg-mist">
        <Ribbons className="ribbons-side" strands={55} angle={0.5} />
        <div className="shell relative">
          <Head eyebrow="Capabilities" title="One partner for everything digital." lead="Strategy, design, engineering and growth: modular services that work as one system." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/services#${s.slug}`} className="spot group relative bg-white p-8 transition hover:bg-white/60" data-reveal>
                <span className="icon-box"><Icon className={s.icon} /></span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-slate">{s.short}</p>
                <span className="link-x mt-6 text-sm">Learn more <Icon className="fa-solid fa-arrow-right arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD (keyword hub, internal links) */}
      <section className="section border-t">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Head eyebrow="What we build" title="Software, websites and platforms of every kind." lead="Tell us what you need. Chances are we have built it before." />
            <Btn to="/solutions" variant="ghost" arrow>All solutions</Btn>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTIONS.map((s) => (
              <Link key={s.slug} to={`/solutions/${s.slug}`} className="group flex flex-col gap-4 bg-white p-6 transition hover:bg-mist" data-reveal>
                <Icon className={`${s.icon} text-lg text-brand-500`} />
                <span className="text-[15px] text-ink">{s.name}</span>
                <span className="mt-auto flex items-center gap-1.5 text-xs text-slate transition group-hover:text-brand-600">Learn more <Icon className="fa-solid fa-arrow-right arrow text-[10px]" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}      <section className="section">
        <div className="shell">
          <Head eyebrow="Our products" title="We build our own products, too." lead="Shipping our own software keeps our craft sharp. The same engineering goes into every client project." />
          <div className="mt-16"><Products /></div>
        </div>
      </section>

      {/* PRICING: featured package + calculator */}
      <section className="section pt-0">
        <div className="shell grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Link to={`/packages/${PACKAGE.slug}`} className="price-card group block" data-reveal>
            <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
            <p className="relative text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Most popular · {PACKAGE.name}</p>
            <p className="relative mt-4 max-w-lg text-[clamp(1.6rem,3vw,2.3rem)] leading-tight tracking-tight text-white">Website, full SEO, social media and digital marketing. Live in {PACKAGE.days} days.</p>
            <div className="relative mt-8 flex flex-wrap items-end justify-between gap-4">
              <p className="text-5xl tabular-nums tracking-[-0.03em] text-white">${PACKAGE.price.toLocaleString('en-US')}</p>
              <span className="link-x !text-white">See what's included <Icon className="fa-solid fa-arrow-right arrow" /></span>
            </div>
          </Link>
          <Link to="/pricing" className="plan-card group flex flex-col" data-reveal>
            <span className="icon-tile"><Icon className="fa-solid fa-chart-line" /></span>
            <p className="mt-5 text-xl tracking-tight text-ink">Know your cost in 60 seconds</p>
            <p className="mt-2 text-[15px] leading-6 text-slate">Pick a service and features, see a real price range and timeline, then lock in a fixed price.</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {FROM.slice(0, 6).map((f) => <li key={f.id} className="flex justify-between gap-2 text-slate"><span className="truncate">{f.name}</span><span className="tabular-nums text-ink">${f.from.toLocaleString('en-US')}+</span></li>)}
            </ul>
            <span className="link-x mt-auto pt-6">Open the cost calculator <Icon className="fa-solid fa-arrow-right arrow" /></span>
          </Link>
        </div>
      </section>

      {/* SHOWREEL (video loads only when scrolled into view) */}
      <section className="pb-24">
        <div className="shell">
          <div className="reel" data-scale>
            <video data-src="/videos/globe.mp4" poster="/videos/globe-poster.jpg" muted loop playsInline preload="none" aria-label="Rotating glass Earth globe" />
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Client reviews" title="Don't take our word for it." />
          <div className="mt-12"><Reviews /></div>
          <div className="mt-8"><Btn to="/company#reviews" variant="ghost" arrow>Read all reviews</Btn></div>
        </div>
      </section>
      {/* PROCESS + STACK */}
      <section className="section">
        <div className="shell">
          <Head eyebrow="Process" title="From kickoff to launch, without the chaos." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <div key={p.t} className="bg-white p-8" data-reveal>
                <span className="mono text-xs text-brand-500">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-6 text-slate">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-wrap justify-center gap-2" data-reveal>
            {STACK.map((s) => <span key={s} className="rounded-full border px-4 py-1.5 text-sm text-slate">{s}</span>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Head eyebrow="FAQ" title="Questions, answered." />
          <Accordion type="single" collapsible className="border-t" data-reveal>
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="py-6 text-[17px] font-medium hover:no-underline focus-visible:ring-0">{f.q}</AccordionTrigger>
                <AccordionContent className="text-[15px] leading-7 text-slate">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Cta />
    </>
  );
}