import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '@/components/Icon';
import Seo from '@/components/Seo';
import NotFound from '@/pages/NotFound';
import { PageHero, Head, Btn } from '@/components/Ui';
import BookCall from '@/components/BookCall';
import LeadForm, { Honeypot, Submit, FormError, useLead } from '@/components/LeadForm';
import { FaqList, faqLd, PostList } from '@/components/Blocks';
import { FeaturedCase, NotFor, Promise, PROMISE, ReviewAside, Local } from '@/components/Sales';
import { HUBS, TOOLS, AUTHOR } from '@/data/growth';
import { SOLUTIONS } from '@/data/solutions';
import { POSTS } from '@/data/blog';
import { SITE } from '@/data/site';
import { estimate, MODULES } from '@/data/pricing';
import { waHref } from '@/lib/wa';
import { AuthorAvatar } from '@/components/Author';
import { FeaturePrices } from '@/components/QuickQuote';
import SLUGS from '@/data/route-slugs.json';
import { listFor } from '@/data/lists';

const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
const ORG = { '@id': `${SITE.url}/#org` };

/* ---------------- Thank-you page ---------------- */

const lastLead = () => { try { return JSON.parse(sessionStorage.getItem('nx_last_lead') || 'null'); } catch { return null; } };
const caseFor = (t = '') => (/lms|learn|course|school|nurs|train/i.test(t) ? 'vuy' : /tutor|book/i.test(t) ? 'monty-tutor' : /shop|store|commerce|carpet/i.test(t) ? 'mega-carpets' : /ai|chat|data/i.test(t) ? 'tiktokslang' : /saas|app|escrow|fintech/i.test(t) ? 'midpoint' : 'fluidstream');

function BookForm({ lead }) {
  const [state, submit] = useLead('booking', (f) => ({ name: lead?.name || f.name, email: lead?.email || f.email, service: lead?.service, message: 'Call booked from the thank-you page', extra: { 'Call booked': f.call_local, 'Call time (Dhaka)': f.call_dhaka, 'Call time (UTC)': f.call_utc } }), { thanks: false });
  if (state.status === 'done') return <p className="rounded-[5px] border bg-white p-5 text-[15px] text-ink" role="status">Your call is booked. You will get a calendar confirmation by email.</p>;
  return (
    <form onSubmit={submit} className="grid gap-3">
      <Honeypot />
      {!lead?.email && <div className="grid gap-3 sm:grid-cols-2"><input name="name" required placeholder="Your name" aria-label="Your name" className="field-x" /><input name="email" type="email" required placeholder="Email" aria-label="Email" className="field-x" /></div>}
      <BookCall />
      <Submit state={state}>Confirm my call</Submit>
      <FormError state={state} />
    </form>
  );
}

export function ThankYou() {
  const [lead, setLead] = useState(null);
  useEffect(() => { setLead(lastLead()); }, []);
  const first = lead?.name?.split(' ')[0];
  const steps = [
    ['Now', 'Your request is saved and a senior engineer has it. A confirmation email is on its way.'],
    ['Within 24 hours', 'You get a reply with questions or a first fixed-price proposal. No sales team in between.'],
    ['Free 30-minute call', 'We agree the scope, the must-haves and the launch date. Book a time below.'],
    ['Written proposal', 'A fixed price, milestones and a launch date. You pay per approved milestone and own all the code.'],
  ];
  return (
    <>
      <Seo title="Thank You: Here Is What Happens Next" description="Your request reached Nexolio IT. See what happens next, book your free call and read a case study." noindex crumb="Thank you" />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-12 pt-40 lg:pt-48">
          <span className="lead-done-icon"><Icon className="fa-solid fa-rocket" /></span>
          <h1 className="h1 mt-6 max-w-3xl">{first ? `Thanks, ${first}. We have your request.` : 'Thanks. We have your request.'}</h1>
          <p className="lead mt-5 max-w-2xl">A senior engineer will reply within 24 hours. Here is exactly what happens next.</p>
        </div>
      </section>
      <section className="section pt-2">
        <div className="shell grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">
          {steps.map(([t, d], i) => <div key={t} className="bg-white p-7"><span className="mono text-xs text-brand-500">0{i + 1}</span><h2 className="mt-3 text-lg tracking-tight">{t}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
        </div>
      </section>
      <section className="section border-t bg-mist" id="book">
        <div className="shell grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="card-x"><h2 className="h3">Book your free call now</h2><p className="mt-2 text-[15px] text-slate">Pick a time in your own time zone. It takes 30 seconds and saves a round of emails.</p><div className="mt-6"><BookForm lead={lead} /></div></div>
          <div className="grid content-start gap-6">
            <Promise />
            <a href={waHref("Hi, I just sent a request on your website.")} target="_blank" rel="noopener" className="card-x flex items-center gap-4"><Icon className="fa-brands fa-whatsapp text-2xl text-[#25d366]" /><span><span className="block text-ink">Prefer chat?</span><span className="text-sm text-slate">Message us on WhatsApp for a faster reply.</span></span></a>
          </div>
        </div>
      </section>
      <FeaturedCase slug={caseFor(`${lead?.service || ''} ${lead?.source || ''}`)} title="While you wait: a project like yours" />
    </>
  );
}

/* ---------------- Switch from your current developer ---------------- */

const RESCUE_STEPS = [
  ['Free code review', 'Send us repository access (read-only is fine). Within 3 working days we tell you what state the code is in, what works, what is risky and what it will take to finish.'],
  ['Fixed plan to finish', 'A written plan with a fixed price and dates to get the project live, split into milestones. You decide whether to fix, finish or rebuild parts.'],
  ['Safe handover', 'We secure the accounts first: domain, hosting, repository, app stores and payment keys move into your name, so no one can lock you out again.'],
  ['Finish and launch', 'Weekly demos on a staging link until launch, then a bug-fix period and optional care plan. You own all the code.'],
];
const RESCUE_FAQS = [
  ['Can you take over a project another developer started?', 'Yes. We work with Laravel, PHP, React, Next.js, Node.js, WordPress and most common stacks. We start with a code review so you know honestly whether the existing work is worth keeping before you pay for anything else.'],
  ['My developer disappeared and I do not have the code. What now?', 'First check what you can still reach: the hosting account, the domain registrar and any Git service. If the site is live on hosting you control, we can usually recover the files and database. We help you regain access to accounts in your name.'],
  ['Is it cheaper to fix or rebuild?', 'It depends on the code quality. As a rule of thumb, if more than half of the core features need rewriting or there are no tests and no structure, a clean rebuild of those parts is often cheaper and faster. The code review gives you the numbers for both options.'],
  ['How fast can you start?', 'Usually within a week of the code review. For a site that is down or a security problem, we can start on the urgent fix the same or next day.'],
  ['Will I own everything this time?', 'Yes. Code lives in a repository in your name, accounts are registered to you, and full ownership transfers on payment of each milestone. That is in the written proposal.'],
];

export function SwitchDeveloper() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: 'Project rescue and developer takeover', serviceType: 'Software project rescue', provider: ORG, url: `${SITE.url}/switch-developer`, description: 'Take over and finish an unfinished website, app or software project from another developer, starting with a free code review.' },
    faqLd(RESCUE_FAQS),
  ] };
  return (
    <>
      <PageHero seo={{ title: 'Switch Developers: Finish Your Unfinished Project', description: 'Developer gone quiet or project stuck? We review your code free, give a fixed price to finish it and move every account into your name.', schema, crumb: 'Switch developer' }}
        eyebrow="Project rescue" title={<>Stuck with an unfinished project? <span className="text-grad">We will finish it.</span></>}
        lead="Missed deadlines, a developer who stopped replying, or code nobody else can work on. Start with a free code review and get a fixed price to get it live.">
        <Btn href="#start" arrow className="h-12 px-7 text-base">Get a free code review</Btn>
        <Btn href={waHref('Hi, I have an unfinished project and need a new developer.')} variant="ghost" className="h-12 px-7 text-base"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
      </PageHero>
      <section className="section pt-4">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <div className="prose-n max-w-none">
            <h2 className="h3">Signs it is time to switch</h2>
            <ul className="mt-6 grid gap-3">{['Deadlines keep moving and you cannot see working software', 'Messages take days to answer, or stop', 'Every fix breaks something else', 'You do not have access to the code, hosting or domain', 'The quote keeps growing for the same scope', 'No one else can read or work on the code'].map((x) => <li key={x} className="flex gap-3 text-[15px] text-ink"><span className="bullet mt-2" />{x}</li>)}</ul>
          </div>
          <div className="prose-n max-w-none">
            <h2 className="h3">What to do before you switch</h2>
            <p className="mt-5 text-[15px] leading-7 text-slate">Do not end the old contract in anger before you have the keys. Ask, politely and in writing, for the source code, the database export and the logins for hosting, domain and any third-party services. Change passwords for anything that takes payments. Save copies of the proposal, invoices and chat history: they show what was agreed. Then send us whatever you have, even if it is only a live URL, and we will tell you what is recoverable.</p>
          </div>
        </div>
      </section>
      <section className="section border-t bg-mist">
        <div className="shell">
          <Head eyebrow="How the takeover works" title="Four steps, no surprises." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] md:grid-cols-4">
            {RESCUE_STEPS.map(([t, d], i) => <div key={t} className="bg-white p-7"><span className="mono text-xs text-brand-500">0{i + 1}</span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-2 text-[15px] leading-6 text-slate">{d}</p></div>)}
          </div>
          <Promise className="mt-10" />
        </div>
      </section>
      <section className="section border-t"><div className="shell grid gap-12 lg:grid-cols-[1fr_1.4fr]"><Head eyebrow="FAQ" title="Questions about switching." /><FaqList faqs={RESCUE_FAQS} /></div></section>
      <section className="section border-t bg-mist" id="start">
        <div className="shell grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="card-x"><h2 className="h3">Get a free code review</h2><p className="mt-2 text-[15px] text-slate">Tell us what was built, what is missing and what stack it uses, if you know.</p><LeadForm source="switch-developer" service="Project rescue" cta="Get my free code review" className="mt-6" narrow /></div>
          <div className="grid content-start gap-6"><ReviewAside seed={3} /><NotFor /></div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Sample proposal and timeline ---------------- */

export function SampleProposal() {
  const mods = ['courses', 'exams', 'payments'];
  const e = estimate({ service: 'lms', units: 12, modules: mods });
  const plan = [
    ['Week 1', 'Discovery and scope', 'Roles, user journeys, content inventory, sign-off on the screen list', 'Signed scope'],
    ['Week 2', 'Design', 'Clickable prototype of student, teacher and admin screens', 'Approved prototype'],
    ['Weeks 3 to 4', 'Build: core', 'Accounts and roles, course builder, lessons and progress tracking', 'Staging demo 1'],
    ['Weeks 5 to 6', 'Build: exams and payments', 'Quizzes with auto-grading, certificates, Stripe checkout for paid courses', 'Staging demo 2'],
    ['Week 7', 'Testing and content', 'Testing on phones and desktops, content upload, fixes', 'Launch-ready build'],
    ['Week 8', 'Launch and handover', 'Go live, training call, documentation, code and accounts handed over', 'Live platform'],
  ];
  const pay = [['To start: on signing', 0.3], ['Midway: approved staging build (demo 2)', 0.4], ['At launch: live and handed over', 0.3]];
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Sample software proposal and project timeline', url: `${SITE.url}/sample-proposal`, publisher: ORG };
  return (
    <>
      <PageHero seo={{ title: 'Sample Software Proposal and Project Timeline', description: 'See what a Nexolio IT proposal looks like: scope, fixed price by feature, an 8-week timeline, milestone payments and what you get at launch.', schema, crumb: 'Sample proposal' }}
        eyebrow="Sample proposal" title="What you get before you pay anything."
        lead="This is the format of every proposal we send, shown for an example LMS project. Your proposal has your scope, your prices and your dates." />
      <section className="section pt-4">
        <div className="shell max-w-4xl">
          <div className="proposal">
            <div className="proposal-head"><p className="text-xs uppercase tracking-[.14em] text-white/60">Sample · not a real client</p><p className="mt-2 text-2xl text-white">Proposal: online learning platform for a training school</p><p className="mt-1 text-sm text-white/60">Prepared by Mahin Nur, Nexolio IT · valid for 30 days</p></div>
            <div className="proposal-body">
              <h2 className="text-lg text-ink">1. Summary</h2>
              <p className="mt-2 text-[15px] leading-7 text-slate">A custom LMS where students buy and take courses, teachers build lessons and grade, and admins manage enrollments and reports. Launch in 8 weeks for a fixed price of {usd(e.total)}.</p>
              <h2 className="mt-8 text-lg text-ink">2. Scope and price</h2>
              <table className="tool-table mt-3"><tbody>{e.lines.map(([l, v]) => <tr key={l}><td>{l}</td><td className="text-right">{usd(v)}</td></tr>)}<tr><td className="text-ink">Fixed price</td><td className="text-right text-ink">{usd(e.total)} <Local usd={e.total} className="block text-xs text-slate" /></td></tr></tbody></table>
              <p className="mt-3 text-sm text-slate">Not included: live classes ({usd(MODULES.liveClass.price)}), mobile app ({usd(MODULES.mobileApp.price)}), content writing. Hosting is billed by the provider to your account, about $20 to $60 a month.</p>
              <h2 className="mt-8 text-lg text-ink">3. Timeline</h2>
              <div className="timeline mt-4">{plan.map(([w, t, d, out]) => <div key={w} className="timeline-row"><span className="mono text-xs text-brand-600">{w}</span><div><p className="text-[15px] text-ink">{t}</p><p className="text-sm text-slate">{d}</p></div><span className="timeline-out">{out}</span></div>)}</div>
              <h2 className="mt-8 text-lg text-ink">4. Payments by milestone</h2>
              <table className="tool-table mt-3"><tbody>{pay.map(([l, p]) => <tr key={l}><td>{l}</td><td className="text-right">{Math.round(p * 100)}% · {usd(e.total * p)}</td></tr>)}</tbody></table>
              <h2 className="mt-8 text-lg text-ink">5. Our promise</h2>
              <p className="mt-2 text-[15px] leading-7 text-slate">{PROMISE.title}. {PROMISE.text}</p>
              <h2 className="mt-8 text-lg text-ink">6. At launch you receive</h2>
              <ul className="mt-3 grid gap-2 text-[15px] text-slate">{['All source code in a repository in your name', 'Hosting, domain and service accounts in your name', 'Admin training call and written documentation', '30 days of free bug fixes after launch', 'Optional care plan from $79 a month'].map((x) => <li key={x} className="flex gap-3"><Icon className="fa-solid fa-plus mt-1.5 text-[10px] text-brand-500" />{x}</li>)}</ul>
            </div>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <div><h2 className="h3">What to check in any proposal</h2>
              <ul className="mt-5 grid gap-3 text-[15px] leading-7 text-slate">{[
                'A screen-by-screen or feature-by-feature scope, not one line that says "LMS platform".',
                'A fixed price per feature, so you can drop items without renegotiating everything.',
                'Dates for each milestone and what you will be able to click on at each one.',
                'Payments tied to approved milestones, never most of the money up front.',
                'Written ownership: code, designs and accounts move to you.',
                'What is not included, so there are no surprise invoices later.',
              ].map((x) => <li key={x} className="flex gap-3"><Icon className="fa-solid fa-plus mt-2 text-[10px] text-brand-500" />{x}</li>)}</ul></div>
            <div><h2 className="h3">How we keep to the timeline</h2>
              <p className="mt-5 text-[15px] leading-7 text-slate">The timeline above is built from the same weeks as our price list: every feature has a build time, and the plan adds design, testing and launch around them. You see working software on a staging link from week 3, so you never wait until the end to find out where things stand.</p>
              <p className="mt-4 text-[15px] leading-7 text-slate">Most delays come from waiting on content and feedback, so the proposal lists what we need from you and when. If something on our side puts a date at risk, you hear about it the same week with a recovery plan, and the fixed price does not change.</p></div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3"><Btn to="/contact" arrow className="h-12 px-7">Get my own proposal in 24 hours</Btn><Btn to="/tools/lms-cost-calculator" variant="ghost" className="h-12 px-7">Try the LMS cost calculator</Btn></div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Topic hubs ---------------- */

export function HubPage() {
  const { slug } = useParams();
  const h = HUBS.find((x) => x.slug === slug);
  if (!h) return <NotFound />;
  const sol = SOLUTIONS.find((s) => s.slug === h.sol);
  const posts = POSTS.filter((p) => p.sol === h.sol);
  const cost = posts.filter((p) => p.category === 'Cost & Pricing' || /cost|price/.test(p.slug));
  const rest = posts.filter((p) => !cost.includes(p));
  const tools = TOOLS.filter((t) => t.sol === h.sol);
  const buyers = SLUGS.buyers.filter((b) => b.sol === h.sol);
  const compares = SLUGS.compare.filter((c) => c.sol === h.sol);
  const list = listFor(h.sol);
  const url = `${SITE.url}/guides/${h.slug}`;
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: h.name, url, description: h.lead, publisher: ORG,
    mainEntity: { '@type': 'ItemList', itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/insights/${p.slug}`, name: p.title })) } };
  return (
    <>
      <PageHero seo={{ title: `${h.name}: Costs, Planning and How to Build`, description: `${h.lead} ${posts.length} guides, free cost calculators and real projects.`.slice(0, 158), schema, trail: [['Guides', '/guides']], crumb: h.name }}
        eyebrow="Topic guide" title={h.name} lead={`${h.lead} Start with costs, then planning, then choosing who builds it.`}>
        <Btn to={`/solutions/${h.sol}`} arrow className="h-12 px-7">{sol.name}</Btn>
        {tools[0] && <Btn to={`/tools/${tools[0].slug}`} variant="ghost" className="h-12 px-7">{tools[0].name}</Btn>}
      </PageHero>
      {cost.length > 0 && <section className="section pt-4"><div className="shell"><Head eyebrow="Start here" title={`What ${h.topic} really costs`} /><PostList posts={cost} className="mt-10" /></div></section>}
      {rest.length > 0 && <section className="section border-t bg-mist"><div className="shell"><Head eyebrow="Planning and building" title={`Everything else about ${h.topic}`} /><PostList posts={rest} className="mt-10" /></div></section>}
      <section className="section border-t">
        <div className="shell grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="h3">{sol.name} prices at a glance</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate">{sol.intro?.[0]}</p>
            <FeaturePrices sol={h.sol} className="mt-6" />
          </div>
          <div className="grid content-start gap-6">
            {list && <Link to={`/free/${list.slug}`} className="check-cta"><span className="eyebrow !mb-1">Free download</span><span className="block text-lg text-ink">{list.title}</span><span className="mt-1 block text-sm text-slate">{list.pitch}</span></Link>}
            {buyers.length > 0 && <div className="card-x"><p className="eyebrow">For your kind of business</p><ul className="grid gap-2">{buyers.map((b) => <li key={b.slug}><Link to={`/for/${b.slug}`} className="link-x text-[15px]">{b.h1} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>)}</ul></div>}
            {compares.length > 0 && <div className="card-x"><p className="eyebrow">Honest comparisons</p><ul className="grid gap-2">{compares.map((c) => <li key={c.slug}><Link to={`/compare/${c.slug}`} className="link-x text-[15px]">{c.h1} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>)}</ul></div>}
          </div>
        </div>
      </section>
      <section className="section border-t">
        <div className="shell grid gap-6 md:grid-cols-2">
          <div className="card-x"><p className="eyebrow">Ready for a price?</p><p className="text-xl tracking-tight text-ink">{sol.name}</p><p className="mt-2 text-[15px] text-slate">{sol.lead}</p><Link to={`/solutions/${h.sol}`} className="link-x mt-5 text-sm">See prices, projects and process <Icon className="fa-solid fa-arrow-right arrow" /></Link></div>
          <div className="card-x"><p className="eyebrow">Free tools</p><ul className="grid gap-3">{tools.map((t) => <li key={t.slug}><Link to={`/tools/${t.slug}`} className="link-x text-[15px]">{t.name} <Icon className="fa-solid fa-arrow-right arrow" /></Link></li>)}<li><Link to="/sample-proposal" className="link-x text-[15px]">Sample proposal and timeline <Icon className="fa-solid fa-arrow-right arrow" /></Link></li></ul></div>
        </div>
      </section>
    </>
  );
}

export function HubsIndex() {
  const schema = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: HUBS.map((h, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}/guides/${h.slug}`, name: h.name })) };
  return (
    <>
      <PageHero seo={{ title: 'Software Buying Guides by Topic', description: 'Topic guides for LMS, e-commerce, SaaS, AI, websites, apps, ERP and WordPress: every article on costs, planning and hiring in one place.', schema, crumb: 'Guides' }}
        eyebrow="Guides" title="Every guide, sorted by what you want to build." lead="Pick a topic to see all our articles on cost, planning and hiring for it, plus the matching free calculator." />
      <section className="section pt-4">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HUBS.map((h) => <Link key={h.slug} to={`/guides/${h.slug}`} className="card-x spot group"><h2 className="text-xl tracking-tight">{h.name}</h2><p className="mt-2 text-[15px] leading-6 text-slate">{h.lead}</p><p className="mt-4 text-sm text-ink">{POSTS.filter((p) => p.sol === h.sol).length} articles</p></Link>)}
        </div>
      </section>
    </>
  );
}

/* ---------------- Author ---------------- */

export function AuthorPage() {
  const posts = POSTS.slice(0, 12);
  const schema = { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Person', '@id': `${SITE.url}/authors/${AUTHOR.slug}#person`, name: AUTHOR.name, ...(AUTHOR.photo ? { image: SITE.url + AUTHOR.photo } : {}), jobTitle: AUTHOR.role, worksFor: ORG, sameAs: [AUTHOR.linkedin], knowsAbout: AUTHOR.expertise, description: AUTHOR.bio, url: `${SITE.url}/authors/${AUTHOR.slug}` } };
  return (
    <>
      <Seo title="Mahin Nur, Founder of Nexolio IT" description={AUTHOR.bio.slice(0, 155)} schema={schema} type="profile" crumb={AUTHOR.name} trail={[['Insights', '/insights']]} />
      <section className="hero hero-sm grid-lines relative overflow-hidden">
        <div className="shell relative pb-12 pt-40 lg:pt-48">
          <AuthorAvatar size="size-20" />
          <h1 className="h1 mt-6">{AUTHOR.name}</h1>
          <p className="lead mt-2">{AUTHOR.role}</p>
          <p className="mt-6 max-w-2xl text-[17px] leading-8 text-slate">{AUTHOR.bio}</p>
          <div className="mt-6 flex flex-wrap gap-2">{AUTHOR.expertise.map((x) => <span key={x} className="rounded-full border bg-white px-3 py-1 text-sm text-slate">{x}</span>)}</div>
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener" className="link-x mt-6 text-sm"><Icon className="fa-brands fa-linkedin" /> LinkedIn</a>
        </div>
      </section>
      <section className="section pt-4"><div className="shell"><Head eyebrow="Latest articles" title={`Written by ${AUTHOR.name}`} /><PostList posts={posts} className="mt-10" /></div></section>
    </>
  );
}

