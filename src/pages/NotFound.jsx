import Seo from '@/components/Seo';
import { Btn } from '@/components/Ui';

export default function NotFound() {
  return (
    <section className="grid-lines grid min-h-[80vh] place-items-center text-center">
      <Seo title="Page not found" />
      <meta name="robots" content="noindex" />
      <div className="shell">
        <p className="mono text-sm text-brand-500">404</p>
        <h1 className="h2 mt-3">This page doesn't exist.</h1>
        <p className="lead mt-4">It may have moved. Let's get you back on track.</p>
        <div className="mt-8 flex justify-center gap-3"><Btn to="/" arrow>Go home</Btn><Btn to="/contact" variant="ghost">Contact us</Btn></div>
      </div>
    </section>
  );
}
