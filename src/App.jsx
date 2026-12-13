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
const Products = page(() => import('@/pages/Products'));
const Industries = page(() => import('@/pages/Industries'));
const Company = page(() => import('@/pages/Company'));
const Contact = page(() => import('@/pages/Contact'));
const Legal = page(() => import('@/pages/Legal'));
const SolutionPage = page(() => import('@/pages/Solution'), (m) => m.SolutionPage);
const LocationPage = page(() => import('@/pages/Solution'), (m) => m.LocationPage);
const SolutionsIndex = page(() => import('@/pages/Solution'), (m) => m.SolutionsIndex);

const LAZY = [
  [/^\/?$/, Home],
  [/^\/insights\/?$/, Insights], [/^\/insights\/.+/, Post], [/^\/services/, Services], [/^\/work/, Work],
  [/^\/products/, Products], [/^\/industries/, Industries], [/^\/company/, Company], [/^\/contact/, Contact],
  [/^\/(privacy|terms)/, Legal], [/^\/solutions\/?$/, SolutionsIndex], [/^\/solutions\/.+/, SolutionPage], [/^\/locations\//, LocationPage],
];
/** Load the page chunk for a path before render/hydrate. */
export const preloadRoute = (path) => LAZY.find(([re]) => re.test(path))?.[1].preload() ?? Promise.resolve();
import Layout from '@/components/Layout';
import NotFound from '@/pages/NotFound';
import { SOLUTIONS, LOCATIONS } from '@/data/solutions';

export const ROUTES = ['/', '/services', '/products', '/work', '/industries', '/company', '/insights', '/contact', '/privacy', '/terms', '/solutions', ...SOLUTIONS.map((s) => `/solutions/${s.slug}`), ...LOCATIONS.map((l) => `/locations/${l.slug}`)];

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/work" element={<Work />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/company" element={<Company />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<Post />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/solutions" element={<SolutionsIndex />} />
        <Route path="/solutions/:slug" element={<SolutionPage />} />
        <Route path="/locations/:slug" element={<LocationPage />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
