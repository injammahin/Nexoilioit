import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '@/components/Icon';
import LeadForm from '@/components/LeadForm';
import { hasLead } from '@/lib/leads';

const KEY = 'nx_pop';
const SKIP = /^\/(admin|contact|pricing|packages)/;

/** Slide-in offer: after 30s, 55% scroll, or exit intent on desktop. Once every 3 days, never after a lead. */
export default function LeadPopup() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const [gone, setGone] = useState(true);

  useEffect(() => {
    let seen = 0;
    try { seen = +localStorage.getItem(KEY) || 0; } catch { /* ignore */ }
    if (hasLead() || Date.now() - seen < 3 * 864e5) return;
    setGone(false);
  }, []);

  useEffect(() => {
    if (gone || show || SKIP.test(pathname)) return;
    const open = () => setShow(true);
    const t = setTimeout(open, 30000);
    const onScroll = () => { const h = document.documentElement; if (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight) > 0.55) open(); };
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
      <LeadForm source="popup" dark fields={['message']} cta="Get my estimate" className="mt-5" />
      <Link to="/pricing" onClick={close} className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white">Or price it yourself in 60 seconds <Icon className="fa-solid fa-arrow-right text-[10px]" /></Link>
    </div>
  );
}
