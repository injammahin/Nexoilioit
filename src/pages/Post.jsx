import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import Ribbons from '@/components/Ribbons';
import { Btn, Cta } from '@/components/Ui';
import { SITE, WORK } from '@/data/site';
import { FROM } from '@/data/pricing';
import { POSTS, bodyOf, loadBody } from '@/data/blog';
import LeadForm from '@/components/LeadForm';
import { faqSchema } from '@/components/Faq';
import { SOLUTIONS } from '@/data/solutions';
import { fmt } from '@/pages/Insights';
import NotFound from '@/pages/NotFound';
import QuickQuote, { FeaturePrices } from '@/components/QuickQuote';
import { FeaturedCase } from '@/components/Sales';
import { AuthorAvatar, AuthorBox } from '@/components/Author';
import { AUTHOR, HUBS, TOOLS } from '@/data/growth';
import { listFor } from '@/data/lists';
import REVIEWED from '@/data/reviewed.json';
import { priceCta, lower } from '@/lib/wa';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const parse = (body) => body.split(/\n\n+/).map((b) => b.trim()).filter(Boolean).map((b) => {
  if (b.startsWith('TLDR: ')) return { t: 'tldr', text: b.slice(6) };
  if (b.startsWith('## ')) return { t: 'h2', text: b.slice(3), id: slugify(b.slice(3)) };
  if (b.startsWith('### ')) return { t: 'h3', text: b.slice(4) };
  const lines = b.split('\n');
  if (lines.every((l) => l.startsWith('- '))) return { t: 'ul', items: lines.map((l) => l.slice(2)) };
  if (lines.every((l) => /^\d+\.\s/.test(l))) return { t: 'ol', items: lines.map((l) => l.replace(/^\d+\.\s/, '')) };
  return { t: 'p', text: b };
});

/** Inline markup: [anchor](/internal-path) becomes a router link. */
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
function Inline({ text }) {
  const out = []; let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<Link key={m.index} to={m[2]}>{m[1]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
const plain = (t) => t.replace(LINK, '$1');

/** "## Frequently asked questions" section: ### question + answer paragraphs become FAQ rich results. */
function faqsOf(blocks) {
  const start = blocks.findIndex((b) => b.t === 'h2' && /frequently asked|faq/i.test(b.text));
  if (start < 0) return [];
  const out = [];
  for (const b of blocks.slice(start + 1)) {
    if (b.t === 'h2') break;
    if (b.t === 'h3') out.push([b.text, '']);
    else if (out.length && b.t === 'p') out[out.length - 1][1] += (out[out.length - 1][1] ? ' ' : '') + plain(b.text);
  }
  return out.filter(([, a]) => a);
}

function Block({ b }) {
  if (b.t === 'tldr') return <div className="short-answer not-prose"><p className="eyebrow">Short answer</p><p className="text-[17px] leading-8 text-ink"><Inline text={b.text} /></p></div>;
  if (b.t === 'h2') return <h2 id={b.id} className="scroll-mt-28">{b.text}</h2>;
  if (b.t === 'h3') return <h3>{b.text}</h3>;
  if (b.t === 'ul') return <ul>{b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}</ul>;
  if (b.t === 'ol') return <ol>{b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}</ol>;
  return <p><Inline text={b.text} /></p>;
}

function InlineCta({ sol, money }) {
  return (
    <aside className="post-cta not-prose">
      <p className="text-xs uppercase tracking-[.12em] text-brand-600">{money ? 'Know your budget in 60 seconds' : 'Free estimate'}</p>
      <p className="mt-2 text-xl tracking-tight text-ink">{money ? 'What would this cost for your project?' : `Need ${lower(sol.name)} for your business?`}</p>
      <p className="mt-1.5 text-[15px] leading-6 text-slate">{money ? 'Pick your features below and see a price range, then get an exact fixed price within 24 hours.' : 'Tell us what you need and get a fixed-price proposal within 24 hours.'}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {money ? <Btn href="#estimate" arrow>{priceCta(sol.slug)}</Btn> : <Btn to={`/solutions/${sol.slug}#start`} arrow>{priceCta(sol.slug)}</Btn>}
        <Btn href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nexolio IT, I need a price for ${lower(sol.name)}.`)}`} variant="ghost"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </div>
    </aside>
  );
}

// Phones: the sidebar form sits below the article, so keep a slim bar in reach once the reader is engaged.
function StickyBar({ sol, title }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const end = () => document.querySelector('.post-end');
    const f = () => { const e = end(); const past = window.scrollY > 900; const atForm = e && e.getBoundingClientRect().top < window.innerHeight; const v = past && !atForm; setOn(v); document.body.classList.toggle('bar-on', v); };
    window.addEventListener('scroll', f, { passive: true }); f();
    return () => { window.removeEventListener('scroll', f); document.body.classList.remove('bar-on'); };
  }, []);
  return (
    <div className={`post-bar lg:hidden ${on ? 'is-on' : ''}`} aria-hidden={!on}>
      <a href="#get-estimate" className="post-bar-main" tabIndex={on ? 0 : -1}>Get a fixed price in 24 hours</a>
      <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nexolio IT, I read "${title}" and want to discuss a project.`)}`} target="_blank" rel="noopener" className="post-bar-wa" aria-label="Chat on WhatsApp" tabIndex={on ? 0 : -1}><Icon className="fa-brands fa-whatsapp" /></a>
    </div>
  );
}

// Every article leads to one sales page and one relevant case study.
const CASE_FOR = {
  'website-development': ['greg-deskin', 'ascent', 'fluidstream', 'flexible-learning'], 'landing-page-design': ['greg-deskin', 'ascent'],
  'ecommerce-development': ['mega-carpets', 'keshoriya'], 'lms-development': ['vuy'], 'web-application-development': ['midpoint', 'tiktokslang'],
  'saas-development': ['midpoint', 'tiktokslang'], 'custom-software-development': ['midpoint', 'trafficflow-3d'], 'erp-development': ['midpoint', 'vuy'],
  'cms-development': ['monty-tutor', 'flexible-learning'], 'ai-automation': ['vuy', 'tiktokslang'],
};
const pickCase = (p) => { const l = CASE_FOR[p.sol] || ['midpoint']; let h = 0; for (const c of p.slug) h = (h * 31 + c.charCodeAt(0)) >>> 0; return WORK.find((w) => w.slug === l[h % l.length]) || WORK[0]; };

function NextStep({ p, sol }) {
  const w = pickCase(p);
  const from = FROM.find((x) => x.sol === sol.slug);
  return (
    <section className="post-next not-prose" aria-label="Next step">
      <Link to={`/solutions/${sol.slug}`} className="post-next-card">
        <span className="text-xs uppercase tracking-[.12em] text-brand-600">The service</span>
        <span className="mt-2 block text-xl tracking-tight text-ink">{sol.name}</span>
        {from && <span className="mt-1 block text-sm text-slate">From ${from.from.toLocaleString('en-US')} · about {from.weeks} weeks · fixed price</span>}
        <span className="link-x mt-4 text-sm">See scope and pricing <Icon className="fa-solid fa-arrow-right arrow" /></span>
      </Link>
      <Link to={`/work/${w.slug}`} className="post-next-card post-next-case">
        <img src={w.cover} alt={`${w.title} project`} width="1200" height="750" loading="lazy" />
        <span className="relative"><span className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Case study</span>
          <span className="mt-2 block text-xl tracking-tight text-white">{w.title}</span>
          <span className="mt-1 block text-sm text-white/70">{w.type} · {w.country.replace(/^\S+\s/, '')}</span></span>
      </Link>
    </section>
  );
}

function Share({ url, title }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ['X', `https://twitter.com/intent/tweet?url=${u}&text=${t}`], ['WhatsApp', `https://wa.me/?text=${t}%20${u}`]];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm text-slate">Share</span>
      {links.map(([n, href]) => <a key={n} href={href} target="_blank" rel="noopener" className="chip-x !py-1.5 text-xs">{n}</a>)}
      <button type="button" className="chip-x !py-1.5 text-xs" onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>{copied ? 'Copied' : 'Copy link'}</button>
    </div>
  );
}

/** Cost articles: an instant estimate with the price table by feature and a timeline. */
function MoneyKit({ sol, tool }) {
  return (
    <div className="mt-12 grid gap-8">
      <div><h2 className="text-2xl tracking-tight text-ink">Price table by feature</h2><p className="mt-2 text-[15px] text-slate">Current {lower(sol.name)} prices from our price list. Every proposal uses these numbers.</p><FeaturePrices sol={sol.slug} service={tool?.service} className="mt-5" /></div>
      <QuickQuote sol={sol.slug} service={tool?.service} source="quote-article" title="Get your estimate first" />
      {tool && <p className="text-sm text-slate">Prefer a full page? Open the free <Link to={`/tools/${tool.slug}`} className="text-brand-600 underline underline-offset-2">{tool.name}</Link>, or see a <Link to="/sample-proposal" className="text-brand-600 underline underline-offset-2">sample proposal with a week-by-week timeline</Link>.</p>}
    </div>
  );
}

function ChecklistCta({ list }) {
  return (
    <Link to={`/free/${list.slug}`} className="check-cta mt-10">
      <span className="eyebrow !mb-1">Not ready to buy? Free download</span>
      <span className="block text-xl tracking-tight text-ink">{list.title}</span>
      <span className="mt-1 block text-[15px] text-slate">{list.pitch}</span>
      <span className="link-x mt-4 text-sm">Get the {list.count}-point checklist <Icon className="fa-solid fa-arrow-right arrow" /></span>
    </Link>
  );
}

export default function Post() {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  const [active, setActive] = useState('');
  // Long articles load their text on demand (the prerendered HTML already contains it).
  const [, setLoaded] = useState(0);
  const body = p && bodyOf(p);
  useEffect(() => { if (p && body == null) loadBody(p.slug).then(() => setLoaded((n) => n + 1)); }, [p, body]);
  const blocks = body ? parse(body) : [];
  const faqs = faqsOf(blocks);
  const toc = blocks.filter((b) => b.t === 'h2');

  useEffect(() => {
    if (!toc.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-20% 0px -70% 0px' });
    toc.forEach((h) => { const el = document.getElementById(h.id); el && io.observe(el); });
    return () => io.disconnect();
  }, [slug, toc.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) return <NotFound />;
  const sol = SOLUTIONS.find((s) => s.slug === p.sol) || SOLUTIONS[0];
  const url = `${SITE.url}/insights/${p.slug}`;
  // Neighbours in the same category (wrapping), so internal links spread evenly across every guide.
  const same = POSTS.filter((x) => x.category === p.category);
  const at = same.findIndex((x) => x.slug === p.slug);
  const more = [...same.slice(at + 1), ...same.slice(0, at)].slice(3, 11);
  const related = [...POSTS.filter((x) => x.slug !== p.slug && x.category === p.category), ...POSTS.filter((x) => x.slug !== p.slug && x.category !== p.category && x.sol === p.sol)].slice(0, 3);
  const money = p.category === 'Cost & Pricing' || /cost|price|pricing|budget/.test(p.slug);
  // "Last reviewed" moves only when someone actually reviews the article (src/data/reviewed.json).
  const updated = REVIEWED[p.slug] && REVIEWED[p.slug] > p.date ? REVIEWED[p.slug] : p.date;
  const tool = TOOLS.find((t) => t.sol === sol.slug && t.match.test(p.slug)) || TOOLS.find((t) => t.sol === sol.slug);
  const hub = HUBS.find((h) => h.sol === sol.slug);
  const list = listFor(sol.slug);
  const caseSlug = sol.work?.[0];
  const ctaAt = toc.length > 2 ? blocks.indexOf(toc[Math.floor(toc.length / 2)]) : -1;

  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: p.title, description: p.description, image: { '@type': 'ImageObject', url: SITE.url + p.cover, width: 1200, height: 630 },
    datePublished: p.date, dateModified: updated, articleSection: p.category, keywords: p.keywords.join(', '), wordCount: p.words, inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }, url,
    author: { '@type': 'Person', '@id': `${SITE.url}/authors/${AUTHOR.slug}#person`, name: AUTHOR.name, ...(AUTHOR.photo ? { image: SITE.url + AUTHOR.photo } : {}), jobTitle: AUTHOR.role, url: `${SITE.url}/authors/${AUTHOR.slug}`, sameAs: [AUTHOR.linkedin] }, publisher: { '@id': `${SITE.url}/#org` },
    about: { '@type': 'Service', name: sol.name, url: `${SITE.url}/solutions/${sol.slug}` },
  };
  const schemas = faqs.length ? [schema, faqSchema(faqs)] : schema;

  return (
    <>
      <Seo fullTitle={`${p.meta} | Nexolio IT`} title={p.title} crumb={p.title} trail={[['Insights', '/insights']]} description={p.description} image={p.cover} type="article" keywords={p.keywords}
        article={{ published: p.date, modified: updated, section: p.category, tags: p.keywords }} schema={schemas} />

      <article>
        <header className="hero hero-sm grid-lines relative overflow-hidden">
          <Ribbons className="ribbons-hero" strands={50} />
          <div className="shell relative pb-12 pt-36 lg:pt-44">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate" data-reveal>
              <Link to="/" className="hover:text-ink">Home</Link><span>/</span><Link to="/insights" className="hover:text-ink">Insights</Link><span>/</span><span className="text-brand-600">{p.category}</span>
            </nav>
            <h1 className="h1 mt-6 max-w-4xl !text-[clamp(2.1rem,4.6vw,3.6rem)]" data-reveal>{p.title}</h1>
            <p className="lead mt-5 max-w-3xl" data-reveal>{p.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate" data-reveal>
              <Link to={`/authors/${AUTHOR.slug}`} className="flex items-center gap-2.5"><AuthorAvatar size="size-8" /><span><span className="block text-ink">{AUTHOR.name}</span><span className="block text-xs">{AUTHOR.role}</span></span></Link>
              <time dateTime={p.date}>Published {fmt(p.date)}</time><span>Last reviewed <time dateTime={updated}>{fmt(updated)}</time></span><span>{p.read}</span>
            </div>
          </div>
        </header>

        <div className="shell">
          <div className="overflow-hidden rounded-[5px] border" data-reveal><img src={p.cover} alt={p.title} width="1200" height="630" fetchPriority="high" className="aspect-[1200/630] w-full object-cover" /></div>

          <div className="post-grid py-14">
            {/* table of contents */}
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="text-xs uppercase tracking-[.12em] text-slate">On this page</p>
                <ul className="mt-4 grid gap-1 border-l">
                  {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className={`toc-link ${active === h.id ? 'is-on' : ''}`}>{h.text}</a></li>)}
                </ul>
              </div>
            </nav>

            {/* article body */}
            <div className="min-w-0">
              <div className="prose-n post-body">
                {toc.length > 3 && <details className="post-toc not-prose" open><summary>Contents · {toc.length} sections</summary><ol>{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol></details>}
                {blocks.map((b, i) => (
                  <div key={i} className="contents">
                    {i === ctaAt && <InlineCta sol={sol} money={money} />}
                    <Block b={b} />
                  </div>
                ))}
                {!blocks.length && <div className="grid gap-4" aria-busy="true">{[90, 100, 80, 95, 70].map((w, i) => <div key={i} className="skel" style={{ width: `${w}%` }} />)}</div>}
              </div>
              {money && <MoneyKit sol={sol} tool={tool} />}
              {!money && list && <ChecklistCta list={list} />}
              <NextStep p={p} sol={sol} />
              {hub && <p className="mt-6 text-sm text-slate">More on this topic: <Link to={`/guides/${hub.slug}`} className="text-brand-600 underline underline-offset-2">{hub.name}</Link>, every article in one place.</p>}
              <div className="post-end" id="get-estimate">
                <p className="relative text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Free estimate · 24h reply</p>
                <p className="relative mt-2 text-2xl tracking-tight text-white">Ready to build your {lower(sol.name)} project?</p>
                <p className="relative mt-1.5 max-w-lg text-sm leading-6 text-white/60">Tell us what you need. A senior engineer replies within 24 hours with a fixed-price proposal.</p>
                <LeadForm source="blog" dark service={sol.name} extra={{ extra: { article: p.slug } }} className="mt-6" />
              </div>
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y py-5">
                <div className="flex flex-wrap gap-1.5">{p.keywords.slice(0, 3).map((k) => <span key={k} className="rounded-full bg-mist px-3 py-1 text-xs text-slate">{k}</span>)}</div>
                <Share url={url} title={p.title} />
              </div>
              <AuthorBox />
            </div>

            {/* sticky lead card */}
            <aside className="lg:col-span-2 xl:col-span-1">
              <div className="post-lead sticky top-28">
                <p className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Work with us</p>
                <p className="mt-3 text-xl leading-snug tracking-tight">Get a free estimate for your {lower(sol.name)} project.</p>
                <ul className="mt-5 grid gap-2.5 text-sm text-white/70">
                  {['Reply within 24 hours', 'Fixed-price proposal', 'You own 100% of the code', '5.0 rating from clients'].map((x) => <li key={x} className="flex items-center gap-2.5"><span className="h-px w-3 bg-[#b9a4ff]" />{x}</li>)}
                </ul>
                <LeadForm source="blog-sidebar" dark service={sol.name} fields={[]} cta="Get a fixed price in 24 hours" extra={{ extra: { article: p.slug } }} className="post-lead-form mt-6" />
                <Link to="/pricing" className="mt-4 flex items-center justify-center gap-1.5 text-sm text-white/60 hover:text-white">Or use the cost calculator <Icon className="fa-solid fa-arrow-right text-[10px]" /></Link>
                <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Nexolio IT, I read "${p.title}" and want to discuss a project.`)}`} target="_blank" rel="noopener" className="mt-2.5 flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white/85 transition hover:bg-white/10"><Icon className="fa-brands fa-whatsapp" /> Chat on WhatsApp</a>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section border-t bg-mist">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Keep reading</p><h2 className="h2">Related guides</h2></div><Btn to="/insights" variant="ghost" arrow>All articles</Btn></div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} to={`/insights/${r.slug}`} className="blog-card group" data-reveal>
                  <div className="overflow-hidden rounded-[4px]"><img src={r.cover} alt={r.title} width="1200" height="630" loading="lazy" className="aspect-[1200/630] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>
                  <div className="px-1 pb-1 pt-5"><p className="text-xs text-brand-600">{r.category} · {r.read}</p><h3 className="mt-2 text-lg leading-snug tracking-tight text-ink group-hover:text-brand-600">{r.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      {more.length > 0 && (
        <section className="section border-t pt-14" aria-labelledby="more-guides">
          <div className="shell">
            <p id="more-guides" className="eyebrow">More {p.category.toLowerCase()} guides</p>
            <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
              {more.map((r) => <li key={r.slug}><Link to={`/insights/${r.slug}`} className="group flex items-start gap-3 text-[15px] leading-6 text-slate hover:text-brand-600"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-300" />{r.title}</Link></li>)}
            </ul>
          </div>
        </section>
      )}
      {money && caseSlug && <FeaturedCase slug={caseSlug} title={`A real ${lower(sol.name)} project`} />}
      <Cta />
      <StickyBar sol={sol} title={p.title} />
    </>
  );
}
