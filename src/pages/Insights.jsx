import { Link } from 'react-router-dom';
import { PageHero } from '@/components/Ui';
import { POSTS } from '@/data/site';

export const fmt = (d) => new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

export default function Insights() {
  return (
    <>
      <PageHero
        seo={{ title: 'Insights: Web Performance, AI & Growth', description: 'Practical articles from Nexolio IT on web performance, AI automation, SEO and conversion.' }}
        eyebrow="Insights"
        title={<>Notes on building <span className="text-grad">better software.</span></>}
        lead="Practical ideas on performance, AI and growth from the team at Nexolio IT."
      />
      <section className="section pt-8">
        <div className="shell grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <Link key={p.slug} to={`/insights/${p.slug}`} className="card-x group overflow-hidden p-0" data-reveal>
              <div className="aspect-[16/10] overflow-hidden bg-mist"><img src={p.cover} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
              <div className="p-7">
                <p className="text-sm text-slate"><span className="font-medium text-brand-500">{p.category}</span> · {p.read}</p>
                <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{p.title}</h2>
                <p className="mt-3 text-[15px] leading-6 text-slate">{p.excerpt}</p>
                <p className="mt-5 text-xs text-slate">{fmt(p.date)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
