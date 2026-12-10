import Icon from '@/components/Icon';
import { Link, useParams } from 'react-router-dom';
import Seo from '@/components/Seo';
import { Gradient } from '@/components/Canvas';
import { Cta } from '@/components/Ui';
import { POSTS, SITE } from '@/data/site';
import { fmt } from '@/pages/Insights';
import NotFound from '@/pages/NotFound';

export default function Post() {
  const { slug } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt,
    image: SITE.url + p.cover, datePublished: p.date, articleSection: p.category,
    author: { '@type': 'Organization', name: 'Nexolio IT', url: SITE.url }, publisher: { '@id': SITE.url + '/#org' },
  };
  return (
    <>
      <Seo title={p.title} description={p.excerpt} image={p.cover} type="article" schema={schema} />
      <article>
        <header className="hero hero-sm grid-lines">
          <Gradient />
          <div className="shell relative max-w-3xl pb-14 pt-40 lg:pt-48">
            <Link to="/insights" className="link-x text-sm" data-reveal><Icon className="fa-solid fa-arrow-left text-xs" /> All insights</Link>
            <p className="mt-8 text-sm text-slate" data-reveal><span className="font-medium text-brand-500">{p.category}</span> · <time dateTime={p.date}>{fmt(p.date)}</time> · {p.read}</p>
            <h1 className="h1 mt-4 !text-[clamp(2.2rem,5vw,3.75rem)]" data-reveal>{p.title}</h1>
            <p className="lead mt-6" data-reveal>{p.excerpt}</p>
          </div>
        </header>
        <div className="shell max-w-3xl">
          <div className="parallax-frame aspect-[16/9]" data-reveal><img src={p.cover} alt={p.title} data-speed="0.05" /></div>
          <div className="prose-n py-14">
            {p.body.map((b) => (<section key={b.h}><h2>{b.h}</h2><p>{b.p}</p></section>))}
          </div>
        </div>
      </article>
      <Cta />
    </>
  );
}
