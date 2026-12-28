import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import NotFound from '@/pages/NotFound';
import { PageHero, Head, Btn } from '@/components/Ui';
import LeadForm from '@/components/LeadForm';
import { FaqList, faqLd, Paras } from '@/components/Blocks';
import { FeaturedCase, ReviewAside, seedOf } from '@/components/Sales';
import SLUGS from '@/data/route-slugs.json';
import { usePageData } from '@/data/pageData';

const COMPARE = SLUGS.compare;
import { SOLUTIONS } from '@/data/solutions';
import { TOOLS, HUBS } from '@/data/growth';
import { SITE } from '@/data/site';
import { priceCta, lower } from '@/lib/wa';

export function ComparePage() {
  const { slug } = useParams();
  const { data, ready } = usePageData('compare', slug);
  if (!ready) return <div className="min-h-screen" />;
  return data ? <Compare c={data} /> : <NotFound />;
}
function Compare({ c }) {
  const sol = SOLUTIONS.find((s) => s.slug === c.sol);
  const tool = TOOLS.find((t) => t.sol === c.sol);
  const hub = HUBS.find((h) => h.sol === c.sol);
  const url = `${SITE.url}/compare/${c.slug}`;
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: c.h1, description: c.description, url, author: { '@id': `${SITE.url}/authors/mahin-nur#person`, '@type': 'Person', name: 'Mahin Nur' }, publisher: { '@id': `${SITE.url}/#org` }, dateModified: '2026-12-28', about: c.options.map((o) => ({ '@type': 'Thing', name: o.name })) },
    faqLd(c.faqs),
  ] };
  return (
    <>
      <PageHero seo={{ title: c.title, description: c.description, schema, trail: [['Comparisons', '/compare']], crumb: c.h1, type: 'article' }} eyebrow="Honest comparison" title={c.h1} lead={c.lead} />

      <section className="section pt-4">
        <div className="shell max-w-4xl">
          <div className="short-answer"><p className="eyebrow">Short answer</p><p className="text-[17px] leading-8 text-ink">{c.short}</p></div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell grid gap-5 lg:grid-cols-3">
          {c.options.map((o) => (
            <div key={o.name} className="card-x">
              <h2 className="text-xl tracking-tight">{o.name}</h2>
              <p className="mt-2 text-[15px] text-ink">{o.best}</p>
              <p className="mt-3 text-sm leading-6 text-slate">{o.cost}</p>
              <p className="mt-6 text-sm text-ink">Pros</p>
              <ul className="mt-2 grid gap-2">{o.pros.map((x) => <li key={x} className="flex gap-2.5 text-sm leading-6 text-slate"><Icon className="fa-solid fa-plus mt-1.5 text-[9px] text-emerald-500" />{x}</li>)}</ul>
              <p className="mt-5 text-sm text-ink">Cons</p>
              <ul className="mt-2 grid gap-2">{o.cons.map((x) => <li key={x} className="flex gap-2.5 text-sm leading-6 text-slate"><Icon className="fa-solid fa-minus mt-1.5 text-[9px] text-rose-400" />{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <h2 className="h3">Side by side</h2>
          <div className="mt-8 overflow-x-auto"><table className="tool-table cmp-table">
            <thead><tr><th /> {c.table.cols.map((x) => <th key={x}>{x}</th>)}</tr></thead>
            <tbody>{c.table.rows.map(([k, ...v]) => <tr key={k}><td className="text-ink">{k}</td>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
          </table></div>
          <p className="mt-4 text-xs text-slate">Third-party prices are approximate public list prices and change often. Check each vendor's site before you decide.</p>
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-n max-w-none">
            <h2 className="h3">How to decide</h2>
            <Paras items={c.body} className="mt-5 text-[16px] leading-8 text-slate" />
            <div className="mt-8 rounded-[5px] border-l-2 border-brand-500 bg-brand-50/50 p-6"><p className="eyebrow">Our verdict</p><p className="text-[16px] leading-7 text-ink">{c.verdict}</p></div>
          </div>
          <aside className="grid content-start gap-6">
            <div className="card-x"><p className="eyebrow">If custom fits</p><p className="text-[15px] text-slate">See prices, process and projects for <Link to={`/solutions/${c.sol}`} className="text-brand-600 underline underline-offset-2">{lower(sol.name)}</Link>.</p>
              <ul className="mt-4 grid gap-2 text-sm">{tool && <li><Link to={`/tools/${tool.slug}`} className="link-x">{tool.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>}{hub && <li><Link to={`/guides/${hub.slug}`} className="link-x">{hub.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>}</ul></div>
            <ReviewAside seed={seedOf(c.slug)} />
          </aside>
        </div>
      </section>

      {c.project && <FeaturedCase slug={c.project} title="A custom build we shipped" />}

      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div><h2 className="h3">Questions</h2><FaqList faqs={c.faqs} className="mt-6" /></div>
          <div className="card-x self-start"><h2 className="text-xl tracking-tight">Not sure which fits?</h2><p className="mt-2 text-sm text-slate">Tell us what you need. We will say honestly if an off-the-shelf tool is the better buy.</p><LeadForm source="compare" service={sol.name} fields={['message']} cta={priceCta(c.sol)} className="mt-5" /></div>
        </div>
      </section>
      <CompareGrid exclude={c.slug} />
    </>
  );
}

export function CompareGrid({ exclude, title = 'More honest comparisons' }) {
  return (
    <section className="section border-t">
      <div className="shell">
        <Head eyebrow="Compare" title={title} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {COMPARE.filter((c) => c.slug !== exclude).map((c) => (
            <Link key={c.slug} to={`/compare/${c.slug}`} className="group flex items-center gap-3 bg-white p-6 text-[15px] text-ink transition hover:bg-mist"><span className="flex-1">{c.h1}</span><Icon className="fa-solid fa-arrow-right text-xs text-slate" /></Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CompareIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: COMPARE.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/compare/${c.slug}`, name: c.h1 })) };
  return (
    <>
      <PageHero seo={{ title: 'Custom vs Off-the-Shelf Software: Honest Comparisons', description: 'Custom LMS vs Moodle, custom store vs Shopify, custom CRM vs HubSpot and more. Honest pros, cons and costs, including when not to go custom.', schema, crumb: 'Comparisons' }}
        eyebrow="Comparisons" title={<>Custom or off the shelf? <span className="text-grad">Honest answers.</span></>}
        lead="We build custom software, but it is not always the right call. These comparisons say clearly when a ready-made tool is the better buy." >
        <Btn to="/tools" variant="ghost" className="h-12 px-7">Free cost calculators</Btn>
      </PageHero>
      <section className="section pt-4">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPARE.map((c) => <Link key={c.slug} to={`/compare/${c.slug}`} className="card-x spot group"><h2 className="text-xl tracking-tight">{c.h1}</h2><p className="mt-2 line-clamp-3 text-[15px] leading-6 text-slate">{c.short}</p><span className="link-x mt-5 text-sm">Read the comparison <Icon className="fa-solid fa-arrow-right arrow" /></span></Link>)}
        </div>
      </section>
    </>
  );
}
