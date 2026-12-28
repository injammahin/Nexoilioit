import LeadForm from '@/components/LeadForm';
import Icon from '@/components/Icon';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Ribbons from '@/components/Ribbons';
import Seo from '@/components/Seo';
import { cn } from '@/lib/utils';
import { PRODUCTS, SITE } from '@/data/site';

const V = {
  primary: 'bg-brand-500 text-white hover:bg-brand-700 shadow-[0_8px_24px_-10px_rgba(106,61,240,.7)]',
  dark: 'bg-ink text-white hover:bg-black',
  ghost: 'border bg-white/80 text-ink hover:bg-white hover:border-ink/25 backdrop-blur',
};

/** shadcn Button rendered as a router link or external anchor. */
export function Btn({ to, href, variant = 'primary', arrow, className, children, ...p }) {
  const cls = cn('h-10 rounded-full px-5 text-[15px] font-medium transition-all duration-300', V[variant], className);
  const inner = <>{children}{arrow && <Icon className="fa-solid fa-arrow-right arrow" />}</>;
  return (
    <Button asChild className={cls}>
      {href ? <a href={href} {...(href.startsWith('#') ? {} : { target: '_blank', rel: 'noopener' })} {...p}>{inner}</a> : <Link to={to} {...p}>{inner}</Link>}
    </Button>
  );
}

export function Head({ eyebrow, title, lead, center, className }) {
  return (
    <div className={cn('max-w-2xl', center && 'mx-auto text-center', className)} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

export function PageHero({ seo, eyebrow, title, lead, children }) {
  return (
    <section className="hero hero-sm grid-lines relative overflow-hidden">
      <Seo {...seo} />
      <Ribbons className="ribbons-hero" />
      <div className="shell relative pb-16 pt-40 lg:pb-24 lg:pt-48">
        <Badge variant="outline" className="mb-6 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate backdrop-blur" data-reveal>{eyebrow}</Badge>
        <h1 className="h1 max-w-4xl" data-reveal>{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl" data-reveal>{lead}</p>}
        {children && <div className="mt-9 flex flex-wrap gap-3" data-reveal>{children}</div>}
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="section">
      <div className="shell">
        <div className="cta-card relative overflow-hidden rounded-[5px] px-8 py-20 text-center sm:px-16 lg:py-28" data-reveal>
          <div className="aurora aurora-dark" aria-hidden="true"><span /><span /><span /></div>
          <Ribbons palette="dark" strands={50} angle={-0.6} className="ribbons-cta" />
          <p className="eyebrow relative !text-brand-300">Let's build</p>
          <h2 className="h2 mx-auto max-w-3xl !text-white">Ship your next product with a team that cares about the details.</h2>
          <p className="lead mx-auto mt-5 max-w-xl !text-white/65">Book a free 30-minute discovery call. You'll leave with a clear plan, whether or not you work with us.</p>
          <div className="cta-form relative mx-auto mt-10 max-w-2xl text-left">
            <LeadForm source="cta" dark fields={['phone', 'message']} cta="Get a fixed price in 24 hours" />
          </div>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/pricing" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white">Price it in 60 seconds <Icon className="fa-solid fa-arrow-right text-[10px]" /></Link>
            <span className="text-white/25">·</span>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white"><Icon className="fa-brands fa-whatsapp" /> Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Product mockups (pure UI, no screenshots needed) ---------- */
function Chrome({ url, children }) {
  return (
    <div className="overflow-hidden rounded-[5px] border bg-white shadow-[0_40px_80px_-40px_rgba(10,37,64,.35)]">
      <div className="flex items-center gap-2 border-b bg-mist px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto rounded-[4px] border bg-white px-3 py-0.5 text-[11px] text-slate">{url}</span>
      </div>
      {children}
    </div>
  );
}

function Bd3Mock() {
  const bars = [30, 55, 40, 70, 48, 85, 62];
  return (
    <Chrome url="bd3schools.com">
      <div className="grid gap-3 p-4 sm:grid-cols-[1.6fr_1fr]">
        <div className="rounded-[5px] bg-[#1d5fa8] p-5 text-white">
          <p className="text-[11px] opacity-70">Today's goal</p>
          <p className="mt-1 text-lg font-semibold">Answer 10 questions</p>
          <div className="mt-4 h-1.5 rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-white" /></div>
          <div className="mt-4 flex gap-2"><span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1d5fa8]">Start practising</span><span className="rounded-full border border-white/40 px-3 py-1 text-[11px]">Model test</span></div>
        </div>
        <div className="rounded-[5px] border p-4">
          <p className="text-[11px] text-slate">Accuracy</p><p className="text-2xl font-semibold">82%</p>
          <div className="mt-3 flex h-12 items-end gap-1">{bars.map((h, i) => <span key={i} className="flex-1 rounded-sm bg-[#1d5fa8]/80" style={{ height: `${h}%` }} />)}</div>
        </div>
        {[['Bangladesh Affairs', 74], ['Mathematics', 58], ['English', 66]].map(([s, v]) => (
          <div key={s} className="flex items-center gap-3 rounded-[5px] border px-4 py-2.5 text-xs sm:col-span-2">
            <span className="w-32 shrink-0">{s}</span><div className="h-1.5 flex-1 rounded-full bg-mist"><div className="h-full rounded-full bg-amber-400" style={{ width: `${v}%` }} /></div><span className="w-8 text-right">{v}%</span>
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function VeloMock() {
  return (
    <Chrome url="velo-ai.nexolioit.com">
      <div className="bg-[linear-gradient(160deg,#e9f5ee,#f7f4ee_60%,#fbe9dd)] px-6 py-10 text-center">
        <span className="rounded-full border bg-white/80 px-3 py-1 text-[11px]">✦ Velo AI · Shop builder</span>
        <p className="mt-4 text-2xl font-semibold tracking-tight text-ink">Speak your shop<br /><span className="text-[#1f5c47]">into existence.</span></p>
        <div className="relative mx-auto mt-6 grid size-24 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#bfe3d3_45%,#9ccfd8)] shadow-[0_0_0_8px_rgba(255,255,255,.5)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#9ccfd8]/30" />
          <span className="relative grid size-10 place-items-center rounded-full bg-white text-[#1f5c47]"><Icon className="fa-solid fa-microphone" /></span>
        </div>
        <div className="mx-auto mt-6 flex max-w-xs items-center gap-2 rounded-full bg-white px-4 py-2 text-left text-[11px] text-slate shadow-sm">✦ Uttara-te homemade cake bikri kori…<span className="ml-auto grid size-6 place-items-center rounded-full bg-[#1f5c47] text-white"><Icon className="fa-solid fa-arrow-up text-[9px]" /></span></div>
      </div>
    </Chrome>
  );
}

// Real product screenshots: drop files named <slug>.(png|jpg|webp) into src/assets/products/ and they replace the mockups.
const SHOTS = Object.fromEntries(Object.entries(import.meta.glob('../assets/products/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' }))
  .map(([k, v]) => [k.split('/').pop().replace(/\.\w+$/, ''), v]));

export function Products({ full }) {
  return (
    <div className="grid gap-10">
      {PRODUCTS.map((p, i) => {
        const shot = SHOTS[p.slug];
        return (
          <article key={p.slug} id={p.slug} className="product-panel scroll-mt-28 overflow-hidden rounded-[5px] border" style={{ '--accent': p.accent }} data-reveal>
            <div className="grid items-center gap-12 p-8 lg:grid-cols-[1fr_1.2fr] lg:p-14">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-[5px] text-lg font-bold text-white shadow-lg" style={{ background: p.accent }}>{p.name[0].toUpperCase()}</span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{p.name}</p>
                    <p className="flex items-center gap-1.5 text-xs text-slate"><span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> Live · {p.category}</p>
                  </div>
                </div>
                <h3 className="h3 mt-8">{p.headline}</h3>
                <p className="mt-4 text-[17px] leading-7 text-slate">{p.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn href={p.url} variant="dark" arrow>Visit {p.name}</Btn>
                  {!full && <Btn to={`/products#${p.slug}`} variant="ghost">Learn more<span className="sr-only"> about {p.name}</span></Btn>}
                </div>
              </div>

              <div className="stage !h-[300px] sm:!h-[420px]">
                <div className="stage-inner">
                  <div className="layer product-frame" style={{ '--d': 40 }}>
                    {shot ? (
                      <div className="overflow-hidden rounded-[5px] border bg-white">
                        <div className="flex items-center gap-1.5 border-b bg-mist px-3 py-2"><span className="size-2 rounded-full bg-[#ff5f57]" /><span className="size-2 rounded-full bg-[#febc2e]" /><span className="size-2 rounded-full bg-[#28c840]" /><span className="mx-auto rounded-[4px] border bg-white px-3 py-0.5 text-[10px] text-slate">{p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></div>
                        <img src={shot} alt={`${p.name} product screenshot`} loading="lazy" className="block h-auto w-full" />
                      </div>
                    ) : p.slug === 'bd3schools' ? <Bd3Mock /> : <VeloMock />}
                  </div>
                  {p.features.slice(0, 2).map((f, k) => (
                    <div key={f} className={`layer chip ${k ? 'chip-b' : 'chip-a'}`}>
                      <span className="grid size-8 place-items-center rounded-[5px] text-white" style={{ background: p.accent }}><Icon className={k ? 'fa-bolt' : 'fa-globe'} /></span>
                      <span className="text-sm font-medium">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {full && (
              <div className="grid gap-px border-t bg-[var(--border)] sm:grid-cols-3 lg:grid-cols-6">
                {p.features.map((f) => (
                  <div key={f} className="bg-white/80 px-5 py-5 text-sm backdrop-blur">
                    <span className="block h-0.5 w-5 rounded-full" style={{ background: p.accent }} />
                    <p className="mt-2 font-medium leading-5 text-ink">{f}</p>
                  </div>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}