import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '@/components/Icon';
import LeadForm from '@/components/LeadForm';
import { hasLead } from '@/lib/leads';

const KEY = 'nx_pop';
const SKIP = /^\/(admin|contact|pricing|packages|thank-you|tools|free|sample-proposal)/;

/**
 * Gentle slide-in offer, shown only to engaged visitors: from the 2nd page of a visit, after 45s plus half the page read,
 * or on exit intent (desktop). At most once a week, never after a lead, never over forms, and not on phone
 * articles (they already have the slim bottom bar).
 */
export default function LeadPopup() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [gone, setGone] = useState(true);

  useEffect(() => {
    let seen = 0;
    try { seen = +localStorage.getItem(KEY) || 0; } catch { /* ignore */ }
    if (hasLead() || Date.now() - seen < 7 * 864e5) return;
    setGone(false);
  }, []);

  // Pages seen in this visit (one visit = one browser tab session).
  useEffect(() => { try { sessionStorage.setItem('nx_pv', String((+sessionStorage.getItem('nx_pv') || 0) + 1)); } catch { /* ignore */ } }, [pathname]);

  useEffect(() => {
    if (gone || show || SKIP.test(pathname)) return;
    if (pathname.startsWith('/insights/') && !matchMedia('(min-width: 1024px)').matches) return;
    let pv = 1; try { pv = +sessionStorage.getItem('nx_pv') || 1; } catch { /* ignore */ }
    const t0 = Date.now();
    const open = () => { if (!document.querySelector('input:focus, textarea:focus')) setShow(true); };
    const t = setTimeout(() => { if (pv >= 2) open(); }, pv >= 2 ? 20000 : 1e9);
    const onScroll = () => { const h = document.documentElement; if (Date.now() - t0 > 45000 && h.scrollTop / Math.max(1, h.scrollHeight - innerHeight) > 0.5) open(); };
    const onLeave = (e) => { if (e.clientY <= 0 && matchMedia('(pointer: fine)').matches) open(); };
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onLeave);
    return () => { clearTimeout(t); removeEventListener('scroll', onScroll); document.removeEventListener('mouseout', onLeave); };
  }, [gone, show, pathname]);

  const close = () => { setShow(false); setGone(true); try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ } };
  useEffect(() => { if (!show) return; const k = (e) => e.key === 'Escape' && close(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [show]);

  if (!show || SKIP.test(pathname)) return null;
  return (
    <div className="lead-pop" role="dialog" aria-modal="false" aria-labelledby="lead-pop-title">
      <button type="button" onClick={close} className="lead-pop-x" aria-label="Close"><Icon className="fa-solid fa-xmark" /></button>
      <p className="text-xs uppercase tracking-[.12em] text-[#b9a4ff]">Free estimate · 24h reply</p>
      <p id="lead-pop-title" className="mt-2 text-xl leading-snug tracking-tight text-white">Planning a website, app or AI project?</p>
      <p className="mt-1.5 text-sm leading-6 text-white/60">Tell us in one line. A senior engineer sends you a fixed-price estimate within 24 hours.</p>
      <LeadForm source="popup" dark fields={['message']} cta="Get a fixed price in 24 hours" className="mt-5" />
      <Link to="/pricing" onClick={close} className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white">Or price it yourself in 60 seconds <Icon className="fa-solid fa-arrow-right text-[10px]" /></Link>
    </div>
  );
}
