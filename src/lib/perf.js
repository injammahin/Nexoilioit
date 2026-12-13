// Low-end phone or slow network (set by the inline script in index.html).
export const isLite = () => typeof document !== 'undefined' && document.documentElement.classList.contains('lite');

/** requestAnimationFrame loop capped at `fps`; `fn(dt)` gets elapsed ms. Returns a stop function. */
export function loop(fn, fps = 30) {
  const step = 1000 / fps;
  let id = 0, last = 0;
  const tick = (t) => {
    id = requestAnimationFrame(tick);
    if (t - last < step - 2) return;
    const dt = last ? Math.min(t - last, 100) : step;
    last = t;
    fn(dt, t);
  };
  id = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(id);
}
