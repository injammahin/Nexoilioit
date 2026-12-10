import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { Btn } from '@/components/Ui';
import { WORK } from '@/data/site';

const SITES = WORK.filter((w) => w.url && !w.features).slice(0, 6);
const MS = 6000;

// Brand-dark project index: pick a row on the left, the live preview swaps on the right.
export default function WorkShowcase() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SITES.length), MS);
    return () => clearTimeout(t);
  }, [i, hold]);
  const w = SITES[i];
  const host = w.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  return (
    <section className="dark-band relative overflow-hidden py-24 text-white lg:py-32">
      <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow !text-[#b9a4ff]">Client work</p>
            <h2 className="h2 !text-white">Shipped, live and performing.</h2>
            <p className="mt-4 text-lg leading-8 text-white/60">Websites and platforms we built for businesses across {new Set(SITES.map((s) => s.country)).size} countries.</p>
          </div>
          <Btn to="/work" variant="ghost" arrow className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">All projects</Btn>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <ol className="border-t border-white/10" data-reveal>
            {SITES.map((s, n) => (
              <li key={s.slug}>
                <button type="button" onClick={() => setI(n)} onMouseEnter={() => setI(n)} aria-pressed={n === i}
                  className={`relative flex w-full items-center gap-5 border-b border-white/10 py-5 text-left transition ${n === i ? 'text-white' : 'text-white/45 hover:text-white/80'}`}>
                  <span className="mono w-6 text-xs text-white/40">0{n + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl tracking-tight">{s.title}</span>
                    <span className="mt-0.5 block truncate text-sm text-white/45">{s.type} · {s.country}</span>
                  </span>
                  <Icon className={`fa-solid fa-arrow-right text-sm transition ${n === i ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                  {n === i && <span key={`${i}-${hold}`} className={`work-progress ${hold ? 'is-held' : ''}`} style={{ '--ms': `${MS}ms` }} />}
                </button>
              </li>
            ))}
          </ol>

          <div data-reveal>
            <div className="overflow-hidden rounded-[5px] border border-white/10 bg-white/5 p-1.5 shadow-[0_50px_100px_-40px_rgba(0,0,0,.7)] backdrop-blur">
              <div className="flex items-center gap-2 px-3 py-2">
                <span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" /><span className="size-2.5 rounded-full bg-white/20" />
                <span className="mx-auto rounded-[4px] bg-white/10 px-3 py-0.5 text-[11px] text-white/60">{host}</span>
              </div>
              <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-white">
                <img key={w.slug} src={w.cover} alt={`${w.title}, ${w.type} website`} className="swap-in h-full w-full object-cover object-top" />
              </div>
            </div>
            <div key={w.slug} className="swap-in mt-6 flex flex-wrap items-start justify-between gap-4">
              <p className="max-w-xl leading-7 text-white/65">{w.summary}</p>
              <a href={w.url} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm text-[#b9a4ff] hover:text-white">Visit live site <Icon className="fa-solid fa-arrow-up-right-from-square text-xs" /></a>
            </div>
          </div>
        </div>
      </div>
      {/* preload the other screenshots quietly */}
      <div hidden>{SITES.map((s) => <link key={s.slug} rel="prefetch" as="image" href={s.cover} />)}</div>
    </section>
  );
}
