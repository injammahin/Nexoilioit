import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import NotFound from '@/pages/NotFound';
import { Head } from '@/components/Ui';
import { Honeypot, Submit, FormError, useLead } from '@/components/LeadForm';
import { FaqList, faqLd } from '@/components/Blocks';
import { ReviewAside } from '@/components/Sales';
import CHECKLISTS from '@/data/checklists.json';
import { SOLUTIONS } from '@/data/solutions';
import { TOOLS } from '@/data/growth';
import { SITE } from '@/data/site';
import { lower } from '@/lib/wa';

const kebab = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const LISTS = Object.values(CHECKLISTS).map((c) => ({ ...c, slug: kebab(c.title) }));
export const listFor = (sol) => LISTS.find((c) => c.sol === sol);
const FREE = 2; // sections shown before sign-up

function Gate({ c, onDone }) {
  const [state, submit] = useLead(`checklist-${c.id}`, () => ({ service: c.title, message: `Downloaded the ${c.title}` }));
  useEffect(() => { if (state.status === 'done') onDone(); }, [state.status, onDone]);
  return (
    <form onSubmit={submit} className="grid gap-2.5">
      <Honeypot />
      <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className="field-x field-dark" />
      <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className="field-x field-dark" />
      <Submit state={state} className="w-full">Send me the checklist</Submit>
      <FormError state={state} dark />
      <p className="text-xs text-white/50">Free. You also get three short emails with planning tips over the next nine days. Unsubscribe with one click.</p>
    </form>
  );
}

export function ChecklistPage() {
  const { slug } = useParams();
  const c = LISTS.find((x) => x.slug === slug);
  const [open, setOpen] = useState(false);
  const unlock = useCallback(() => setOpen(true), []);
  if (!c) return <NotFound />;
  const sol = SOLUTIONS.find((s) => s.slug === c.sol);
  const tool = TOOLS.find((t) => t.sol === c.sol);
  const count = c.sections.reduce((a, s) => a + s.items.length, 0);
  const faqs = [
    [`What is in the ${c.title}?`, `${count} checks in ${c.sections.length} sections: ${c.sections.map((s) => s.h.toLowerCase()).join(', ')}. Work through it with your team before you ask for quotes, and every developer will price the same scope.`],
    ['Is it really free?', 'Yes. Enter your name and email and the full checklist opens on this page and arrives in your inbox. You also get three short planning emails. There is no sales call unless you ask for one.'],
    ['What do I do once it is filled in?', `Send it to us or to any developer. Clear requirements cut quoting time and stop surprise costs later. If you send it to us, a senior engineer replies with a fixed price within 24 hours.`],
  ];
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'HowTo', name: c.title, description: c.pitch, step: c.sections.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.h, text: s.items.slice(0, 3).join('. ') })) },
    faqLd(faqs),
  ] };
  return (
    <>
      <Seo title={`Free ${c.title} (${count} Checks)`.length <= 60 ? `Free ${c.title} (${count} Checks)` : `Free ${c.title}`} description={`${c.pitch} ${count} checks in ${c.sections.length} sections. Free, by email.`.slice(0, 158)} schema={schema} trail={[['Free checklists', '/free']]} crumb={c.title} />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative grid gap-12 pb-14 pt-40 lg:grid-cols-[1.2fr_1fr] lg:pt-48">
          <div>
            <p className="eyebrow">Free checklist · {count} checks</p>
            <h1 className="h1 max-w-3xl !text-[clamp(2.2rem,4.6vw,3.6rem)]">{c.title}</h1>
            <p className="lead mt-5 max-w-2xl">{c.pitch}</p>
            <ul className="mt-7 grid gap-3">{c.bullets.map((b) => <li key={b} className="flex gap-3 text-[15px] text-ink"><Icon className="fa-solid fa-plus mt-1.5 text-[10px] text-brand-500" />{b}</li>)}</ul>
          </div>
          <div className="qq-result self-start">
            <p className="text-lg text-white">Get the full checklist</p>
            <p className="mb-4 mt-1 text-sm text-white/60">All {c.sections.length} sections, sent to your inbox.</p>
            {open ? <p className="rounded-[5px] bg-white/10 p-4 text-sm text-white">Sent. The full checklist is open below.</p> : <Gate c={c} onDone={unlock} />}
          </div>
        </div>
      </section>

      <section className="section pt-4">
        <div className="shell max-w-4xl">
          {c.sections.map((s, i) => (
            <div key={s.h} className={`check-sec ${!open && i >= FREE ? 'is-locked' : ''}`} aria-hidden={!open && i >= FREE ? 'true' : undefined}>
              <h2 className="text-xl tracking-tight text-ink"><span className="mono mr-3 text-sm text-brand-500">0{i + 1}</span>{s.h}</h2>
              {(open || i < FREE) && <ul className="mt-4 grid gap-2.5">{s.items.map((it) => <li key={it} className="check-item"><span className="check-box" />{it}</li>)}</ul>}
              {!open && i >= FREE && <p className="mt-2 text-sm text-slate">{s.items.length} checks · unlocked with your email</p>}
            </div>
          ))}
          {!open && <p className="mt-6 text-center text-sm text-slate"><a href="#top" onClick={(e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-brand-600 underline underline-offset-2">Unlock all {c.sections.length} sections</a></p>}
        </div>
      </section>

      <section className="section border-t">
        <div className="shell grid gap-10 md:grid-cols-3">
          {[
            ['Fill it in with your team', 'Go section by section with the people who will use the system every day. Tick what you need now, mark the rest as phase two, and write one line on anything unusual.'],
            ['Use it to compare quotes', 'Send the same filled-in list to every developer. Quotes then price the same scope, so you can compare them line by line instead of guessing what each one left out.'],
            ['Keep it as your scope', 'Attach the list to the contract. When a question comes up mid-project, the checklist settles what was agreed and what is a change.'],
          ].map(([t, d]) => <div key={t}><h2 className="text-lg tracking-tight text-ink">{t}</h2><p className="mt-2 text-[15px] leading-7 text-slate">{d}</p></div>)}
        </div>
      </section>

      <section className="section border-t bg-mist">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div><h2 className="h3">Questions</h2><FaqList faqs={faqs} className="mt-6" /></div>
          <div className="grid content-start gap-6">
            <div className="card-x"><p className="eyebrow">Next step</p><p className="text-[15px] text-slate">See prices and real projects on our <Link to={`/solutions/${c.sol}`} className="text-brand-600 underline underline-offset-2">{lower(sol.name)}</Link> page{tool && <>, or price it now with the <Link to={`/tools/${tool.slug}`} className="text-brand-600 underline underline-offset-2">{tool.name}</Link></>}.</p></div>
            <ReviewAside seed={c.id.length} />
          </div>
        </div>
      </section>
    </>
  );
}

export function FreeIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: LISTS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/free/${c.slug}`, name: c.title })) };
  return (
    <>
      <Seo title="Free Requirements Checklists for Software Projects" description="Free checklists for LMS, e-commerce, apps, websites, AI and ERP projects. Define your scope before you ask for quotes." schema={schema} crumb="Free checklists" />
      <section className="hero hero-sm grid-lines relative overflow-hidden"><div className="shell relative pb-12 pt-40 lg:pt-48"><p className="eyebrow">Free checklists</p><h1 className="h1 max-w-3xl">Plan your project before you pay for it.</h1><p className="lead mt-5 max-w-2xl">Requirements checklists we use with our own clients. Fill one in and every quote you get will price the same scope.</p></div></section>
      <section className="section pt-4">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LISTS.map((c) => <Link key={c.slug} to={`/free/${c.slug}`} className="card-x spot group"><h2 className="text-xl tracking-tight">{c.title}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{c.pitch}</p><p className="mt-4 text-sm text-ink">{c.sections.reduce((a, s) => a + s.items.length, 0)} checks</p></Link>)}
        </div>
      </section>
      <section className="section border-t"><div className="shell"><Head eyebrow="Why a checklist" title="Clear requirements are the cheapest part of any project." lead="Most budget overruns come from features nobody wrote down. An hour with a checklist saves weeks of change requests later." /></div></section>
    </>
  );
}
