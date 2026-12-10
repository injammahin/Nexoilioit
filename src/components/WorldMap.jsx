import { ratio, pins } from '@/data/map-pins.json';

const H = 100 / ratio;
const hq = pins.find((p) => p.hq);
const pt = (p) => [p.x, (p.y / 100) * H];

/** Static dotted world map with animated arcs (and travelling light pulses) from the delivery hub to every client location. */
export default function WorldMap({ dark }) {
  const [hx, hy] = pt(hq);
  const arcs = pins.filter((p) => !p.hq).map((p) => {
    const [x, y] = pt(p);
    const cx = (hx + x) / 2, cy = Math.min(hy, y) - Math.abs(hx - x) * 0.28;
    return { id: p.id, d: `M${hx},${hy} Q${cx},${cy} ${x},${y}` };
  });
  return (
    <div className={`world-map relative w-full ${dark ? 'world-map-dark' : ''}`} style={{ aspectRatio: ratio }} data-reveal>
      <img src="/images/world-map.svg" alt="World map of Nexolio IT client locations" className="map-img absolute inset-0 h-full w-full select-none" loading="lazy" draggable="false" />
      <svg viewBox={`0 0 100 ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="arc" x1="0" x2="1"><stop offset="0" stopColor="#6a3df0" /><stop offset="1" stopColor="#d946ef" /></linearGradient>
          <filter id="arc-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".35" /></filter>
        </defs>
        {arcs.map((a, i) => <path key={a.id} className="map-arc" style={{ '--d': `${i * 120}ms` }} d={a.d} fill="none" stroke="url(#arc)" strokeWidth={dark ? '.16' : '.28'} strokeLinecap="round" pathLength="1" />)}
        {dark && arcs.map((a, i) => (
          <g key={`p${a.id}`}>
            <path className="map-pulse" style={{ '--d': `${1.6 + i * 0.45}s` }} d={a.d} fill="none" stroke="#e9d5ff" strokeWidth=".9" strokeLinecap="round" pathLength="1" filter="url(#arc-glow)" />
            <path className="map-pulse" style={{ '--d': `${1.6 + i * 0.45}s` }} d={a.d} fill="none" stroke="#fff" strokeWidth=".3" strokeLinecap="round" pathLength="1" />
          </g>
        ))}
      </svg>
      {pins.map((p) => (
        <div key={p.id} className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
          <span className={`map-dot ${p.hq ? 'map-dot-hq' : ''}`} />
          <span className={`map-label pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] transition ${dark ? (p.hq ? 'opacity-100' : 'opacity-0 group-hover:opacity-100') : 'border bg-white text-ink opacity-0 shadow-sm group-hover:opacity-100'}`}>{p.label}</span>
        </div>
      ))}
    </div>
  );
}
