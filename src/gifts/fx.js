import { useEffect, useRef } from 'react';

// Tiny canvas engine for the virtual gift demos: DPR-aware canvas, pointer, and particle helpers.
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (a) => a[(Math.random() * a.length) | 0];
export const TAU = Math.PI * 2;

/** Runs draw(ctx, state) every frame on a full-size canvas. state: { w, h, t, dt, px, py, down, clicks[] } */
export function useCanvas(draw, deps = []) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = { w: 0, h: 0, t: 0, dt: 0, px: -1, py: -1, down: false, clicks: [], data: {} };
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); const r = c.getBoundingClientRect(); s.w = r.width; s.h = r.height; c.width = r.width * d; c.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(c);
    const pos = (e) => { const r = c.getBoundingClientRect(); const p = e.touches?.[0] || e; return [p.clientX - r.left, p.clientY - r.top]; };
    const mv = (e) => { [s.px, s.py] = pos(e); };
    const dn = (e) => { [s.px, s.py] = pos(e); s.down = true; s.clicks.push([s.px, s.py]); };
    const up = () => { s.down = false; };
    c.addEventListener('pointermove', mv); c.addEventListener('pointerdown', dn); addEventListener('pointerup', up);
    let raf, last = performance.now(), vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(c);
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!vis) { last = now; return; }
      s.dt = Math.min((now - last) / 1000, 0.05) * (reduce ? 0.4 : 1); last = now; s.t += s.dt;
      draw(ctx, s); s.clicks.length = 0;
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); c.removeEventListener('pointermove', mv); c.removeEventListener('pointerdown', dn); removeEventListener('pointerup', up); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}

/** Points that spell text (or fill a shape) so particles can gather into words. */
export function textPoints(text, w, h, { size, step = 6, font = 'Georgia, serif', y = 0.5 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const fs = size || Math.min(w / (text.length * 0.55), h * 0.22);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `italic ${fs}px ${font}`;
  g.fillText(text, w / 2, h * y);
  const d = g.getImageData(0, 0, w, h).data, out = [];
  for (let yy = 0; yy < h; yy += step) for (let xx = 0; xx < w; xx += step) if (d[(yy * w + xx) * 4 + 3] > 128) out.push([xx, yy]);
  return out;
}

export function heartPoints(cx, cy, r, n = 220) {
  const out = [];
  for (let i = 0; i < n; i++) { const t = (i / n) * TAU; out.push([cx + r * 16 * Math.sin(t) ** 3 / 16, cy - r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); }
  return out;
}

export function sky(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}

export function stars(s, n = 160) {
  return (s.data.stars ||= Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: rand(0.3, 1.4), p: rand(0, TAU) })));
}
export function drawStars(ctx, s, list, alpha = 1) {
  for (const st of list) { ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.sin(s.t * 1.6 + st.p) ** 2); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(st.x * s.w, st.y * s.h, st.r, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
}

export function glow(ctx, x, y, r, color, a = 1) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'transparent');
  ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1;
}

export function heart(ctx, x, y, size, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(size / 16, size / 16); ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(-8, -4, -6, -12, 0, -7); ctx.bezierCurveTo(6, -12, 8, -4, 0, 4); ctx.fill(); ctx.restore();
}

/** Confetti / fireworks / generic particles. */
export function burst(list, x, y, { n = 80, speed = 260, colors = ['#ffd166', '#ff6b9a', '#9b7bff', '#4dd4ac', '#fff'], life = 2.2, g = 220, kind = 'dot' } = {}) {
  for (let i = 0; i < n; i++) { const a = rand(0, TAU), v = rand(0.25, 1) * speed; list.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life, max: life, c: pick(colors), g, kind, r: rand(1.5, 3.5), rot: rand(0, TAU), vr: rand(-6, 6) }); }
}
export function stepParticles(ctx, list, dt) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.life -= dt; if (p.life <= 0) { list.splice(i, 1); continue; }
    p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    ctx.globalAlpha = Math.min(1, p.life / p.max * 1.6); ctx.fillStyle = p.c;
    if (p.kind === 'paper') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r, -p.r * 2, p.r * 2, p.r * 4 * Math.abs(Math.cos(p.rot))); ctx.restore(); }
    else if (p.kind === 'heart') heart(ctx, p.x, p.y, p.r * 4, p.c);
    else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
}

/** Particles that fly to target points (used to write names and draw hearts in light). */
export function swarm(s, key, targets, { color = '#ffd6e7', size = 1.6, ease = 2.2 } = {}) {
  let sw = s.data[key];
  if (!sw || sw.n !== targets.length) {
    sw = s.data[key] = { n: targets.length, p: targets.map(() => ({ x: rand(0, s.w), y: rand(0, s.h), o: rand(0, TAU) })) };
  }
  return (ctx) => {
    ctx.fillStyle = color;
    sw.p.forEach((p, i) => {
      const [tx, ty] = targets[i];
      p.x += (tx - p.x) * Math.min(1, ease * s.dt); p.y += (ty - p.y) * Math.min(1, ease * s.dt);
      ctx.globalAlpha = 0.6 + 0.4 * Math.sin(s.t * 3 + p.o);
      ctx.beginPath(); ctx.arc(p.x + Math.sin(s.t + p.o) * 0.6, p.y, size, 0, TAU); ctx.fill();
    });
    ctx.globalAlpha = 1;
  };
}

/** Soft synth chime (no audio files): plays when a gift opens. */
export function chime(notes = [523.25, 659.25, 783.99, 1046.5]) {
  try {
    const a = new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(a.destination);
      const t = a.currentTime + i * 0.18; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      o.start(t); o.stop(t + 1.5);
    });
  } catch { /* ignore */ }
}
