import { useLocation } from 'react-router-dom';
import { SITE } from '@/data/site';
import { KEYWORDS } from '@/data/seo-keywords';

const HREFLANG = ['x-default', 'en', 'en-US', 'en-GB', 'en-CA', 'en-AU', 'en-NG', 'en-IE', 'en-NZ', 'en-AE', 'en-SG', 'en-ZA'];

/** React 19 hoists <title>, <meta>, <link> into <head> automatically. */
export default function Seo({ title, description = SITE.description, image = '/images/hero.png', type = 'website', schema, trail = [], crumb, keywords, article, fullTitle, noindex }) {
  const { pathname } = useLocation();
  const url = SITE.url + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''));
  // Google shows about 60 characters: add the brand only when it still fits.
  const brand = (t) => (`${t} | Nexolio IT`.length <= 60 ? `${t} | Nexolio IT` : t);
  const full = fullTitle ? brand(fullTitle.replace(/ \| Nexolio IT$/, '')) : title ? brand(title) : 'Nexolio IT | Web, SaaS & AI Automation Studio';
  keywords = keywords || KEYWORDS[pathname.replace(/\/$/, '') || '/'];
  const img = image.startsWith('http') ? image : SITE.url + image;
  const items = [['Home', '/'], ...trail, [crumb || title, pathname]];
  const crumbs = pathname !== '/' && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + p })),
  };
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords.join(', ')} />}
      {article && <meta property="article:published_time" content={article.published} />}
      {article && <meta property="article:modified_time" content={article.modified || article.published} />}
      {article && <meta property="article:section" content={article.section} />}
      {article?.tags?.map((t) => <meta key={t} property="article:tag" content={t} />)}
      {article && <meta property="og:image:width" content="1200" />}
      {article && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={full} />
      <link rel="canonical" href={url} />
      {/* One English site for every market: tell search engines it serves all of them */}
      {HREFLANG.map((l) => <link key={l} rel="alternate" hrefLang={l} href={url} />)}
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {[crumbs, schema].filter(Boolean).map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  );
}
