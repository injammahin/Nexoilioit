import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { SECTORS } from '@/data/places';
import { PageHero, Cta } from '@/components/Ui';
import { INDUSTRIES } from '@/data/site';

export default function Industries() {
  return (
    <>
      <PageHero
        seo={{ title: 'Industries: Fintech, Education, E-commerce, Healthcare & SaaS', description: 'Nexolio IT builds software for fintech, education, retail, healthcare, startups, professional services, travel and logistics.' }}
        eyebrow="Industries"
        title={<>Domain knowledge that <span className="text-grad">shortens the path</span> to launch.</>}
        lead="We have shipped across regulated, high-traffic and fast-moving sectors, so you spend less time explaining and more time building."
      />
      <section className="section pt-8">
        <div className="shell">
          <div className="grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((x) => (
              <article key={x.title} className="spot relative bg-white p-8" data-reveal>
                <span className="icon-box"><Icon className={x.icon} /></span>
                <h2 className="mt-6 text-lg font-semibold tracking-tight">{x.title}</h2>
                <p className="mt-2 text-[15px] leading-6 text-slate">{x.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t bg-mist">
        <div className="shell">
          <p className="eyebrow">Industry guides and pricing</p>
          <h2 className="h3">Explore software for your industry.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((x) => (
              <Link key={x.slug} to={`/industries/${x.slug}`} className="group flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist">
                <Icon className={`${x.icon} text-brand-500`} /><span className="flex-1">{x.name}</span><Icon className="fa-solid fa-arrow-right text-xs text-slate opacity-0 transition group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
