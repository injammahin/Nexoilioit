import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { PageHero, Head, Cta } from '@/components/Ui';
import DeviceStage from '@/components/DeviceStage';
import CaseShowcase from '@/components/CaseStudy';
import { WORK, WORK_INDUSTRIES } from '@/data/site';
import { SOLUTIONS } from '@/data/solutions';

const SERVICE_OF = (w) => SOLUTIONS.find((s) => s.slug === w.sol);
const SERVICES_USED = SOLUTIONS.filter((s) => WORK.some((w) => w.sol === s.slug));
export const statusOf = (w) => w.status || (w.url ? 'Live' : 'Delivered');


const schema = {
  '@context': 'https://schema.org', '@type': 'ItemList',
  itemListElement: WORK.map((w, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: w.title, description: w.summary, ...(w.url && { url: w.url }), creator: { '@id': 'https://nexolioit.com/#org' } } })),
};

// One case per row: a tinted stage with a browser + phone mockup, and an editorial panel beside it.
function Project({ w, n, flip }) {
  const [industry, niche] = w.type.split(' · ');
  return (
    <article className={`proj grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`} data-reveal>
      <DeviceStage w={w} n={n} />

      <div className="min-w-0">
        <p className="eyebrow">{String(n + 1).padStart(2, '0')} / {industry}</p>
        <h2 className="h3">{w.title}</h2>
        <p className="mt-4 text-lg leading-8 text-slate">{w.summary}</p>
        <dl className="proj-meta mt-8">
          <div><dt>Industry</dt><dd>{industry}</dd></div>
          <div><dt>Focus</dt><dd>{niche || 'Website'}</dd></div>
          <div><dt>Market</dt><dd>{w.country.replace(/^\S+\s/, '')}</dd></div>
          <div><dt>Our role</dt><dd>{(w.role || ['Design', 'Development']).join(', ')}</dd></div>
          <div><dt>Status</dt><dd>{statusOf(w)}</dd></div>
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {w.url && <a href={w.url} target="_blank" rel="noopener" className="btn-proj">Visit live site <Icon className="fa-solid fa-arrow-up-right-from-square text-xs" /></a>}
          <Link to={`/work/${w.slug}`} className="text-sm text-ink underline decoration-line underline-offset-4 transition hover:decoration-brand-500">Read the case study</Link>
          {SERVICE_OF(w) && <Link to={`/solutions/${w.sol}`} className="text-sm text-slate hover:text-brand-600">Service: {SERVICE_OF(w).name}</Link>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [ind, setInd] = useState('');
  const [svc, setSvc] = useState('');
  const cases = WORK.filter((w) => w.gallery);
  const list = WORK.filter((w) => (!ind || w.industry === ind) && (!svc || w.sol === svc));
  return (
    <>
      <PageHero
        seo={{ title: 'Work: Client Websites, Platforms & Case Studies', description: 'Websites and software Nexolio IT built for clients in fintech, mortgage, energy, healthcare education, childcare and retail in the USA, Canada, UK and Australia.', schema }}
        eyebrow="Work"
        title={<>Built for real businesses, <span className="text-grad">in every sector.</span></>}
        lead="From escrow fintech in Lagos to a nightclub in Florida and energy tech in Alberta. Filter by industry or service, and see exactly what we did on each."
      />

      {/* CLIENT WEBSITES */}
      <section className="section pt-4">
        <div className="shell">
          <div className="work-filters mb-12">
            <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-sm text-slate">Industry</span>
              {['', ...WORK_INDUSTRIES].map((x) => <button key={x || 'all'} type="button" aria-pressed={ind === x} onClick={() => setInd(x)} className={`rounded-full border px-4 py-1.5 text-sm transition ${ind === x ? 'border-ink bg-ink text-white' : 'text-slate hover:border-ink/30 hover:text-ink'}`}>{x || 'All'}</button>)}</div>
            <div className="mt-3 flex flex-wrap items-center gap-2"><span className="mr-1 text-sm text-slate">Service</span>
              {[{ slug: '', name: 'All' }, ...SERVICES_USED].map((x) => <button key={x.slug || 'all'} type="button" aria-pressed={svc === x.slug} onClick={() => setSvc(x.slug)} className={`rounded-full border px-4 py-1.5 text-sm transition ${svc === x.slug ? 'border-brand-500 bg-brand-500 text-white' : 'text-slate hover:border-ink/30 hover:text-ink'}`}>{x.name}</button>)}</div>
            <p className="mt-4 text-sm text-slate">{list.length} project{list.length === 1 ? '' : 's'}</p>
          </div>
          <div className="space-y-24 lg:space-y-32">
            {list.map((w, n) => <Project key={w.slug} w={w} n={WORK.indexOf(w)} flip={n % 2 === 1} />)}
            {!list.length && <p className="text-slate">No project matches both filters yet. <button type="button" className="text-brand-600 underline" onClick={() => { setInd(''); setSvc(''); }}>Show all</button></p>}
          </div>
        </div>
      </section>

      {/* SOFTWARE SHOWCASE */}
      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="Software engineering" title="Platforms we've engineered." lead="Real-time 3D, data intelligence and complete online schools. Hover to pause, click a tab to explore." />
          <div className="mt-12"><CaseShowcase cases={cases} /></div>
        </div>
      </section>
      <Cta />
    </>
  );
}
