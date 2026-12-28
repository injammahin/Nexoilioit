import { useState } from 'react';
import { useCanvas, rand, pick, TAU, textPoints, heartPoints, sky, stars, drawStars, glow, heart, burst, stepParticles, swarm, chime } from '@/gifts/fx';

const Canvas = ({ draw, deps }) => <canvas ref={useCanvas(draw, deps)} className="gift-canvas" />;
const Title = ({ children, className = '' }) => <h2 className={`gift-title ${className}`}>{children}</h2>;

/* 1. Proposal: stars gather into a heart, then the question. "No" runs away. */
function Proposal({ d }) {
  const [yes, setYes] = useState(false);
  const [no, setNo] = useState([0, 0]);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#05031a', '#1b0b3a', '#3a0f4f']);
    drawStars(ctx, s, stars(s, 220));
    const r = Math.min(s.w, s.h) * 0.022;
    const pts = s.data.hp ||= heartPoints(s.w / 2, s.h * 0.4, r, 260);
    glow(ctx, s.w / 2, s.h * 0.4, r * 22, 'rgba(255,90,150,.25)');
    swarm(s, 'h', pts, { color: '#ffc2dc', size: 1.8, ease: 0.9 })(ctx);
    const fx = s.data.fx ||= [];
    if (s.data.yes) { if (Math.random() < 0.08) burst(fx, rand(0.15, 0.85) * s.w, rand(0.15, 0.5) * s.h, { n: 70, speed: 240, g: 90, kind: Math.random() < 0.4 ? 'heart' : 'dot' }); }
    stepParticles(ctx, fx, s.dt);
  };
  const say = () => { setYes(true); chime([659.25, 783.99, 987.77, 1318.5]); };
  return (
    <>
      <Canvas draw={(ctx, s) => { s.data.yes = yes; draw(ctx, s); }} deps={[yes]} />
      <div className="gift-ui gift-ui-bottom">
        {!yes ? <>
          <p className="gift-kicker">{d.to}, from the first day until forever</p>
          <Title>Will you marry me?</Title>
          <div className="mt-7 flex justify-center gap-3">
            <button className="gift-btn" onClick={say}>Yes, forever</button>
            <button className="gift-btn gift-btn-ghost" style={{ transform: `translate(${no[0]}px, ${no[1]}px)` }} onPointerEnter={() => setNo([rand(-140, 140), rand(-90, 20)])} onClick={() => setNo([rand(-140, 140), rand(-90, 20)])}>No</button>
          </div>
        </> : <><Title>She said yes.</Title><p className="gift-kicker mt-3">{d.from} &amp; {d.to} · {d.date}</p></>}
      </div>
    </>
  );
}

/* 2. Birthday: blow out each candle, then confetti and balloons. */
function Birthday({ d }) {
  const [lit, setLit] = useState([1, 1, 1, 1, 1]);
  const done = lit.every((x) => !x);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#1a0f3d', '#4b1d6b', '#ff7aa8']);
    const b = s.data.b ||= Array.from({ length: 18 }, () => ({ x: Math.random(), y: rand(1, 2.2), v: rand(0.03, 0.07), c: pick(['#ff6b9a', '#ffd166', '#9b7bff', '#4dd4ac', '#7ec8ff']), r: rand(18, 30), p: rand(0, TAU) }));
    if (s.data.done) b.forEach((o) => {
      o.y -= o.v * s.dt * 3; if (o.y < -0.2) o.y = 1.2;
      const x = o.x * s.w + Math.sin(s.t + o.p) * 14, y = o.y * s.h;
      ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(x, y + o.r); ctx.quadraticCurveTo(x + 6, y + o.r + 30, x, y + o.r + 60); ctx.stroke();
      ctx.fillStyle = o.c; ctx.beginPath(); ctx.ellipse(x, y, o.r * 0.85, o.r, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(x - o.r * 0.3, y - o.r * 0.35, o.r * 0.18, o.r * 0.3, -0.5, 0, TAU); ctx.fill();
    });
    const fx = s.data.fx ||= [];
    if (s.data.done && !s.data.boom) { s.data.boom = 1; for (let i = 0; i < 4; i++) burst(fx, s.w * (0.2 + i * 0.2), s.h * 0.35, { n: 90, kind: 'paper', speed: 380, life: 3.5 }); }
    stepParticles(ctx, fx, s.dt);
  };
  return (
    <>
      <Canvas draw={(ctx, s) => { s.data.done = done; draw(ctx, s); }} deps={[done]} />
      <div className="gift-ui">
        <p className="gift-kicker">{done ? 'Make a wish' : 'Tap every candle to blow it out'}</p>
        <Title>Happy birthday, {d.to}</Title>
        <div className="gift-cake" aria-label="Birthday cake">
          <div className="gift-candles">{lit.map((on, i) => <button key={i} aria-label={`Candle ${i + 1}`} onClick={() => setLit((l) => { const n = [...l]; n[i] = 0; if (n.every((x) => !x)) chime(); return n; })} className={`gift-candle ${on ? 'is-on' : ''}`}><span /></button>)}</div>
          <div className="gift-cake-top" /><div className="gift-cake-body" /><div className="gift-cake-plate" />
        </div>
        {done && <p className="gift-letter mt-6">{d.message}</p>}
      </div>
    </>
  );
}

/* 3. Anniversary: memories as a constellation and a live "together for" counter. */
function Anniversary({ d }) {
  const since = new Date(d.since).getTime();
  const days = Math.floor((Date.now() - since) / 864e5);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#020617', '#0f1d4a', '#2b1650']);
    drawStars(ctx, s, stars(s, 200), 0.8);
    const n = d.memories.length;
    const pts = d.memories.map((_, i) => [s.w * (0.14 + (i / (n - 1)) * 0.72), s.h * (0.32 + Math.sin(i * 1.7) * 0.12)]);
    const shown = Math.min(n, s.t / 1.4);
    ctx.strokeStyle = 'rgba(190,200,255,.45)'; ctx.lineWidth = 1;
    ctx.beginPath(); pts.slice(0, Math.ceil(shown)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
    pts.forEach(([x, y], i) => { if (i > shown) return; glow(ctx, x, y, 26, 'rgba(200,210,255,.6)'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill(); });
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom">
        <p className="gift-kicker">{d.from} &amp; {d.to}</p>
        <Title>{days.toLocaleString('en-US')} days of us</Title>
        <div className="gift-memories">{d.memories.map(([when, what], i) => <div key={when} className="gift-mem" style={{ animationDelay: `${0.6 + i * 1.4}s` }}><span>{when}</span>{what}</div>)}</div>
      </div>
    </>
  );
}

/* 4. Valentine: rose petals fall, then light writes their name. */
function Valentine({ d }) {
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#2a0012', '#5c0a2a', '#a0153e']);
    glow(ctx, s.w / 2, s.h * 0.45, Math.max(s.w, s.h) * 0.5, 'rgba(255,120,160,.18)');
    const pet = s.data.pet ||= Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: rand(0.03, 0.08), r: rand(6, 12), a: rand(0, TAU), s: rand(0.5, 2) }));
    pet.forEach((p) => {
      p.y += p.v * s.dt; p.a += p.s * s.dt; if (p.y > 1.05) { p.y = -0.05; p.x = Math.random(); }
      ctx.save(); ctx.translate(p.x * s.w + Math.sin(s.t + p.a) * 20, p.y * s.h); ctx.rotate(p.a);
      ctx.fillStyle = 'rgba(255,90,120,.85)'; ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55 * Math.abs(Math.cos(p.a)), 0, 0, TAU); ctx.fill(); ctx.restore();
    });
    if (s.t > 1.2) { const pts = s.data.tp ||= textPoints(d.to, Math.round(s.w), Math.round(s.h), { step: s.w < 600 ? 4 : 5, y: 0.42 }); swarm(s, 'n', pts, { color: '#ffe3ec', size: s.w < 600 ? 1.2 : 1.5, ease: 1.4 })(ctx); }
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom"><p className="gift-kicker">Happy Valentine's Day</p><p className="gift-letter">{d.message}</p><p className="gift-sign">{d.from}</p></div>
    </>
  );
}

/* 5. Long distance: a plane crosses the night between two cities, with both local times. */
function LongDistance({ d }) {
  const [, tick] = useState(0);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#020b1f', '#082046', '#0d3b66']);
    drawStars(ctx, s, stars(s, 140), 0.6);
    ctx.strokeStyle = 'rgba(120,180,255,.08)';
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(s.w / 2, s.h * 1.6, s.w * (0.4 + i * 0.12), s.h * (1 + i * 0.12), 0, Math.PI, TAU); ctx.stroke(); }
    const a = [s.w * 0.18, s.h * 0.58], b = [s.w * 0.82, s.h * 0.5], c = [s.w / 2, s.h * 0.12];
    ctx.setLineDash([4, 8]); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...c, ...b); ctx.stroke(); ctx.setLineDash([]);
    [a, b].forEach(([x, y]) => { glow(ctx, x, y, 40, 'rgba(255,200,120,.7)'); ctx.fillStyle = '#ffd59a'; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); });
    const k = (Math.sin(s.t * 0.35) + 1) / 2, q = 1 - k;
    const x = q * q * a[0] + 2 * q * k * c[0] + k * k * b[0], y = q * q * a[1] + 2 * q * k * c[1] + k * k * b[1];
    heart(ctx, x, y, 18, '#ff7aa8'); glow(ctx, x, y, 30, 'rgba(255,120,170,.6)');
    if ((s.t | 0) !== s.data.sec) { s.data.sec = s.t | 0; tick((n) => n + 1); }
  };
  const time = (tz) => new Date().toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' });
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom">
        <Title>{d.km.toLocaleString('en-US')} km, one heart</Title>
        <div className="gift-cities">{[[d.a, d.tzA], [d.b, d.tzB]].map(([n, tz]) => <div key={n}><span>{n}</span><strong>{time(tz)}</strong></div>)}</div>
        <p className="gift-letter mt-5">{d.message}</p>
      </div>
    </>
  );
}

/* 6. Sorry: rain falls until you tap, then flowers grow where each drop lands and the sun returns. */
function Sorry({ d }) {
  const [sun, setSun] = useState(0);
  const draw = (ctx, s) => {
    const k = Math.min(1, s.data.sun || 0);
    sky(ctx, s.w, s.h, k < 1 ? ['#1d2433', '#2f3a4f', '#4b5568'] : ['#7ec8ff', '#ffd6a5', '#ffb3c6']);
    if (k > 0) { ctx.globalAlpha = k; sky(ctx, s.w, s.h, ['#7ec8ff', '#ffe0b5', '#ffc2d4']); ctx.globalAlpha = 1; glow(ctx, s.w * 0.8, s.h * 0.2, 220 * k, 'rgba(255,230,150,.9)'); }
    const rain = s.data.rain ||= Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), v: rand(0.8, 1.4) }));
    ctx.strokeStyle = `rgba(200,220,255,${0.5 * (1 - k)})`;
    rain.forEach((r) => { r.y += r.v * s.dt; if (r.y > 1) r.y = -0.05; ctx.beginPath(); ctx.moveTo(r.x * s.w, r.y * s.h); ctx.lineTo(r.x * s.w - 2, r.y * s.h + 14); ctx.stroke(); });
    const fl = s.data.fl ||= [];
    s.clicks.forEach(([x]) => { s.data.sun = (s.data.sun || 0) + 0.2; for (let i = 0; i < 6; i++) fl.push({ x: x + rand(-80, 80), h: rand(60, 160), g: 0, c: pick(['#ff6b9a', '#ffd166', '#c77dff', '#ff9f68', '#fff']) }); });
    fl.forEach((f) => {
      f.g = Math.min(1, f.g + s.dt * 0.8); const y = s.h - f.h * f.g;
      ctx.strokeStyle = '#3f8f5b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x, s.h); ctx.quadraticCurveTo(f.x + 10, s.h - f.h * 0.5 * f.g, f.x, y); ctx.stroke(); ctx.lineWidth = 1;
      for (let p = 0; p < 6; p++) { const a = (p / 6) * TAU + s.t * 0.2; ctx.fillStyle = f.c; ctx.beginPath(); ctx.ellipse(f.x + Math.cos(a) * 9 * f.g, y + Math.sin(a) * 9 * f.g, 8 * f.g, 4 * f.g, a, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(f.x, y, 4 * f.g, 0, TAU); ctx.fill();
    });
    if (s.clicks.length) setSun(Math.min(1, s.data.sun));
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui">
        <p className="gift-kicker">{sun < 1 ? 'Tap anywhere to bring the sun back' : `${d.to}, thank you for forgiving me`}</p>
        <Title className={sun >= 1 ? 'is-dark' : ''}>{sun < 1 ? "I'm sorry." : 'I love you.'}</Title>
        {sun >= 1 && <p className="gift-letter is-dark">{d.message}</p>}
      </div>
    </>
  );
}

/* 7. Sky lanterns: tap to release a lantern carrying a wish. */
function Lanterns({ d }) {
  const [i, setI] = useState(0);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#0b0820', '#2a1540', '#5a2a3a']);
    drawStars(ctx, s, stars(s, 120), 0.6);
    const L = s.data.L ||= Array.from({ length: 14 }, () => ({ x: Math.random(), y: rand(0.2, 1.1), v: rand(0.01, 0.03), s: rand(0.5, 1), p: rand(0, TAU) }));
    s.clicks.forEach(([x, y]) => L.push({ x: x / s.w, y: y / s.h, v: 0.05, s: 1.3, p: 0 }));
    L.forEach((l) => {
      l.y -= l.v * s.dt; const x = l.x * s.w + Math.sin(s.t * 0.6 + l.p) * 12, y = l.y * s.h, w = 18 * l.s, h = 24 * l.s;
      glow(ctx, x, y, 60 * l.s, 'rgba(255,170,70,.45)');
      const g = ctx.createLinearGradient(0, y - h, 0, y + h); g.addColorStop(0, '#ffcf7a'); g.addColorStop(1, '#ff7b2e');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.8, y - h); ctx.lineTo(x + w * 0.8, y - h); ctx.lineTo(x + w, y + h); ctx.lineTo(x - w, y + h); ctx.closePath(); ctx.fill();
    });
    s.data.L = L.filter((l) => l.y > -0.2);
    if (s.clicks.length) setI((n) => n + 1);
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom">
        <p className="gift-kicker">Tap the sky to release a wish</p>
        <Title>For {d.to}</Title>
        <p key={i} className="gift-letter gift-swap">{d.wishes[i % d.wishes.length]}</p>
      </div>
    </>
  );
}

/* 8. Congratulations: fireworks, then the sparks spell the achievement. */
function Fireworks({ d }) {
  const draw = (ctx, s) => {
    ctx.fillStyle = 'rgba(5,4,18,.28)'; ctx.fillRect(0, 0, s.w, s.h);
    const fx = s.data.fx ||= [];
    if (Math.random() < 0.05 || s.clicks.length) { const [x, y] = s.clicks[0] || [rand(0.15, 0.85) * s.w, rand(0.12, 0.45) * s.h]; burst(fx, x, y, { n: 110, speed: 300, g: 120, life: 1.8, colors: [pick(['#ffd166', '#ff6b9a', '#7ec8ff', '#b892ff', '#4dd4ac']), '#fff'] }); }
    stepParticles(ctx, fx, s.dt);
    if (s.t > 2) { const pts = s.data.tp ||= textPoints(d.word, Math.round(s.w), Math.round(s.h), { step: s.w < 600 ? 4 : 5, y: 0.5, font: 'Inter, sans-serif' }); swarm(s, 'w', pts, { color: '#ffe9a8', size: 1.4, ease: 1.2 })(ctx); }
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom"><p className="gift-kicker">Tap for more fireworks</p><p className="gift-letter">{d.message}</p><p className="gift-sign">{d.from}</p></div>
    </>
  );
}

/* 9. Open-when letters: a stack of envelopes for every mood. */
function Letters({ d }) {
  const [open, setOpen] = useState(null);
  const draw = (ctx, s) => { sky(ctx, s.w, s.h, ['#fdf2e9', '#f8e1d4', '#f3cfc6']); const pet = s.data.p ||= Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), v: rand(0.01, 0.03), r: rand(3, 6) })); pet.forEach((p) => { p.y += p.v * s.dt; if (p.y > 1) p.y = 0; heart(ctx, p.x * s.w, p.y * s.h, p.r * 3, 'rgba(230,120,140,.25)'); }); };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui">
        <p className="gift-kicker is-dark">For {d.to}, whenever you need me</p>
        <Title className="is-dark">Open when…</Title>
        <div className="gift-envs">{d.letters.map(([t], i) => <button key={t} className={`gift-env ${open === i ? 'is-open' : ''}`} onClick={() => { setOpen(i); chime([659.25, 880]); }}><span className="gift-env-flap" /><span className="gift-env-label">{t}</span></button>)}</div>
        {open != null && <div className="gift-paper" role="dialog" aria-label={d.letters[open][0]}><p className="text-xs uppercase tracking-[.14em] text-[#b0607a]">Open when {d.letters[open][0]}</p><p className="mt-3 font-serif text-xl italic leading-8 text-[#4a2a35]">{d.letters[open][1]}</p><button className="mt-5 text-sm text-[#b0607a] underline" onClick={() => setOpen(null)}>Fold it back</button></div>}
      </div>
    </>
  );
}

/* 10. A star with their name: zoom from the galaxy to one named star. */
function NamedStar({ d }) {
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#000006', '#070a24', '#14092e']);
    const z = Math.min(1, s.t / 6), e = 1 - (1 - z) ** 3;
    const st = s.data.st ||= Array.from({ length: 500 }, () => ({ a: rand(0, TAU), r: Math.random() ** 0.6, s: rand(0.3, 1.3), c: pick(['#fff', '#cfe0ff', '#ffe7c4']) }));
    const cx = s.w / 2, cy = s.h * 0.42, R = Math.max(s.w, s.h) * (0.6 + e * 2.4);
    st.forEach((p) => { const a = p.a + s.t * 0.02 * (1 - p.r); const x = cx + Math.cos(a) * p.r * R, y = cy + Math.sin(a) * p.r * R * 0.45; if (x < -5 || x > s.w + 5 || y < -5 || y > s.h + 5) return; ctx.globalAlpha = 0.6; ctx.fillStyle = p.c; ctx.fillRect(x, y, p.s, p.s); });
    ctx.globalAlpha = 1;
    glow(ctx, cx, cy, 40 + e * 120, 'rgba(255,230,180,.85)'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 3 + e * 5, 0, TAU); ctx.fill();
    ctx.strokeStyle = `rgba(255,255,255,${e * 0.5})`; ctx.beginPath(); ctx.arc(cx, cy, 30 + e * 30, 0, TAU); ctx.stroke();
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui gift-ui-bottom gift-slow"><p className="gift-kicker">{d.coords}</p><Title>{d.to}'s Star</Title><p className="gift-letter">{d.message}</p><p className="gift-sign">{d.from}</p></div>
    </>
  );
}

/* 11. Garden for Mum: every tap plants a blooming flower; petals spell thank you. */
function Garden({ d }) {
  const [n, setN] = useState(0);
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#fff4e6', '#ffe1e8', '#e9f7ef']);
    ctx.fillStyle = '#cfe9d6'; ctx.beginPath(); ctx.ellipse(s.w / 2, s.h * 1.05, s.w * 0.8, s.h * 0.3, 0, 0, TAU); ctx.fill();
    const fl = s.data.fl ||= Array.from({ length: 9 }, (_, i) => ({ x: s.w * (0.08 + i * 0.105), y: s.h * rand(0.78, 0.9), g: 0, c: pick(['#ff8fab', '#ffb703', '#c77dff', '#fb6f92']), k: rand(5, 8) | 0, r: rand(14, 22) }));
    s.clicks.forEach(([x, y]) => fl.push({ x, y: Math.max(y, s.h * 0.55), g: 0, c: pick(['#ff8fab', '#ffb703', '#c77dff', '#fb6f92', '#ff595e', '#8ecae6']), k: rand(5, 9) | 0, r: rand(16, 30) }));
    fl.forEach((f) => {
      f.g = Math.min(1, f.g + s.dt * 0.7); const g = 1 - (1 - f.g) ** 3;
      ctx.strokeStyle = '#5a9f6e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(f.x, s.h); ctx.lineTo(f.x, f.y); ctx.stroke(); ctx.lineWidth = 1;
      for (let p = 0; p < f.k; p++) { const a = (p / f.k) * TAU + Math.sin(s.t + f.x) * 0.05; ctx.fillStyle = f.c; ctx.beginPath(); ctx.ellipse(f.x + Math.cos(a) * f.r * 0.6 * g, f.y + Math.sin(a) * f.r * 0.6 * g, f.r * 0.6 * g, f.r * 0.3 * g, a, 0, TAU); ctx.fill(); }
      ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.22 * g, 0, TAU); ctx.fill();
    });
    if (s.clicks.length) setN((x) => x + s.clicks.length);
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui">
        <p className="gift-kicker is-dark">Tap to plant a flower · {9 + n} flowers for you</p>
        <Title className="is-dark">Thank you, {d.to}</Title>
        <p className="gift-letter is-dark">{d.message}</p>
      </div>
    </>
  );
}

/* 12. Graduation: caps fly, confetti falls, and a certificate unrolls. */
function Graduation({ d }) {
  const draw = (ctx, s) => {
    sky(ctx, s.w, s.h, ['#0b1736', '#13306b', '#1f4aa8']);
    const fx = s.data.fx ||= [];
    if (Math.random() < 0.03 || s.clicks.length) burst(fx, rand(0.1, 0.9) * s.w, s.h * 0.2, { n: 60, kind: 'paper', speed: 220, life: 3.2, colors: ['#ffd166', '#fff', '#7ec8ff', '#f4a261'] });
    stepParticles(ctx, fx, s.dt);
    const caps = s.data.caps ||= Array.from({ length: 7 }, (_, i) => ({ x: 0.15 + i * 0.12, t: rand(0, 3), p: rand(2.6, 3.4) }));
    caps.forEach((c) => {
      const k = ((s.t + c.t) % c.p) / c.p, y = s.h * (0.95 - Math.sin(k * Math.PI) * 0.75), x = c.x * s.w;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(s.t * 2 + c.t) * 0.6);
      ctx.fillStyle = '#0a0a14'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(0, -12); ctx.lineTo(26, 0); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill();
      ctx.fillRect(-12, 4, 24, 10); ctx.strokeStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 14); ctx.stroke(); ctx.restore();
    });
  };
  return (
    <>
      <Canvas draw={draw} />
      <div className="gift-ui">
        <div className="gift-cert">
          <p className="text-xs uppercase tracking-[.2em] text-[#8a6a2a]">Certificate of being amazing</p>
          <p className="mt-3 font-serif text-3xl italic text-[#2a1f0c] md:text-4xl">{d.to}</p>
          <p className="mt-2 text-sm text-[#5a4a2a]">{d.degree} · Class of {d.year}</p>
          <p className="mt-4 font-serif text-lg italic leading-7 text-[#3a2c12]">{d.message}</p>
          <p className="mt-4 text-sm text-[#8a6a2a]">{d.from}</p>
        </div>
      </div>
    </>
  );
}

export const SCENES = { Proposal, Birthday, Anniversary, Valentine, LongDistance, Sorry, Lanterns, Fireworks, Letters, NamedStar, Garden, Graduation };

