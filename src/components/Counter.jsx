import { useEffect, useRef, useState } from 'react';

/**
 * Shows the real number in the HTML (search engines, no-JS and slow devices never see 0),
 * then, if it is still below the fold, resets and counts up once it scrolls into view.
 */
export default function Counter({ value, decimals = 0, suffix = '', duration = 2200 }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; // already on screen: keep the final number, no flash
    let id, done = false;
    setN(0);
    const finish = () => { if (!done) { done = true; setN(value); } };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min((t - t0) / duration, 1);
        setN(value * (k === 1 ? 1 : 1 - 2 ** (-10 * k)));
        if (k < 1) id = requestAnimationFrame(step); else done = true;
      };
      id = requestAnimationFrame(step);
    }, { threshold: 0.1 });
    io.observe(el);
    // Safety net: whatever happens (hidden tab, odd layout), never leave a 0 on screen for long.
    const onScroll = () => { const b = el.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) setTimeout(finish, duration + 400); };
    addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); cancelAnimationFrame(id); removeEventListener('scroll', onScroll); };
  }, [value, duration]);
  return (
    <span ref={ref} className="tabular-nums" aria-label={`${value.toFixed(decimals)}${suffix}`}>
      {n.toFixed(decimals)}<span className="text-grad">{suffix}</span>
    </span>
  );
}
