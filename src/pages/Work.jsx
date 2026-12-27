import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { PageHero, Head, Cta } from '@/components/Ui';
import DeviceStage from '@/components/DeviceStage';
import CaseShowcase from '@/components/CaseStudy';
import { WORK } from '@/data/site';

const FILTERS = [
  ['All', () => true],
  ['Fintech & Finance', (w) => /Fintech|Mortgage/.test(w.type)],
  ['Education', (w) => /Educ|EdTech|Childcare/.test(w.type)],
  ['Commerce', (w) => /commerce|Retail/i.test(w.type)],
  ['Industrial', (w) => /Energy/.test(w.type)],
];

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
          <div><dt>Status</dt><dd>{w.url ? 'Live' : 'Delivered'}</dd></div>
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {w.url && <a href={w.url} target="_blank" rel="noopener" className="btn-proj">Visit live site <Icon className="fa-solid fa-arrow-up-right-from-square text-xs" /></a>}
          <Link to="/contact" className="text-sm text-ink underline decoration-line underline-offset-4 transition hover:decoration-brand-500">Build something similar</Link>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [f, setF] = useState(0);
  const cases = WORK.filter((w) => w.features);
  const list = WORK.filter((w) => !w.features).filter(FILTERS[f][1]);
  return (
    <>
      <PageHero
        seo={{ title: 'Work: Client Websites, Platforms & Case Studies', description: 'Websites and software Nexolio IT has built for clients in fintech, mortgage, energy, healthcare education, childcare and retail across the USA, Canada, UK, Nigeria and Australia.', schema }}
        eyebrow="Work"
        title={<>Built for real businesses, <span className="text-grad">in every sector.</span></>}
        lead="From escrow fintech in Lagos to mortgage brokers in California and energy tech in Alberta, here's a selection of what we've shipped."
      />

      {/* CLIENT WEBSITES */}
      <section className="section pt-4">
        <div className="shell">
          <div className="mb-10 flex flex-wrap gap-2" role="tablist">
            {FILTERS.map(([label], i) => (
              <button key={label} role="tab" aria-selected={f === i} onClick={() => setF(i)}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${f === i ? 'border-ink bg-ink text-white' : 'text-slate hover:border-ink/30 hover:text-ink'}`}>{label}</button>
            ))}
          </div>
          <div className="space-y-24 lg:space-y-32">
            {list.map((w, n) => <Project key={w.slug} w={w} n={WORK.filter((x) => !x.features).indexOf(w)} flip={n % 2 === 1} />)}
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
