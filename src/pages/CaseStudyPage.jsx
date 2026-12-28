import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import { Cta } from '@/components/Ui';
import DeviceStage from '@/components/DeviceStage';
import { SOLUTIONS } from '@/data/solutions';
import LeadForm from '@/components/LeadForm';
import { SITE, WORK } from '@/data/site';
import NotFound from '@/pages/NotFound';

// One page per real project. Only facts we hold are shown: results and a client quote
// appear when `results` / `quote` are added to the project in src/data/site.js.
const market = (w) => w.country.replace(/^\S+\s/, '');

export default function CaseStudyPage() {
  const { slug } = useParams();
  const i = WORK.findIndex((x) => x.slug === slug);
  const w = WORK[i];
  if (!w) return <NotFound />;
  const [industry, focus = 'Website'] = w.type.split(' · ');
  const url = `${SITE.url}/work/${w.slug}`;
  const others = [...WORK.slice(i + 1), ...WORK.slice(0, i)].slice(0, 3);
  const schema = {
    '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${w.title} case study`, headline: `${w.title}: ${industry} ${focus.toLowerCase()} by Nexolio IT`,
    description: w.summary, url, image: SITE.url + w.cover, creator: { '@id': `${SITE.url}/#org` }, about: industry,
    ...(w.url ? { mentions: { '@type': 'WebSite', name: w.title, url: w.url } } : {}),
  };
  const services = [focus, ...(w.tech || [])];
  const sol = SOLUTIONS.find((x) => x.slug === w.sol);

  return (
    <>
      <Seo title={`${w.title} Case Study: ${industry} ${focus}`.slice(0, 60)} crumb={w.title} trail={[['Work', '/work']]}
        description={`${w.summary} See how Nexolio IT designed and built it for ${market(w)}.`.slice(0, 165)} image={w.cover} schema={schema}
        keywords={[`${industry.toLowerCase()} website`, `${focus.toLowerCase()} development`, `${w.title} case study`, 'web development case study', 'software development portfolio']} />

      <article>
        <header className="hero hero-sm grid-lines relative overflow-hidden">
          <div className="shell relative pb-10 pt-36 lg:pt-44">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate">
              <Link to="/" className="hover:text-ink">Home</Link><span>/</span><Link to="/work" className="hover:text-ink">Work</Link><span>/</span><span className="text-brand-600">{w.title}</span>
            </nav>
            <p className="eyebrow mt-8">Case study · {industry}</p>
            <h1 className="h1 mt-3 max-w-4xl !text-[clamp(2.1rem,4.6vw,3.6rem)]">{w.title}</h1>
            <p className="lead mt-5 max-w-3xl">{w.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {w.url && <a href={w.url} target="_blank" rel="noopener" className="btn-proj">Visit live site <Icon className="fa-solid fa-arrow-up-right-from-square text-xs" /></a>}
              <a href="#similar" className="btn-proj btn-proj-ghost">Build something similar</a>
            </div>
          </div>
        </header>

        <div className="shell">
          <DeviceStage w={w} n={i} eager />

          <dl className="case-facts mt-10">
            <div><dt>Client</dt><dd>{w.title}</dd></div>
            <div><dt>Industry</dt><dd>{industry}</dd></div>
            <div><dt>Market</dt><dd>{market(w)}</dd></div>
            <div><dt>Scope</dt><dd>{focus}</dd></div>
            <div><dt>Our role</dt><dd>{(w.role || ['Design', 'Development']).join(', ')}</dd></div>
            <div><dt>Status</dt><dd>{w.status || (w.url ? 'Live' : 'Delivered')}</dd></div>
          </dl>

          {w.results?.length > 0 && (
            <section className="case-results mt-12" aria-label="Results">
              {w.results.map(([v, l]) => <div key={l}><p className="text-3xl tracking-tight text-ink">{v}</p><p className="mt-1 text-sm text-slate">{l}</p></div>)}
            </section>
          )}

          <div className="case-body mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <section>
              <h2 className="h3">The brief</h2>
              <p className="mt-4 text-[17px] leading-8 text-slate">{w.challenge || `${w.title} needed ${/^an? /i.test(w.summary) ? w.summary.charAt(0).toLowerCase() + w.summary.slice(1) : w.summary}`}</p>
              {w.solution && <><h2 className="h3 mt-10">What we did</h2><p className="mt-4 text-[17px] leading-8 text-slate">{w.solution}</p></>}
            </section>
            <section>
              <h2 className="h3">{w.features ? 'What we built' : 'Services'}</h2>
              <ul className="case-list mt-4">
                {(w.features || [`${focus} design and development`, 'Responsive layouts for phones, tablets and desktops', 'Technical SEO and fast page loads', 'Lead capture and contact flows', 'Launch, hosting setup and handover']).map((f) => <li key={f}><Icon className="fa-solid fa-plus" /><span>{f}</span></li>)}
              </ul>
              {w.tech && <div className="mt-6 flex flex-wrap gap-2">{services.slice(1).map((t) => <span key={t} className="rounded-full border px-3 py-1 text-xs text-slate">{t}</span>)}</div>}
            </section>
          </div>

          {w.gallery?.length > 0 && (
            <section className="mt-16" aria-label="Screens">
              <h2 className="h3">Screens</h2>
              <div className="case-gallery mt-6">
                {w.gallery.map((g, k) => <img key={g} src={g} alt={`${w.title} screen ${k + 1}`} loading="lazy" width="1200" height="750" />)}
              </div>
            </section>
          )}

          {w.quote && (
            <figure className="case-quote mt-16">
              <blockquote>“{w.quote.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-slate">{w.quote.name}{w.quote.role ? `, ${w.quote.role}` : ''}</figcaption>
            </figure>
          )}

          {sol && (
            <Link to={`/solutions/${sol.slug}`} className="check-cta mt-16">
              <span className="eyebrow !mb-1">Matching service</span>
              <span className="block text-xl tracking-tight text-ink">{sol.name}</span>
              <span className="mt-1 block text-[15px] text-slate">{sol.lead}</span>
              <span className="link-x mt-3 text-sm">See prices, process and what is included <Icon className="fa-solid fa-arrow-right arrow" /></span>
            </Link>
          )}

          <section id="similar" className="post-end mt-16">
            <p className="relative text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Free estimate · 24h reply</p>
            <h2 className="relative mt-2 text-2xl tracking-tight text-white">Want {/^[aeiou]/i.test(focus) ? 'an' : 'a'} {focus.toLowerCase()} like {w.title}?</h2>
            <p className="relative mt-1.5 max-w-lg text-sm leading-6 text-white/60">Tell us about your business. A senior engineer replies within 24 hours with a fixed-price proposal.</p>
            <LeadForm source="case-study" dark service={focus} extra={{ extra: { 'Case study': w.title } }} className="mt-6" />
          </section>

          <section className="mt-20 border-t pt-12" aria-labelledby="more-work">
            <h2 id="more-work" className="h3">More projects</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} to={`/work/${o.slug}`} className="blog-card group">
                  <div className="overflow-hidden rounded-[4px]"><img src={o.cover} alt={o.title} width="1200" height="750" loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" /></div>
                  <div className="px-1 pb-1 pt-4"><p className="text-xs text-brand-600">{o.type}</p><h3 className="mt-1.5 text-lg tracking-tight text-ink group-hover:text-brand-600">{o.title}</h3></div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
      <div className="mt-20"><Cta /></div>
    </>
  );
}
