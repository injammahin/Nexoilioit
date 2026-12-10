import Icon from '@/components/Icon';
import { PageHero, Btn, Cta } from '@/components/Ui';
import { SERVICES } from '@/data/site';
import ServiceVisual from '@/components/ServiceVisual';

const schema = {
  '@context': 'https://schema.org', '@type': 'ItemList',
  itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: s.title, description: s.long, provider: { '@id': 'https://nexolioit.com/#org' } } })),
};

export default function Services() {
  return (
    <>
      <PageHero
        seo={{ title: 'Services: Web Development, SaaS, AI Automation & SEO', description: 'Web platforms, SaaS engineering, AI automation, e-commerce, SEO and lead generation for companies in the USA, Canada, UK and Nigeria.', schema }}
        eyebrow="Services"
        title={<>Everything you need to <span className="text-grad">build and grow</span> online.</>}
        lead="Senior teams for design, engineering and growth. Engage one service or combine them into a complete product squad."
      />
      <section className="section pt-8">
        <div className="shell grid gap-28">
          {SERVICES.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2">
              <div className={i % 2 ? 'lg:order-2' : ''} data-reveal>
                <span className="icon-box"><Icon className={s.icon} /></span>
                <p className="eyebrow mt-6">0{i + 1}</p>
                <h2 className="h3">{s.title}</h2>
                <p className="lead mt-4">{s.long}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.points.map((p) => <li key={p} className="flex items-center gap-2.5 text-[15px]"><span className="bullet" /> {p}</li>)}
                </ul>
                <Btn to={`/contact?service=${encodeURIComponent(s.title)}`} className="mt-9" arrow>Get a proposal</Btn>
              </div>
              <ServiceVisual slug={s.slug} />
            </article>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
