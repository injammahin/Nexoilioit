import { useEffect } from 'react';

/** Scroll reveals, counters, parallax, scale-on-scroll, stacked cards, 3D tilt and spotlight. Re-binds on route change. */
export default function useFx(key) {
  useEffect(() => {
    const $$ = (s) => [...document.querySelectorAll(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    const off = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); off.push(() => el.removeEventListener(ev, fn, o)); };

    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sibs = [...e.target.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
      e.target.style.setProperty('--delay', `${Math.min(sibs.indexOf(e.target), 6) * 70}ms`);
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, t0 = performance.now();
      const step = (t) => { const k = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - (1 - k) ** 4)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      cio.unobserve(el);
    }), { threshold: 0.6 });

    const vio = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const v = e.target, c = navigator.connection || {};
      vio.unobserve(v);
      if (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || '')) return; // slow network: keep the poster image
      v.src = v.dataset.src; v.play?.().catch(() => {}); vio.unobserve(v);
    }), { rootMargin: '300px' });
    const seen = new WeakSet();
    const watch = () => {
      $$('[data-reveal]:not(.is-in), [data-count], video[data-src]').forEach((el) => {
        if (seen.has(el)) return; seen.add(el);
        (el.matches('[data-reveal]') ? io : el.matches('[data-count]') ? cio : vio).observe(el);
      });
    };
    watch();
    // Lazy pages mount after this effect runs: pick up their elements too.
    const mo = new MutationObserver(watch);
    mo.observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
    off.push(() => mo.disconnect());

    const speeds = $$('[data-speed]'), scalers = $$('[data-scale]'), stacks = $$('.stack-card');
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      if (reduce) return;
      speeds.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - vh / 2) * -el.dataset.speed - r.height * 0.07}px, 0)`;
      });
      scalers.forEach((el) => {
        const k = Math.min(Math.max(1 - el.getBoundingClientRect().top / vh, 0), 1);
        el.style.setProperty('--s', (0.88 + 0.12 * k).toFixed(3));
      });
      stacks.forEach((el, i) => {
        const next = stacks[i + 1];
        if (!next) return;
        const d = next.getBoundingClientRect().top - el.getBoundingClientRect().top;
        const k = Math.min(Math.max(1 - d / el.offsetHeight, 0), 1);
        el.firstElementChild.style.transform = `scale(${1 - k * 0.05})`;
        el.firstElementChild.style.filter = `brightness(${1 - k * 0.06})`;
      });
    };
    on(window, 'scroll', () => { if (!raf) raf = requestAnimationFrame(frame); }, { passive: true });
    frame();

    $$('.spot').forEach((el) => on(el, 'mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--x', `${e.clientX - r.left}px`);
      el.style.setProperty('--y', `${e.clientY - r.top}px`);
    }));

    return () => { io.disconnect(); cio.disconnect(); vio.disconnect(); off.forEach((f) => f()); cancelAnimationFrame(raf); };
  }, [key]);
}
