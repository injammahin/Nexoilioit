import { siVercel, siStripe, siGoogle, siMeta, siShopify, siCoinbase, siFigma } from 'simple-icons';
import { faAws } from '@fortawesome/free-brands-svg-icons';

// Official brand marks (simple-icons / Font Awesome). Shown as platforms we build on, not as partners.
const aws = { title: 'AWS', path: faAws.icon[4], viewBox: `0 0 ${faAws.icon[0]} ${faAws.icon[1]}`, hex: 'FF9900' };
const LOGOS = [siVercel, siStripe, aws, siGoogle, siMeta, siShopify, siCoinbase, siFigma].map((s) => ({
  name: s.title === 'Amazon Web Services' ? 'AWS' : s.title, path: s.path, viewBox: s.viewBox || '0 0 24 24', color: `#${s.hex}`,
}));

function Logo({ l }) {
  return (
    <span className="platform group flex shrink-0 items-center gap-2.5" style={{ '--brand': l.color === '#000000' ? '#0a2540' : l.color }}>
      <svg viewBox={l.viewBox} className="h-7 w-auto" aria-hidden="true"><path d={l.path} fill="currentColor" /></svg>
      <span className="text-xl font-semibold tracking-tight">{l.name}</span>
    </span>
  );
}

export default function Platforms() {
  return (
    <section className="border-y py-10" aria-label="Platforms we build on">
      <p className="mb-8 text-center text-sm text-slate">Built on the platforms the world trusts</p>
      <div className="marquee">
        <div className="marquee-track !gap-16">
          {[...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => <Logo key={i} l={l} />)}
        </div>
      </div>
    </section>
  );
}
