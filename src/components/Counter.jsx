import { useEffect, useRef, useState } from 'react';

/** Counts up from 0 when scrolled into view (ease-out-expo), with optional decimals and suffix. */
export default function Counter({ value, decimals = 0, suffix = '', duration = 2200 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
    let id;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min((t - t0) / duration, 1);
        setN(value * (k === 1 ? 1 : 1 - 2 ** (-10 * k)));
        if (k < 1) id = requestAnimationFrame(step);
      };
      id = requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums" aria-label={`${value.toFixed(decimals)}${suffix}`}>
      {n.toFixed(decimals)}<span className="text-grad">{suffix}</span>
    </span>
  );
}
