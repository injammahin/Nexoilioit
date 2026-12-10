import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import Ribbons from '@/components/Ribbons';
import { Btn, Cta } from '@/components/Ui';
import { SITE } from '@/data/site';
import { POSTS } from '@/data/blog';
import { SOLUTIONS } from '@/data/solutions';
import { fmt } from '@/pages/Insights';
import NotFound from '@/pages/NotFound';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const parse = (body) => body.split(/\n\n+/).map((b) => {
  if (b.startsWith('## ')) return { t: 'h2', text: b.slice(3), id: slugify(b.slice(3)) };
  if (b.split('\n').every((l) => l.startsWith('- '))) return { t: 'ul', items: b.split('\n').map((l) => l.slice(2)) };
  return { t: 'p', text: b };
});

function InlineCta({ sol }) {
  return (
    <aside className="post-cta not-prose">
      <p className="text-xs uppercase tracking-[.12em] text-brand-600">Free estimate</p>
      <p className="mt-2 text-xl tracking-tight text-ink">Need {sol.name.toLowerCase()} for your business?</p>
      <p className="mt-1.5 text-[15px] leading-6 text-slate">Tell us what you need and get a fixed-price proposal within 24 hours.</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Btn to={`/contact?service=${encodeURIComponent(sol.name)}`} arrow>Get my estimate</Btn>
        <Btn to={`/solutions/${sol.slug}`} variant="ghost">Learn about {sol.name}</Btn>
      </div>
    </aside>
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

export default function Post() {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  const [active, setActive] = useState('');
  const blocks = p ? parse(p.body) : [];
  const toc = blocks.filter((b) => b.t === 'h2');

  useEffect(() => {
    if (!toc.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-20% 0px -70% 0px' });
    toc.forEach((h) => { const el = document.getElementById(h.id); el && io.observe(el); });
    return () => io.disconnect();
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p) return <NotFound />;
  const sol = SOLUTIONS.find((s) => s.slug === p.sol) || SOLUTIONS[0];
  const url = `${SITE.url}/insights/${p.slug}`;
  const related = [...POSTS.filter((x) => x.slug !== p.slug && x.category === p.category), ...POSTS.filter((x) => x.slug !== p.slug && x.category !== p.category && x.sol === p.sol)].slice(0, 3);
  const ctaAt = toc.length > 2 ? blocks.indexOf(toc[2]) : -1;

  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: p.title, description: p.description, image: { '@type': 'ImageObject', url: SITE.url + p.cover, width: 1200, height: 630 },
    datePublished: p.date, dateModified: p.date, articleSection: p.category, keywords: p.keywords.join(', '), wordCount: p.words, inLanguage: 'en',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }, url,
    author: { '@type': 'Organization', name: 'Nexolio IT', url: SITE.url }, publisher: { '@id': `${SITE.url}/#org` },
    about: { '@type': 'Service', name: sol.name, url: `${SITE.url}/solutions/${sol.slug}` },
  };

  return (
    <>
      <Seo fullTitle={`${p.meta} | Nexolio IT`} title={p.title} crumb={p.title} trail={[['Insights', '/insights']]} description={p.description} image={p.cover} type="article" keywords={p.keywords}
        article={{ published: p.date, section: p.category, tags: p.keywords }} schema={schema} />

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
              <span className="flex items-center gap-2.5"><img src="/apple-touch-icon.png" alt="" width="28" height="28" className="size-7 rounded-full border" /><span className="text-ink">Nexolio IT team</span></span>
              <time dateTime={p.date}>{fmt(p.date)}</time><span>{p.read}</span>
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
                {blocks.map((b, i) => (
                  <div key={i} className="contents">
                    {i === ctaAt && <InlineCta sol={sol} />}
                    {b.t === 'h2' ? <h2 id={b.id} className="scroll-mt-28">{b.text}</h2> : b.t === 'ul' ? <ul>{b.items.map((it) => <li key={it}>{it}</li>)}</ul> : <p>{b.text}</p>}
                  </div>
                ))}
              </div>
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y py-5">
                <div className="flex flex-wrap gap-1.5">{p.keywords.slice(0, 3).map((k) => <span key={k} className="rounded-full bg-mist px-3 py-1 text-xs text-slate">{k}</span>)}</div>
                <Share url={url} title={p.title} />
              </div>
              <div className="mt-8 flex items-start gap-4 rounded-[5px] border bg-mist p-6">
                <img src="/apple-touch-icon.png" alt="" width="48" height="48" className="size-12 rounded-full border bg-white" />
                <div><p className="text-ink">Written by the Nexolio IT team</p><p className="mt-1 text-sm leading-6 text-slate">We design and build websites, SaaS products and custom software for businesses in the USA, UK, Canada, Nigeria and beyond. <Link to="/company" className="text-brand-600 underline underline-offset-2">About us</Link></p></div>
              </div>
            </div>

            {/* sticky lead card */}
            <aside className="lg:col-span-2 xl:col-span-1">
              <div className="post-lead sticky top-28">
                <p className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Work with us</p>
                <p className="mt-3 text-xl leading-snug tracking-tight">Get a free estimate for your {sol.name.toLowerCase()} project.</p>
                <ul className="mt-5 grid gap-2.5 text-sm text-white/70">
                  {['Reply within 24 hours', 'Fixed-price proposal', 'You own 100% of the code', '5.0 rating from clients'].map((x) => <li key={x} className="flex items-center gap-2.5"><span className="h-px w-3 bg-[#b9a4ff]" />{x}</li>)}
                </ul>
                <Btn to={`/contact?service=${encodeURIComponent(sol.name)}`} arrow className="mt-6 h-11 w-full justify-center">Start my project</Btn>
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
      <Cta />
    </>
  );
}
