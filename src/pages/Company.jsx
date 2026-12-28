import Counter from '@/components/Counter';
import { PageHero, Btn, Head, Cta } from '@/components/Ui';
import { PRINCIPLES, STATS } from '@/data/site';
import WorldMap from '@/components/WorldMap';
import Reviews from '@/components/Reviews';
import Ribbons from '@/components/Ribbons';
import bd3 from '@/assets/products/bd3schools.webp';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { AuthorAvatar } from '@/components/Author';
import { AUTHOR } from '@/data/growth';
import { SITE } from '@/data/site';

export default function Company() {
  return (
    <>
      <PageHero
        seo={{ title: 'Company: About Nexolio IT', description: 'Nexolio IT is a product engineering studio helping companies in the USA, Canada, UK and Nigeria design, build and scale software.' }}
        eyebrow="Company"
        title={<>We make technology <span className="text-grad">feel simple.</span></>}
        lead="Nexolio IT is a product engineering studio. We pair senior designers and engineers with ambitious companies to ship software that is fast, reliable and easy to use."
      >
        <Btn to="/contact" arrow>Work with us</Btn>
        <Btn to="/products" variant="ghost">Our products</Btn>
      </PageHero>

      <section className="shell grid grid-cols-2 divide-x border md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="px-6 py-12 text-center" data-reveal>
            <p className="stat"><Counter value={s.n} decimals={s.d || 0} suffix={s.s} /></p>
            <p className="mt-1 text-sm text-slate">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <div className="mission-visual dark-band relative aspect-[4/3] overflow-hidden rounded-[5px]" data-reveal>
            <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
            <Ribbons palette="dark" strands={45} angle={-0.5} className="ribbons-cta" />
            <div className="mv-frame absolute left-[7%] top-[11%] w-[74%]">
              <div className="flex gap-1.5 px-3 py-2"><i /><i /><i /></div>
              <img src={bd3} alt="bd3schools dashboard built by Nexolio IT" loading="lazy" className="block w-full rounded-[3px]" />
            </div>
            <div className="mv-frame mv-float absolute bottom-[9%] right-[6%] w-[44%]">
              <div className="flex gap-1.5 px-3 py-2"><i /><i /><i /></div>
              <img src="/images/work/sites/midpoint.webp" alt="Midpoint escrow website built by Nexolio IT" loading="lazy" className="block aspect-[16/10] w-full rounded-[3px] object-cover object-top" />
            </div>
            <div className="mv-chip absolute bottom-[12%] left-[7%]"><span className="text-amber-300">★ 5.0</span> client rating</div>
            <div className="mv-chip mv-float absolute right-[8%] top-[6%] [animation-delay:-3s]"><span className="size-1.5 rounded-full bg-emerald-400" /> Clients in 17 countries</div>
          </div>
          <div data-reveal>
            <p className="eyebrow">Our mission</p>
            <h2 className="h2">Simplifying tech for the companies building what's next.</h2>
            <p className="lead mt-5">Great software shouldn't need a huge budget or a year-long roadmap. We combine product thinking, modern engineering and AI to deliver in weeks what used to take months.</p>
          </div>
        </div>
      </section>

      <section className="section border-t" id="founder">
        <div className="shell grid items-center gap-10 lg:grid-cols-[auto_1fr]">
          <AuthorAvatar size="size-32" />
          <div>
            <p className="eyebrow">Founder</p>
            <h2 className="h2">{AUTHOR.name}</h2>
            <p className="mt-1 text-slate">{AUTHOR.role}</p>
            <p className="lead mt-5 max-w-3xl">{AUTHOR.bio}</p>
            <p className="mt-3 text-[15px] text-slate">Studio: {SITE.address}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm"><a href={AUTHOR.linkedin} target="_blank" rel="noopener" className="link-x"><Icon className="fa-brands fa-linkedin" /> LinkedIn</a><Link to={`/authors/${AUTHOR.slug}`} className="link-x">Articles by {AUTHOR.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></div>
          </div>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Principles" title="How we work." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <div key={p.t} className="bg-white p-8" data-reveal>
                <span className="mono text-xs text-brand-500">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 text-[15px] leading-6 text-slate">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="dark-band relative overflow-hidden py-24 text-white lg:py-32">
        <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-8" data-reveal>
            <div className="max-w-2xl">
              <p className="eyebrow !text-[#b9a4ff]">Worldwide</p>
              <h2 className="h2 !text-white">Clients on six continents.</h2>
              <p className="mt-4 text-lg leading-8 text-white/60">From one delivery hub we ship for teams across North America, Europe, Africa, Asia, South America and Australia.</p>
            </div>
            <div className="grid grid-cols-3 gap-8 text-center">
              {[['17', 'Countries'], ['6', 'Continents'], ['24h', 'Reply time']].map(([n, l]) => <div key={l}><p className="text-4xl tracking-tight">{n}</p><p className="mt-1 text-xs uppercase tracking-[.12em] text-white/45">{l}</p></div>)}
            </div>
          </div>
          <div className="mt-16"><WorldMap dark /></div>
          <div className="mt-10 flex flex-wrap justify-center gap-2" data-reveal>
            {['🇺🇸 United States', '🇨🇦 Canada', '🇬🇧 United Kingdom', '🇳🇬 Nigeria', '🇦🇺 Australia', '🇮🇳 India', '🇨🇴 Colombia'].map((c) => <span key={c} className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-sm text-white/75 backdrop-blur">{c}</span>)}
          </div>
        </div>
      </section>

      <section id="reviews" className="section scroll-mt-20 border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Client reviews" title="What our clients say." />
          <div className="mt-8"><Reviews /></div>
        </div>
      </section>
      <Cta />
    </>
  );
}
