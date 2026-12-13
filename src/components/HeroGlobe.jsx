import { useEffect, useRef } from 'react';
import { pins } from '@/data/map-pins.json';
import { isLite, loop } from '@/lib/perf';

const RAD = Math.PI / 180;
const toVec = (lat, lng) => [Math.cos(lat * RAD) * Math.cos(lng * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.sin(lng * RAD)];
const CITIES = pins.map((p) => ({ ...p, v: toVec(p.lat, p.lng), short: p.label.split(',')[0].replace('Delivery hub', 'Dhaka') }));
const HQ = CITIES.find((c) => c.hq);
const slerp = (a, b, t) => {
  const d = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const s = Math.sin(d) || 1, k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

/** Interactive dotted globe: real land dots, travelling arcs from the delivery hub to every client city, drag to spin. */
export default function HeroGlobe() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite = isLite();
    let land = [], W = 0, vis = true, alive = true;
    // dots are batched into a few opacity levels: one fill per level instead of one per dot
    const LEVELS = 12, buckets = Array.from({ length: LEVELS }, () => []);
    let rot = -1.75, vel = 0.0016, drag = null;
    const tilt = -0.42, ct = Math.cos(tilt), st = Math.sin(tilt);

    import('@/data/globe-land.json').then((m) => {
      const a = m.default;
      for (let i = 0; i < a.length; i += 2) land.push(toVec(a[i] / 10, a[i + 1] / 10));
    });

    const size = () => { const dpr = Math.min(devicePixelRatio, lite ? 1.25 : 2); W = cv.offsetWidth; cv.width = cv.height = W * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting)); io.observe(cv);

    const proj = (v, alt = 1) => {
      const c = Math.cos(rot), s = Math.sin(rot);
      const x = v[0] * c - v[2] * s, z0 = v[0] * s + v[2] * c;
      const y = v[1] * ct - z0 * st, z = v[1] * st + z0 * ct;
      const R = W * 0.46 * alt;
      return [W / 2 + x * R, W / 2 - y * R, z];
    };

    const down = (e) => { drag = { x: e.clientX, r: rot }; cv.setPointerCapture(e.pointerId); };
    const move = (e) => { if (drag) { const nr = drag.r + (e.clientX - drag.x) * 0.006; vel = (nr - rot) * 0.5; rot = nr; } };
    const up = () => { drag = null; };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); addEventListener('pointerup', up);

    const draw = (dt, t) => {
      if (!alive) return;
      if (vis && W) {
        ctx.clearRect(0, 0, W, W);
        // sphere body
        const g = ctx.createRadialGradient(W * 0.42, W * 0.36, W * 0.05, W / 2, W / 2, W * 0.46);
        g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(243,239,255,.9)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, W / 2, W * 0.46, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(106,61,240,.12)'; ctx.lineWidth = 1; ctx.stroke();

        // land dots
        const ds = Math.max(1.3, W / 520);
        buckets.forEach((b) => (b.length = 0));
        for (const v of land) {
          const [x, y, z] = proj(v);
          if (z < 0) continue;
          buckets[Math.min(LEVELS - 1, (z * LEVELS) | 0)].push(x - ds / 2, y - ds / 2);
        }
        buckets.forEach((b, k) => {
          if (!b.length) return;
          ctx.fillStyle = `rgba(76,29,149,${0.12 + ((k + 0.5) / LEVELS) * 0.55})`;
          ctx.beginPath();
          for (let i = 0; i < b.length; i += 2) ctx.rect(b[i], b[i + 1], ds, ds);
          ctx.fill();
        });

        // arcs from HQ with travelling highlight
        CITIES.filter((c) => !c.hq).forEach((c, i) => {
          const ph = ((t / 2600 + i * 0.37) % 1.6);
          const steps = 40;
          ctx.lineWidth = 1.6;
          for (let k = 0; k < steps; k++) {
            const s0 = k / steps, s1 = (k + 1) / steps;
            const p0 = proj(slerp(HQ.v, c.v, s0), 1 + Math.sin(Math.PI * s0) * 0.18);
            const p1 = proj(slerp(HQ.v, c.v, s1), 1 + Math.sin(Math.PI * s1) * 0.18);
            if (p0[2] < -0.05 || p1[2] < -0.05) continue;
            const head = ph - s0, a = head > 0 && head < 0.45 ? (1 - head / 0.45) : 0;
            ctx.strokeStyle = `rgba(106,61,240,${0.1 + a * 0.85})`;
            ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
          }
        });

        // city markers + labels
        ctx.font = `500 ${Math.max(11, W / 70)}px Inter, system-ui, sans-serif`;
        CITIES.forEach((c, i) => {
          const [x, y, z] = proj(c.v);
          if (z < 0.08) return;
          const pulse = (t / 1400 + i * 0.3) % 1;
          ctx.fillStyle = `rgba(106,61,240,${0.35 * (1 - pulse)})`;
          ctx.beginPath(); ctx.arc(x, y, 4 + pulse * 14, 0, 7); ctx.fill();
          ctx.fillStyle = c.hq ? '#0a2540' : '#6a3df0';
          ctx.beginPath(); ctx.arc(x, y, c.hq ? 5 : 4, 0, 7); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
          if (z > 0.3) {
            const label = c.short, w = ctx.measureText(label).width + 14, h = Math.max(20, W / 42);
            ctx.globalAlpha = Math.min(1, (z - 0.3) * 3);
            ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = 'rgba(10,37,64,.08)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(x + 10, y - h / 2, w, h, 5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#0a2540'; ctx.fillText(label, x + 17, y + h / 2 - h * 0.32);
            ctx.globalAlpha = 1;
          }
        });

        if (!drag) { const k = dt / 16.7; vel += (0.0016 - vel) * 0.02 * k; rot += reduce ? 0 : vel * k; }
      }
    };
    const stop = loop(draw, lite ? 30 : 60);
    return () => { alive = false; stop(); io.disconnect(); removeEventListener('resize', size); removeEventListener('pointerup', up); };
  }, []);

  return <canvas ref={ref} className="globe-canvas aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing" aria-label="Interactive globe showing Nexolio IT client cities worldwide" />;
}
