import { useEffect, useRef } from 'react';
import { isLite, loop } from '@/lib/perf';

// Flowing silk ribbons (Stripe-style), drawn as hundreds of hairline strands on a canvas.
// Each ribbon twists over time, so it folds and widens like fabric. Pauses offscreen.
const PALETTES = {
  brand: [['#a5b4fc', '#6a3df0', '#d946ef'], ['#fb923c', '#f472b6', '#8b5cf6'], ['#60a5fa', '#7c3aed', '#f0abfc']],
  dark: [['#4f46e5', '#a855f7', '#f472b6'], ['#1f6fd1', '#6a3df0', '#c084fc']],
};

export default function Ribbons({ className = '', palette = 'brand', strands = 70, speed = 1, angle = 0.35 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    // Slow devices get one crisp still frame (same look, no per-frame cost).
    const still = isLite();
    const ribbons = PALETTES[palette].map((c, k) => ({ c, phase: k * 2.1, x: 0.3 + k * 0.22, width: 0.16 - k * 0.025 }));
    let W, H, stop = () => {}, t = Math.random() * 100;

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, still ? 1 : 1.5);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 1;
      const SEG = 48;
      for (const r of ribbons) {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, r.c[0]); g.addColorStop(0.5, r.c[1]); g.addColorStop(1, r.c[2]);
        ctx.strokeStyle = g;
        const bw = r.width * W;
        for (let s = 0; s < strands; s++) {
          const o = s / (strands - 1) - 0.5;
          ctx.globalAlpha = 0.12 + 0.28 * (1 - Math.abs(o) * 2);
          ctx.beginPath();
          for (let i = 0; i <= SEG; i++) {
            const p = i / SEG;
            const y = -0.15 * H + p * 1.3 * H;
            const twist = Math.cos(p * 2.6 + t * 0.5 + r.phase);
            const sway = Math.sin(p * 2.2 + t * 0.35 + r.phase) * 0.12 * W;
            const x = r.x * W + (p - 0.5) * angle * W + sway + o * bw * (0.25 + 0.75 * twist) + Math.sin(p * 9 + s * 0.15 + t) * 2;
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
      }
    };

    // Slow, gentle motion: 30fps looks identical and halves the work.
    const start = () => { stop(); stop = loop((dt) => { t += 0.006 * speed * (dt / 16.7); draw(); }, 30); };
    size(); draw();
    const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(cv);
    let io;
    const idle = (window.requestIdleCallback || ((f) => setTimeout(f, 200)))(() => {
      if (still) return;
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
      io.observe(cv);
    });
    return () => { stop(); ro.disconnect(); io?.disconnect(); (window.cancelIdleCallback || clearTimeout)(idle); };
  }, [palette, strands, speed, angle]);

  return <canvas ref={ref} aria-hidden="true" className={`ribbons pointer-events-none ${className}`} />;
}
