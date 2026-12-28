import Icon from '@/components/Icon';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { pageView } from '@/lib/track';
import { NAV, SERVICES, SITE } from '@/data/site';
import { SOLUTIONS } from '@/data/solutions';
import { TOP_PLACES } from '@/data/places';
import { Btn } from '@/components/Ui';
import useFx from '@/hooks/useFx';
import { isLite } from '@/lib/perf';
import { trackSource } from '@/lib/leads';
import LeadPopup from '@/components/LeadPopup';
import EmailPage from '@/components/EmailPage';

function Logo({ className = 'h-11' }) {
  return <img src="/images/logo-light.png" alt="Nexolio IT" width="147" height="44" className={`${className} w-auto select-none`} draggable="false" />;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { pageView(pathname); }, [pathname]);
  useEffect(() => {
    const fn = () => setScrolled(scrollY > 8);
    addEventListener('scroll', fn, { passive: true });
    return () => removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Nexolio IT home" className="shrink-0"><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} className="nav-link">{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <Btn href={`https://wa.me/${SITE.whatsapp}`} variant="ghost" className="hidden xl:inline-flex" aria-label="WhatsApp us"><Icon className="fa-brands fa-whatsapp" /> WhatsApp</Btn>
          <Btn to="/contact" variant="dark" className="hidden sm:inline-flex"><span className="hidden 2xl:inline">Get a fixed price in 24 hours</span><span className="2xl:hidden">Fixed price in 24h</span></Btn>
          <button onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-[5px] border lg:hidden" aria-label="Toggle menu" aria-expanded={open}>
            <Icon className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="shell grid gap-1 border-t bg-white pb-6 pt-3 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} className="rounded-[5px] px-3 py-3 text-lg font-medium hover:bg-mist">{n.label}</NavLink>)}
          <Btn to="/contact" variant="dark" className="mt-3 w-full">Get a fixed price in 24 hours</Btn>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const cols = [
    ['Solutions', SOLUTIONS.map((s) => [s.name, `/solutions/${s.slug}`])],
    ['Where we work', [...TOP_PLACES.map((l) => [`Software development in ${l.short}`, `/locations/${l.slug}`]), ['All 30 countries', '/locations']]],
    ['Company', [...NAV.map((n) => [n.label, n.to]), ['$1,899 Website + SEO package', '/packages/website-seo-growth-package'], ['Contact', '/contact']]],
    ['Free resources', [['Free cost calculators', '/tools'], ['LMS Cost Calculator', '/tools/lms-cost-calculator'], ['App Cost Calculator', '/tools/app-cost-calculator'], ['Free checklists', '/free'], ['Topic guides', '/guides'], ['Comparisons', '/compare'], ['Who we help', '/for'], ['Sample proposal', '/sample-proposal'], ['Find my solution', '/find-my-solution'], ['Project brief builder', '/project-brief'], ['Website checker', '/website-checker'], ['Free sample shop', '/free-online-shop-builder'], ['Client questions', '/questions']]],
    ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms'], ['Sitemap', '/sitemap.xml']]],
  ];
  return (
    <footer className="border-t bg-white">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_1.1fr_1fr_1fr_.7fr]">
        <div>
          <Logo className="h-12" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate">Software, website and AI development for ambitious companies in the USA, UK, Canada, Australia, Nigeria, Europe and the Middle East.</p>
          <div className="mt-5 grid gap-1 text-sm">
            <a href={`mailto:${SITE.email}`} className="text-ink hover:text-brand-500">{SITE.email}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} className="text-ink hover:text-brand-500">{SITE.phone}</a>
            <address className="mt-1 not-italic text-slate">{SITE.address}</address>
            <a href={SITE.linkedin} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-2 text-ink hover:text-brand-500"><Icon className="fa-brands fa-linkedin" /> LinkedIn</a>
          </div>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <h3 className="mb-4 text-sm font-medium text-ink">{h}</h3>
            <ul className="grid gap-2.5">
              {links.map(([l, to]) => (
                <li key={l}>{to.endsWith('.xml') ? <a href={to} className="text-sm text-slate hover:text-ink">{l}</a> : <Link to={to} className="text-sm text-slate hover:text-ink">{l}</Link>}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t py-6 text-sm text-slate">
        <p>© {new Date().getFullYear()} Nexolio IT. All rights reserved.</p>
        <p className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500" /> Accepting new projects</p>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Smooth wheel scrolling only matters with a mouse; phones and slow devices keep native scrolling (no per-frame loop).
    if (isLite() || !matchMedia('(pointer: fine)').matches) return;
    let lenis, id;
    import('lenis').then(({ default: Lenis }) => {
      lenis = window.__lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
      id = requestAnimationFrame(raf);
    });
    return () => { cancelAnimationFrame(id); lenis?.destroy(); };
  }, []);
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (window.__lenis) window.__lenis.scrollTo(el || 0, { immediate: !el, offset: -90 });
    else if (el) el.scrollIntoView();
    else scrollTo(0, 0);
  }, [pathname, hash]);
  useFx(pathname);
  useEffect(() => trackSource(), []);

  // The leads dashboard has its own full-screen layout.
  if (pathname.startsWith('/admin')) return <main id="main">{children}</main>;

  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <EmailPage />
      <Footer />
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="wa-float" aria-label="Chat on WhatsApp">
        <Icon className="fa-brands fa-whatsapp" />
      </a>
      <LeadPopup />
    </>
  );
}
