import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
const Insights = lazy(() => import('@/pages/Insights'));
const Post = lazy(() => import('@/pages/Post'));
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import Work from '@/pages/Work';
import Products from '@/pages/Products';
import Industries from '@/pages/Industries';
import Company from '@/pages/Company';
import Contact from '@/pages/Contact';
import Legal from '@/pages/Legal';
import NotFound from '@/pages/NotFound';
import { SolutionPage, LocationPage, SolutionsIndex } from '@/pages/Solution';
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
        <Route path="/insights" element={<Suspense fallback={null}><Insights /></Suspense>} />
        <Route path="/insights/:slug" element={<Suspense fallback={null}><Post /></Suspense>} />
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
