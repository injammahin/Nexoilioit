import { useState } from 'react';
import Icon from '@/components/Icon';
import { PageHero, Head, Cta } from '@/components/Ui';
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
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {list.map((w) => {
              const Tag = w.url ? 'a' : 'div';
              return (
                <Tag key={w.slug} {...(w.url && { href: w.url, target: '_blank', rel: 'noopener' })} className="group swap-in block">
                  <div className="overflow-hidden rounded-[5px] border bg-white transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-30px_rgba(10,37,64,.3)]">
                    <div className="flex items-center gap-1.5 border-b bg-mist px-3 py-2">
                      <span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" /><span className="size-2 rounded-full bg-line" />
                      {w.url && <span className="ml-3 truncate text-[11px] text-slate">{w.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>}
                    </div>
                    <div className="aspect-[16/9] overflow-hidden bg-mist">
                      <img src={w.cover} alt={`${w.title}, ${w.type} website by Nexolio IT`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold tracking-tight">{w.title}</h2>
                      <p className="mt-1 text-sm text-slate">{w.type} · {w.country}</p>
                    </div>
                    {w.url && <Icon className="fa-arrow-right -rotate-45 mt-1.5 text-sm text-slate transition group-hover:text-brand-500" />}
                  </div>
                  <p className="mt-3 text-[15px] leading-6 text-slate">{w.summary}</p>
                </Tag>
              );
            })}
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
