import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy page that can be preloaded: once loaded it renders with no Suspense boundary, so prerender inlines it
// (React outlines big boundaries) and hydration matches.
function page(load, pick = (m) => m.default) {
  let Comp = null;
  const L = lazy(() => load().then((m) => ({ default: (Comp = pick(m)) })));
  const P = (props) => (Comp ? <Comp {...props} /> : <Suspense fallback={<div className="min-h-screen" />}><L {...props} /></Suspense>);
  P.preload = () => load().then((m) => (Comp = pick(m)));
  return P;
}
const Home = page(() => import('@/pages/Home'));
const Insights = page(() => import('@/pages/Insights'));
const Post = page(() => import('@/pages/Post'));
const Services = page(() => import('@/pages/Services'));
const Work = page(() => import('@/pages/Work'));
const CaseStudyPage = page(() => import('@/pages/CaseStudyPage'));
const Products = page(() => import('@/pages/Products'));
const Industries = page(() => import('@/pages/Industries'));
const Company = page(() => import('@/pages/Company'));
const Contact = page(() => import('@/pages/Contact'));
const Legal = page(() => import('@/pages/Legal'));
const SolutionPage = page(() => import('@/pages/Solution'), (m) => m.SolutionPage);
const LocationPage = page(() => import('@/pages/Landing'), (m) => m.LocationPage);
const LocationsIndex = page(() => import('@/pages/Landing'), (m) => m.LocationsIndex);
const IndustryPage = page(() => import('@/pages/Landing'), (m) => m.IndustryPage);
const SolutionsIndex = page(() => import('@/pages/Solution'), (m) => m.SolutionsIndex);
const Pricing = page(() => import('@/pages/Pricing'));
const Package = page(() => import('@/pages/Package'));
const Admin = page(() => import('@/pages/Admin'));

const LAZY = [
  [/^\/?$/, Home],
  [/^\/insights\/?$/, Insights], [/^\/insights\/.+/, Post], [/^\/services/, Services], [/^\/work\/?$/, Work], [/^\/work\/.+/, CaseStudyPage],
  [/^\/products/, Products], [/^\/industries\/?$/, Industries], [/^\/industries\/.+/, IndustryPage], [/^\/company/, Company], [/^\/contact/, Contact],
  [/^\/(privacy|terms)/, Legal], [/^\/pricing/, Pricing], [/^\/packages\//, Package], [/^\/admin/, Admin], [/^\/solutions\/?$/, SolutionsIndex], [/^\/solutions\/.+/, SolutionPage], [/^\/locations\/?$/, LocationsIndex], [/^\/locations\/.+/, LocationPage],
];
/** Load the page chunk for a path before render/hydrate. */
export const preloadRoute = (path) => {
  const page = LAZY.find(([re]) => re.test(path))?.[1].preload() ?? Promise.resolve();
  const post = path.match(/^\/insights\/([^/]+)/);
  // long articles: load the text too, so prerender and hydration render it immediately
  return post ? Promise.all([page, import('@/data/blog').then((m) => m.loadBody(post[1]))]) : page;
};
import Layout from '@/components/Layout';
import NotFound from '@/pages/NotFound';
import { SOLUTIONS } from '@/data/solutions';
import { PLACES, SECTORS } from '@/data/places';
import { WORK } from '@/data/site';

export const ROUTES = ['/', '/services', '/products', '/work', ...WORK.map((w) => `/work/${w.slug}`), '/industries', '/company', '/insights', '/contact', '/privacy', '/terms', '/solutions', '/pricing', '/packages/website-seo-growth-package', '/admin', ...SOLUTIONS.map((s) => `/solutions/${s.slug}`), '/locations', ...PLACES.map((l) => `/locations/${l.slug}`), ...SECTORS.map((x) => `/industries/${x.slug}`)];

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/company" element={<Company />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<Post />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/solutions" element={<SolutionsIndex />} />
        <Route path="/solutions/:slug" element={<SolutionPage />} />
        <Route path="/locations" element={<LocationsIndex />} />
        <Route path="/locations/:slug" element={<LocationPage />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/packages/:slug" element={<Package />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
