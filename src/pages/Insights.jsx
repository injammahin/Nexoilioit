import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import Ribbons from '@/components/Ribbons';
import { Btn } from '@/components/Ui';
import { SITE } from '@/data/site';
import { POSTS, CATEGORIES } from '@/data/blog';
import { SOLUTIONS } from '@/data/solutions';

export const fmt = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const schema = {
  '@context': 'https://schema.org', '@type': 'Blog', name: 'Nexolio IT Insights', url: `${SITE.url}/insights`,
  description: 'Guides on software, website, SaaS, ERP, LMS, e-commerce and AI development costs, comparisons and best practices.',
  publisher: { '@id': `${SITE.url}/#org` },
  blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/insights/${p.slug}`, datePublished: p.date, image: SITE.url + p.cover })),
};

function Card({ p }) {
  return (
    <Link to={`/insights/${p.slug}`} className="blog-card swap-in group">
      <div className="overflow-hidden rounded-[4px]"><img src={p.cover} alt={p.title} width="1200" height="630" loading="lazy" className="aspect-[1200/630] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
        <p className="flex items-center gap-2 text-xs text-slate"><span className="text-brand-600">{p.category}</span><span className="size-1 rounded-full bg-line" />{p.read}</p>
        <h2 className="mt-2.5 text-[19px] leading-snug tracking-tight text-ink transition group-hover:text-brand-600">{p.title}</h2>
        <p className="mt-2 line-clamp-2 text-[15px] leading-6 text-slate">{p.description}</p>
        <p className="mt-auto flex items-center justify-between pt-5 text-xs text-slate"><time dateTime={p.date}>{fmt(p.date)}</time><span className="flex items-center gap-1.5 text-brand-600 opacity-0 transition group-hover:opacity-100">Read <Icon className="fa-solid fa-arrow-right text-[10px]" /></span></p>
      </div>
    </Link>
  );
}

function LeadBanner({ i }) {
  const copy = [
    ['Planning a software or website project?', 'Get a fixed-price estimate within 24 hours. Free, no obligation.'],
    ['Have an idea you want built?', 'Talk to a senior engineer about scope, timeline and budget in a free 30-minute call.'],
  ][i % 2];
  return (
    <div className="dark-band swap-in relative col-span-full overflow-hidden rounded-[5px] px-8 py-10 text-white md:px-12">
      <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
      <Ribbons palette="dark" strands={36} angle={-0.5} className="ribbons-cta" />
      <div className="relative flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl"><p className="text-2xl tracking-tight md:text-3xl">{copy[0]}</p><p className="mt-2 text-white/60">{copy[1]}</p></div>
        <div className="flex flex-wrap gap-3">
          <Btn to="/contact" arrow className="h-12 px-6">Get a fixed price in 24 hours</Btn>
          <Btn href={`https://wa.me/${SITE.whatsapp}`} variant="ghost" className="h-12 border-white/20 bg-white/10 px-6 text-white hover:bg-white/20 hover:text-white"><Icon className="fa-brands fa-whatsapp" /> WhatsApp</Btn>
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = useMemo(() => POSTS.filter((p) => (cat === 'All' || p.category === cat) && (!q || (p.title + p.description + p.keywords.join(' ')).toLowerCase().includes(q.toLowerCase()))), [cat, q]);
  const filtered = cat !== 'All' || q;
  const [hero, ...rest] = list;
  // Show 10 at a time; load 10 more as the reader nears the end of the list.
  const PAGE = 10;
  const [shown, setShown] = useState(PAGE);
  const sentinel = useRef(null);
  useEffect(() => setShown(PAGE), [cat, q]);
  const pool = filtered ? list : rest;
  const visible = pool.slice(0, filtered ? shown : shown - 1);
  const more = visible.length < pool.length;
  useEffect(() => {
    if (!more || !sentinel.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown((n) => n + PAGE), { rootMargin: '800px 0px' });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [more, shown]);

  return (
    <>
      <Seo title="Insights: Software, Website & AI Development Guides" description="Practical guides on software, website, SaaS, ERP, LMS, e-commerce and AI development: costs, comparisons and checklists from the Nexolio IT team." schema={schema} crumb="Insights" />

      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <Ribbons className="ribbons-hero" />
        <div className="shell relative pb-12 pt-40 lg:pt-44">
          <p className="eyebrow" data-reveal>Insights</p>
          <h1 className="h1 max-w-4xl" data-reveal>Guides for building <span className="text-grad">better software.</span></h1>
          <p className="lead mt-5 max-w-2xl" data-reveal>Costs, comparisons and checklists to help you plan websites, apps and platforms with confidence.</p>
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center" data-reveal>
            <label className="relative w-full max-w-md">
              <Icon className="fa-solid fa-globe pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xs text-slate" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${POSTS.length} articles…`} aria-label="Search articles" className="field-x h-12 rounded-full bg-white/90 pl-10 backdrop-blur" />
            </label>
            <div className="flex flex-wrap gap-2" role="tablist">
              {['All', ...CATEGORIES].map((c) => <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`chip-x ${cat === c ? 'is-on' : ''}`}>{c}</button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-6">
        <div className="shell">
          {!list.length && <p className="py-20 text-center text-slate">No articles match your search. <button type="button" className="text-brand-600" onClick={() => { setQ(''); setCat('All'); }}>Clear filters</button></p>}

          {hero && !filtered && (
            <Link to={`/insights/${hero.slug}`} className="blog-feature swap-in group">
              <div className="overflow-hidden rounded-[4px]"><img src={hero.cover} alt={hero.title} width="1200" height="630" fetchPriority="high" className="aspect-[1200/630] w-full object-cover transition duration-700 group-hover:scale-[1.02]" /></div>
              <div className="flex flex-col justify-center p-2 lg:p-6">
                <p className="flex items-center gap-2 text-xs text-slate"><span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-600">Featured</span>{hero.category} · {hero.read}</p>
                <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] leading-tight tracking-tight text-ink">{hero.title}</h2>
                <p className="mt-4 leading-7 text-slate">{hero.description}</p>
                <span className="link-x mt-6">Read the guide <Icon className="fa-solid fa-arrow-right arrow" /></span>
              </div>
            </Link>
          )}

          <div className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${!filtered ? 'mt-14' : ''}`}>
            {visible.map((p, i) => (
              <Fragment key={p.slug}>
                <Card p={p} />
                {(i + 1) % 9 === 0 && i < visible.length - 1 && <LeadBanner i={Math.floor(i / 9)} />}
              </Fragment>
            ))}
          </div>
          {more && (
            <div ref={sentinel} className="mt-14 flex flex-col items-center gap-3">
              <button type="button" onClick={() => setShown((n) => n + PAGE)} className="chip-x !px-6 !py-3">Load more articles</button>
              <p className="text-xs text-slate">Showing {visible.length + (filtered ? 0 : 1)} of {list.length}</p>
            </div>
          )}
        </div>
      </section>

      {/* Full archive: plain links to every guide, so readers (and search engines) can reach all of them. */}
      <section className="section border-t" aria-labelledby="archive-title">
        <div className="shell">
          <p className="eyebrow">Guide library</p>
          <h2 id="archive-title" className="h2 max-w-2xl">All {POSTS.length} guides, by topic.</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
            {CATEGORIES.map((c) => {
              const items = POSTS.filter((p) => p.category === c);
              return (
                <details key={c} className="archive-group" open={items.length <= 8}>
                  <summary className="flex cursor-pointer items-center justify-between gap-3 border-b pb-3 text-[15px] text-ink">
                    <span>{c} <span className="tabular-nums text-slate">({items.length})</span></span><span className="archive-sign text-brand-500" aria-hidden="true">+</span>
                  </summary>
                  <ul className="mt-3 grid gap-2">
                    {items.map((p) => <li key={p.slug}><Link to={`/insights/${p.slug}`} className="text-sm leading-6 text-slate hover:text-brand-600">{p.title}</Link></li>)}
                  </ul>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <p className="eyebrow">Ready to build?</p>
          <h2 className="h2 max-w-2xl">Turn what you just read into a working product.</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTIONS.map((s) => (
              <Link key={s.slug} to={`/solutions/${s.slug}`} className="group flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist"><Icon className={`${s.icon} text-brand-500`} /><span className="flex-1">{s.name}</span></Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
