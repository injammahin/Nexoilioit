import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '@/components/Icon';
import { Btn } from '@/components/Ui';

const TAB_MS = 9000;
const SHOT_MS = 3000;

/** Stripe-style tabbed product showcase: auto-advancing tabs, 3D screenshot stack, animated content. */
export default function CaseShowcase({ cases }) {
  const { hash } = useLocation();
  const [tab, setTab] = useState(0);
  const [shot, setShot] = useState(0);
  const [paused, setPaused] = useState(false);
  const c = cases[tab];

  useEffect(() => {
    const i = cases.findIndex((x) => `#${x.slug}` === hash);
    if (i >= 0) setTab(i);
  }, [hash]);
  useEffect(() => setShot(0), [tab]);
  useEffect(() => {
    if (paused) return;
    const s = setInterval(() => setShot((n) => (n + 1) % c.gallery.length), SHOT_MS);
    const t = setTimeout(() => setTab((n) => (n + 1) % cases.length), TAB_MS);
    return () => { clearInterval(s); clearTimeout(t); };
  }, [tab, paused]);

  const layers = [0, 1, 2].map((k) => c.gallery[(shot + k) % c.gallery.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Tabs */}
      <div className="grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-3" role="tablist">
        {cases.map((x, i) => (
          <button key={x.slug} id={x.slug} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
            className={`relative scroll-mt-28 bg-white px-6 py-5 text-left transition ${tab === i ? '' : 'hover:bg-mist'}`}>
            <span className={`block text-[15px] font-semibold tracking-tight ${tab === i ? 'text-ink' : 'text-slate'}`}>{x.title}</span>
            <span className="mt-0.5 block text-xs text-slate">{x.type}</span>
            <span className="absolute inset-x-0 bottom-0 h-0.5 bg-line">
              {tab === i && <span key={`${tab}-${paused}`} className="tab-progress block h-full bg-brand-500" style={{ animationDuration: `${TAB_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
            </span>
          </button>
        ))}
      </div>

      {/* Panel */}
      <div className="showcase mt-6 grid items-center gap-12 overflow-hidden rounded-[5px] border p-8 lg:grid-cols-[1fr_1.25fr] lg:p-14">
        <div key={c.slug} className="swap-in">
          <p className="eyebrow">{c.type}</p>
          <h3 className="h3">{c.title}</h3>
          <p className="mt-4 text-[17px] leading-7 text-slate">{c.summary}</p>
          <ul className="mt-7 grid gap-x-5 gap-y-3 sm:grid-cols-2">
            {c.features.map((f, i) => (
              <li key={f} className="swap-in flex gap-2.5 text-sm leading-6" style={{ animationDelay: `${120 + i * 60}ms` }}>
                <span className="bullet mt-[9px]" />{f}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-1.5">
            {c.tech.map((t) => <span key={t} className="mono rounded-[4px] border bg-white px-2 py-0.5 text-[11px] text-slate">{t}</span>)}
          </div>
          {c.url && <Btn href={c.url} variant="dark" className="mt-8" arrow>View live</Btn>}
        </div>

        <div className="stage !h-[300px] sm:!h-[400px]">
          <div className="stage-inner">
            {layers.map((src, k) => (
              <figure key={`${c.slug}-${src}`} className={`layer shot shot-${k}`}>
                <div className="flex items-center gap-1 border-b bg-white/90 px-2.5 py-1.5"><span className="size-1.5 rounded-full bg-line" /><span className="size-1.5 rounded-full bg-line" /><span className="size-1.5 rounded-full bg-line" /></div>
                <img src={src} alt={k === 0 ? `${c.title} screen` : ''} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
