import { useEffect, useRef } from 'react';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function useLoop(draw, setup) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    let vis = true, id;
    const state = setup(cv, ctx);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
    io.observe(cv);
    const resize = () => state.resize?.();
    addEventListener('resize', resize);
    const tick = (t) => { if (vis) draw(ctx, state, t); if (!reduced()) id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(id); io.disconnect(); removeEventListener('resize', resize); };
  }, []);
  return ref;
}

/** Stripe-style animated mesh gradient in brand colours. */
export function Gradient({ className = 'hero-gradient' }) {
  const ref = useLoop(
    (ctx, s, t) => {
      const { width: w, height: h } = ctx.canvas;
      ctx.fillStyle = '#f5f2ff';
      ctx.fillRect(0, 0, w, h);
      s.blobs.forEach(([c, x, y], i) => {
        const px = (x + Math.sin(t / 4200 + i * 1.7) * 0.16) * w, py = (y + Math.cos(t / 5200 + i * 1.3) * 0.2) * h;
        const g = ctx.createRadialGradient(px, py, 0, px, py, Math.max(w, h) * 0.42);
        g.addColorStop(0, c); g.addColorStop(1, c + '00');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
    },
    (cv) => {
      const s = {
        blobs: [['#6a3df0', 0.55, 0.15], ['#b14dff', 0.8, 0.05], ['#2e0e6e', 0.95, 0.4], ['#7dd3fc', 0.65, 0.75], ['#ff8fd1', 0.9, 0.7]],
        resize: () => { cv.width = cv.offsetWidth / 4; cv.height = cv.offsetHeight / 4; },
      };
      s.resize();
      return s;
    }
  );
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/** 3D dotted globe with arcs between USA, Canada, UK and Nigeria. */
export function Globe() {
  const ref = useLoop(
    (ctx, s, t) => {
      const W = s.W;
      ctx.clearRect(0, 0, W, W);
      const c = Math.cos(s.rot), sn = Math.sin(s.rot), tl = 0.35;
      const proj = ([x, y, z]) => {
        const X = x * c - z * sn, Z0 = x * sn + z * c;
        const Y = y * Math.cos(tl) - Z0 * Math.sin(tl), Z = y * Math.sin(tl) + Z0 * Math.cos(tl);
        return [W / 2 + X * W * 0.42, W / 2 - Y * W * 0.42, Z];
      };
      s.pts.forEach((p) => { const [x, y, z] = proj(p); if (z < -0.1) return; ctx.fillStyle = `rgba(185,162,255,${0.12 + z * 0.55})`; ctx.fillRect(x, y, 1.6, 1.6); });
      const pm = s.marks.map(proj);
      ctx.strokeStyle = 'rgba(177,77,255,.55)'; ctx.lineWidth = 1.2;
      for (let i = 0; i < pm.length - 1; i++) {
        const [a, b] = [pm[i], pm[i + 1]];
        if (a[2] < 0 || b[2] < 0) continue;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 50, b[0], b[1]); ctx.stroke();
      }
      pm.forEach(([x, y, z]) => {
        if (z < 0) return;
        ctx.fillStyle = 'rgba(177,77,255,.25)'; ctx.beginPath(); ctx.arc(x, y, 10 + Math.sin(t / 300) * 3, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill();
      });
      s.rot += 0.0035;
    },
    (cv, ctx) => {
      const ll = (lat, lon) => { const a = (lat * Math.PI) / 180, b = (-lon * Math.PI) / 180; return [Math.cos(a) * Math.cos(b), Math.sin(a), Math.cos(a) * Math.sin(b)]; };
      const pts = Array.from({ length: 1400 }, (_, i) => {
        const y = 1 - (i / 1399) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
        return [Math.cos(th) * r, y, Math.sin(th) * r];
      });
      const s = { pts, marks: [ll(39, -98), ll(56, -106), ll(54, -2), ll(9, 8)], rot: 2.2, W: 0 };
      s.resize = () => { const dpr = Math.min(devicePixelRatio, 2); s.W = cv.offsetWidth; cv.width = cv.height = s.W * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      s.resize();
      return s;
    }
  );
  return <canvas ref={ref} className="mx-auto aspect-square w-full max-w-[520px]" aria-label="Globe showing USA, Canada, UK and Nigeria" />;
}
