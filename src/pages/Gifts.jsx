import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import { Btn, Head } from '@/components/Ui';
import { Faq, faqSchema } from '@/components/Faq';
import { Honeypot, LeadDone, Submit, FormError, useLead } from '@/components/LeadForm';
import NotFound from '@/pages/NotFound';
import { SITE } from '@/data/site';
import { GIFT_PLANS, GIFT_DEMOS, OCCASIONS, DREAM_GARDEN, GIFT_FAQS } from '@/data/gifts';
import { SCENES } from '@/gifts/scenes';
import { useCanvas, rand, TAU, sky, stars, drawStars, glow, heart } from '@/gifts/fx';

const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const SHOW = [...GIFT_DEMOS.slice(0, 4), 'garden', ...GIFT_DEMOS.slice(4)];

/** Hero sky: drifting hearts, lantern glows and stars that follow the pointer a little. */
function HeroSky() {
  const ref = useCanvas((ctx, s) => {
    sky(ctx, s.w, s.h, ['#07041a', '#1c0b3d', '#4a1252']);
    drawStars(ctx, s, stars(s, 180), 0.9);
    const H = s.data.H ||= Array.from({ length: 26 }, () => ({ x: Math.random(), y: rand(0, 1.2), v: rand(0.015, 0.04), r: rand(8, 20), p: rand(0, TAU), c: Math.random() < 0.5 ? 'rgba(255,120,170,.55)' : 'rgba(255,200,120,.5)' }));
    const mx = s.px > 0 ? (s.px / s.w - 0.5) * 30 : 0;
    H.forEach((h) => { h.y -= h.v * s.dt; if (h.y < -0.1) { h.y = 1.1; h.x = Math.random(); } const x = h.x * s.w + Math.sin(s.t * 0.7 + h.p) * 18 + mx * h.r / 20, y = h.y * s.h; glow(ctx, x, y, h.r * 3, h.c, 0.6); heart(ctx, x, y, h.r, h.c); });
  });
  return <canvas ref={ref} className="gift-canvas" aria-hidden="true" />;
}

function DemoCard({ d }) {
  return (
    <Link to={`/virtual-gifts/${d.slug}`} className={`gift-card ${d.tone}`} data-reveal>
      <span className="gift-card-art" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      <span className="relative mt-auto block">
        <span className="gift-chip">{d.occasion}</span>
        <span className="mt-3 block text-xl leading-snug tracking-tight text-white">{d.title}</span>
        <span className="mt-2 block text-sm leading-6 text-white/70">{d.blurb}</span>
        <span className="mt-4 inline-flex items-center gap-2 text-sm text-white">Open the live demo <Icon className="fa-solid fa-arrow-right text-xs" /></span>
      </span>
    </Link>
  );
}

function GardenCard({ big }) {
  return (
    <a href={DREAM_GARDEN.url} target="_blank" rel="noopener" className={`gift-card gift-garden ${big ? 'is-big' : ''}`} data-reveal>
      <img src={DREAM_GARDEN.img} alt="Nowrin's Dream Garden, a 3D virtual gift garden at night with sunflowers, lilies, planets and two avatars" width="1600" height="793" loading="lazy" />
      <span className="relative mt-auto block">
        <span className="gift-chip">Real gift · Dream World · 3D</span>
        <span className="mt-3 block text-2xl leading-snug tracking-tight text-white">{DREAM_GARDEN.title}</span>
        <span className="mt-2 block max-w-xl text-sm leading-6 text-white/75">{DREAM_GARDEN.blurb}</span>
        <span className="mt-4 inline-flex items-center gap-2 text-sm text-white">Walk through the garden <Icon className="fa-solid fa-arrow-up-right-from-square text-xs" /></span>
      </span>
    </a>
  );
}

function Plans({ onPick }) {
  return (
    <div className="sp-grid mt-12">
      {GIFT_PLANS.map((p) => (
        <div key={p.id} className={`sp-card ${p.pop ? 'is-pop' : ''}`} data-reveal>
          {p.pop && <span className="sp-tag">Most chosen</span>}
          <p className="text-sm text-slate">{p.name}</p>
          <p className="mt-2 text-5xl tabular-nums tracking-[-0.03em] text-ink">${p.price}</p>
          <p className="mt-1 text-sm text-slate">one-off · 24-hour delivery</p>
          <p className="mt-4 text-[15px] text-ink">{p.tag}</p>
          <ul className="mt-4 grid gap-2.5 text-[14px] text-slate">{p.items.map((x) => <li key={x} className="flex gap-2.5"><Icon className="fa-solid fa-plus mt-1 text-[10px] text-brand-500" />{x}</li>)}</ul>
          <a href="#order" onClick={() => onPick(p.id)} className={`btn-gift mt-7 ${p.pop ? '' : 'is-ghost'}`}>Create my {p.name} gift</a>
        </div>
      ))}
    </div>
  );
}

function OrderForm({ plan, setPlan }) {
  const [state, submit] = useLead('virtual-gift', (f) => {
    const p = GIFT_PLANS.find((x) => x.id === f.plan) || GIFT_PLANS[1];
    return { service: 'Virtual gift', package: `Virtual gift · ${p.name} ($${p.price})`, budget: `$${p.price}`, extra: { Occasion: f.occasion, 'Gift for': f.recipient, 'Needed by': f.needed } };
  });
  if (state.status === 'done') return <div className="form-x grid place-items-center text-center"><LeadDone name={state.name} note="We will WhatsApp or email you within a few hours to collect photos and details. Your gift is ready 24 hours after that." /></div>;
  return (
    <form onSubmit={submit} className="form-x grid gap-x-5 gap-y-5 md:grid-cols-2">
      <Honeypot />
      <label className="grid gap-2"><span className="text-sm text-ink">Your name *</span><input name="name" required autoComplete="name" className="field-x" placeholder="Your name" /></label>
      <label className="grid gap-2"><span className="text-sm text-ink">Email *</span><input name="email" type="email" required autoComplete="email" className="field-x" placeholder="you@email.com" /></label>
      <label className="grid gap-2"><span className="text-sm text-ink">WhatsApp</span><input name="phone" type="tel" autoComplete="tel" className="field-x" placeholder="+1 555 000 0000" /></label>
      <label className="grid gap-2"><span className="text-sm text-ink">Who is it for?</span><input name="recipient" className="field-x" placeholder="Their name" /></label>
      <label className="grid gap-2"><span className="text-sm text-ink">Occasion</span><select name="occasion" className="field-x" defaultValue="Anniversary">{OCCASIONS.map(([o]) => <option key={o}>{o}</option>)}<option>Other</option></select></label>
      <label className="grid gap-2"><span className="text-sm text-ink">Needed by</span><input name="needed" type="date" className="field-x" /></label>
      <div className="grid gap-2.5 md:col-span-2"><span className="text-sm text-ink">Plan</span>
        <div className="flex flex-wrap gap-2">{GIFT_PLANS.map((p) => <label key={p.id} className="chip-radio"><input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} /><span>{p.name} · ${p.price}</span></label>)}</div>
      </div>
      <label className="grid gap-2 md:col-span-2"><span className="text-sm text-ink">Your idea *</span><textarea name="message" required rows={4} className="field-x h-auto py-3" placeholder="Tell us your story, inside jokes, favourite song, colours, anything that makes it yours…" /></label>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5 md:col-span-2">
        <p className="text-sm text-slate">Pay only after you approve the preview plan · or <a href={wa('Hi Nexolio IT, I want a virtual gift.')} target="_blank" rel="noopener" className="text-brand-500 underline underline-offset-2">WhatsApp us</a></p>
        <Submit state={state}>Get my gift in 24 hours</Submit>
      </div>
      <div className="md:col-span-2"><FormError state={state} /></div>
    </form>
  );
}

export function GiftsPage() {
  const [plan, setPlan] = useState('signature');
  const url = `${SITE.url}/virtual-gifts`;
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: 'Virtual gifts', serviceType: 'Personalised animated digital gift', provider: { '@id': `${SITE.url}/#org` }, url, areaServed: 'Worldwide',
      description: 'Personal animated web gifts for anniversaries, birthdays, proposals and every special occasion, delivered in 24 hours.',
      offers: GIFT_PLANS.map((p) => ({ '@type': 'Offer', name: `${p.name} virtual gift`, price: p.price, priceCurrency: 'USD', url: `${url}#pricing`, availability: 'https://schema.org/InStock' })) },
    { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Virtual gift demos', itemListElement: GIFT_DEMOS.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: `${url}/${d.slug}`, name: d.title })) },
    faqSchema(GIFT_FAQS),
  ];
  return (
    <>
      <Seo title="Virtual Gifts: Birthday, Anniversary & Proposal Surprises" crumb="Virtual gifts" image={DREAM_GARDEN.img} schema={schema}
        description="Personal animated gifts for birthdays, anniversaries, proposals and more. Your photos, story and music, delivered in 24 hours from $100."
        keywords={['virtual gift', 'digital gift for girlfriend', 'virtual anniversary gift', 'virtual birthday gift', 'online proposal idea', 'personalized digital gift', 'long distance relationship gift', 'romantic website gift', 'last minute gift']} />

      <section className="gift-hero">
        <HeroSky />
        <div className="shell relative z-10 grid min-h-[86svh] content-center pb-16 pt-32 text-center">
          <p className="gift-kicker">Virtual gifts · delivered in 24 hours</p>
          <h1 className="gift-h1 mx-auto max-w-4xl">A gift they can walk into, tap, and never forget.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">Animated, personal web gifts for anniversaries, birthdays, proposals and every moment that matters. Your photos, your story, your music, ready in 24 hours from $100.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#order" className="btn-gift">Create my gift</a>
            <a href="#demos" className="btn-gift is-glass">See 13 live demos</a>
          </div>
          <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60"><span>24-hour delivery</span><span>Works on any phone</span><span>Private link</span><span>Pay after you approve the plan</span></p>
        </div>
      </section>

      <section className="section !pb-6">
        <div className="shell">
          <Head center eyebrow="For every occasion" title="Whatever you are celebrating, we will build it." />
          <div className="mt-10 flex flex-wrap justify-center gap-2.5" data-reveal>{OCCASIONS.map(([o, ic]) => <span key={o} className="gift-occ"><Icon className={ic} /> {o}</span>)}</div>
        </div>
      </section>

      <section className="section" id="demos">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6"><Head eyebrow="Live demos" title="Open them. Tap them. Imagine their face." lead="Every demo is fully interactive. Yours is built around your names, photos, words and music." /><a href="#order" className="btn-gift is-ink">Create mine</a></div>
          <div className="gift-grid mt-12">{SHOW.map((d) => (d === 'garden' ? <GardenCard key="g" big /> : <DemoCard key={d.slug} d={d} />))}</div>
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell">
          <Head center eyebrow="How it works" title="From your idea to their surprise in 24 hours." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[['Tell us the story', 'Pick an occasion and a plan, then share names, photos, songs and the little details only you know.'], ['We build it in 24 hours', 'Our designers and developers create the animation, the scene and every interactive moment around your story.'], ['Preview, then surprise them', 'Check your private link, ask for changes, then send it by WhatsApp, text, email or a QR code in a card.']].map(([t, d], i) => (
              <div key={t} className="ba-card" data-reveal><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg tracking-tight text-ink">{t}</h3><p className="mt-2 text-[15px] leading-7 text-slate">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="shell">
          <Head center eyebrow="Pricing" title="Simple prices. Unforgettable gifts." lead="One-off price, no subscription. Every plan is delivered within 24 hours and stays online for at least 12 months." />
          <Plans onPick={setPlan} />
        </div>
      </section>

      <section className="section border-t" id="order">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div data-reveal>
            <p className="eyebrow">Order your gift</p>
            <h2 className="h2">Tell us who it is for. We will do the magic.</h2>
            <p className="lead mt-4">We reply within a few hours to collect photos and details, then deliver your private gift link 24 hours later.</p>
            <a href={wa('Hi Nexolio IT, I want a virtual gift.')} target="_blank" rel="noopener" className="btn-gift is-ink mt-7"><Icon className="fa-brands fa-whatsapp" /> Order on WhatsApp</a>
          </div>
          <OrderForm plan={plan} setPlan={setPlan} />
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Head eyebrow="FAQ" title="Questions about virtual gifts." />
          <div data-reveal><Faq items={GIFT_FAQS} /></div>
        </div>
      </section>
    </>
  );
}

export function GiftDemoPage() {
  const { slug } = useParams();
  const d = GIFT_DEMOS.find((x) => x.slug === slug);
  const [opened, setOpened] = useState(false);
  if (!d) return <NotFound />;
  const Scene = SCENES[d.scene];
  const others = GIFT_DEMOS.filter((x) => x.slug !== d.slug).slice(0, 3);
  const url = `${SITE.url}/virtual-gifts/${d.slug}`;
  const schema = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: d.title, description: d.blurb, url, creator: { '@id': `${SITE.url}/#org` }, genre: `${d.occasion} virtual gift`,
    offers: { '@type': 'Offer', price: 100, priceCurrency: 'USD', url: `${SITE.url}/virtual-gifts#pricing` } };
  return (
    <>
      <Seo title={`${d.title}: ${d.occasion} Virtual Gift`.slice(0, 60)} crumb={d.title} trail={[['Virtual gifts', '/virtual-gifts']]} schema={schema}
        description={`${d.blurb} A live ${d.kw} demo. Yours made with your names and photos in 24 hours from $100.`.slice(0, 165)}
        keywords={[d.kw, `${d.occasion.toLowerCase()} virtual gift`, 'personalized digital gift', 'virtual gift ideas', 'romantic surprise online']} image={DREAM_GARDEN.img} />
      <section className="gift-stage">
        {opened ? <Scene d={d} /> : (
          <div className="gift-intro">
            <HeroSky />
            <div className="relative z-10 grid place-items-center text-center">
              <p className="gift-kicker">Demo · {d.occasion}</p>
              <h1 className="gift-h1 mt-3 max-w-3xl">{d.title}</h1>
              <button className="gift-box" onClick={() => setOpened(true)} aria-label="Open the gift"><span className="gift-box-lid" /><span className="gift-box-body" /><span className="gift-box-ribbon" /></button>
              <p className="text-sm text-white/70">Tap the box to open</p>
            </div>
          </div>
        )}
        <div className="gift-bar">
          <Link to="/virtual-gifts" className="gift-bar-back"><Icon className="fa-solid fa-arrow-left text-xs" /> All gifts</Link>
          <a href={`/virtual-gifts#order`} className="btn-gift is-sm">Create one like this · from $100</a>
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div data-reveal>
            <p className="eyebrow">About this gift</p>
            <h2 className="h2">{d.title}</h2>
            <p className="lead mt-4">{d.blurb}</p>
            <p className="mt-5 text-[16px] leading-8 text-slate">This is a live demo with sample names. Yours is designed around the person you love: their name, your photos and message, the song that means something to you both, and any inside joke you want hidden in it. It opens on any phone with a private link and is ready within 24 hours.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="/virtual-gifts#order" className="btn-gift is-ink">Create my {d.occasion.toLowerCase()} gift</a><a href={wa(`Hi Nexolio IT, I want a gift like "${d.title}".`)} target="_blank" rel="noopener" className="btn-gift is-ghost"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</a></div>
          </div>
          <div className="ba-card" data-reveal>
            <p className="text-ink">You can personalise</p>
            <ul className="case-list mt-4">{['Names, dates and every word on screen', 'Your photos, videos and a voice note', 'Colours, music and the animation style', 'Hidden messages and interactive surprises', 'A private link name and QR code'].map((x) => <li key={x}><Icon className="fa-solid fa-plus" /><span>{x}</span></li>)}</ul>
            <p className="mt-6 text-sm text-slate">From $100 · Signature $250 · Dream World $500 · 24-hour delivery</p>
          </div>
        </div>
      </section>
      <section className="section border-t !pt-14">
        <div className="shell"><p className="eyebrow">More gift ideas</p><div className="gift-grid mt-6">{others.map((o) => <DemoCard key={o.slug} d={o} />)}</div></div>
      </section>
    </>
  );
}
