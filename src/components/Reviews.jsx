import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { REVIEWS } from '@/data/reviews';

// Reviewer names/pronouns were swapped for the company name (disclosed in the note below).
const render = (text) => text.replace(/\[([^\]]+)\]/g, '$1');
const Stars = ({ className = '' }) => <span className={`flex gap-0.5 text-amber-400 ${className}`}>{[...Array(5)].map((_, i) => <Icon key={i} className="fa-star" />)}</span>;
const countries = [...new Set(REVIEWS.map((r) => r.country))];

function Avatar({ r, size = 'size-9' }) {
  return r.avatar
    ? <img src={r.avatar} alt="" loading="lazy" className={`${size} rounded-full border object-cover`} />
    : <span className={`${size} grid shrink-0 place-items-center rounded-full bg-brand-50 text-sm uppercase text-brand-600`}>{r.user[0]}</span>;
}

function Card({ r }) {
  return (
    <figure className="review-card">
      <Stars className="text-[11px]" />
      <blockquote className="mt-4 line-clamp-5 text-[15px] leading-7 text-ink/80">“{render(r.text)}”</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <Avatar r={r} />
        <span className="min-w-0 text-sm">
          <span className="block truncate text-ink">{r.user}</span>
          <span className="block text-xs text-slate">{r.country} · {r.when}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ list, reverse }) {
  const loop = [...list, ...list, ...list];
  return (
    <div className="marquee review-row">
      <div className={`marquee-track !gap-5 ${reverse ? 'is-reverse' : ''}`} style={{ animationDuration: `${list.length * 9}s` }}>
        {loop.map((r, i) => <Card key={i} r={r} />)}
      </div>
    </div>
  );
}

export default function Reviews() {
  const featured = REVIEWS.filter((r) => r.featured);
  const [f, setF] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setF((n) => (n + 1) % featured.length), 8000);
    return () => clearInterval(t);
  }, [featured.length]);
  const top = featured[f];
  const half = Math.ceil(REVIEWS.length / 2);

  return (
    <>
      {/* summary + featured quote */}
      <div className="grid overflow-hidden rounded-[5px] border bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]" data-reveal>
        <div className="relative border-b p-8 md:p-10 lg:border-b-0 lg:border-r">
          <p className="text-[64px] leading-none tracking-tight text-ink">5.0</p>
          <Stars className="mt-4 text-base" />
          <p className="mt-4 text-sm leading-6 text-slate">Average from <span className="text-ink">{REVIEWS.length} verified reviews</span> on Fiverr, from clients in {countries.length} countries.</p>
          <div className="mt-6 flex flex-wrap gap-1.5">{countries.map((c) => <span key={c} className="rounded-full border bg-mist px-2.5 py-1 text-xs text-slate">{c}</span>)}</div>
        </div>
        <div className="relative flex flex-col justify-between p-8 md:p-12">
          <Icon className="fa-quote-left absolute right-10 top-8 text-6xl text-brand-50" />
          <blockquote key={f} className="swap-in relative text-xl leading-9 tracking-tight text-ink md:text-2xl md:leading-10">“{render(top.text)}”</blockquote>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div key={f} className="swap-in flex items-center gap-3">
              <Avatar r={top} size="size-11" />
              <span className="text-sm"><span className="block text-ink">{top.user}</span><span className="text-xs text-slate">{top.country} · {top.when}</span></span>
            </div>
            <div className="flex gap-2">{featured.map((_, n) => (
              <button key={n} type="button" onClick={() => setF(n)} aria-label={`Show review ${n + 1}`} className={`h-1.5 rounded-full transition-all ${n === f ? 'w-8 bg-brand-500' : 'w-3 bg-line hover:bg-brand-200'}`} />
            ))}</div>
          </div>
        </div>
      </div>

      {/* endless rows: stays compact no matter how many reviews are added */}
      <div className="-mx-5 mt-5 space-y-5 md:-mx-8 xl:-mx-12" data-reveal>
        <Row list={REVIEWS.slice(0, half)} />
        <Row list={REVIEWS.slice(half)} reverse />
      </div>
      <p className="mt-6 text-xs text-slate">Reviews are quoted from Fiverr. The freelancer's name and pronouns are replaced with Nexolio IT.</p>
    </>
  );
}
