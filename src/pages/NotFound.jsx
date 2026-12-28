import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Icon from '@/components/Icon';
import { Btn } from '@/components/Ui';
import { SOLUTIONS } from '@/data/solutions';
import { waHref } from '@/lib/wa';

export default function NotFound() {
  return (
    <section className="grid-lines min-h-[80vh] pb-20 pt-40">
      <Seo title="Page not found" noindex />
      <div className="shell text-center">
        <p className="mono text-sm text-brand-500">404</p>
        <h1 className="h2 mt-3">This page doesn't exist.</h1>
        <p className="lead mx-auto mt-4 max-w-xl">It may have moved. Here is where most people are heading:</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn to="/pricing" arrow>See prices</Btn>
          <Btn to="/solutions" variant="ghost">All services</Btn>
          <Btn href={waHref("Hi, I landed on a missing page on your site. Can you help?")} variant="ghost"><Icon className="fa-brands fa-whatsapp" /> WhatsApp us</Btn>
        </div>
      </div>
      <div className="shell mt-14 grid max-w-4xl gap-px overflow-hidden rounded-[5px] border bg-[var(--border)] sm:grid-cols-2">
        {SOLUTIONS.map((s) => <Link key={s.slug} to={`/solutions/${s.slug}`} className="flex items-center gap-3 bg-white p-5 text-[15px] text-ink transition hover:bg-mist"><Icon className={`${s.icon} text-brand-500`} /><span className="flex-1">{s.name}</span><Icon className="fa-solid fa-arrow-right text-xs text-slate" /></Link>)}
      </div>
      <p className="shell mt-8 text-center text-sm text-slate"><Link to="/tools" className="text-brand-600 underline underline-offset-2">Free cost calculators</Link> · <Link to="/insights" className="text-brand-600 underline underline-offset-2">Guides</Link> · <Link to="/work" className="text-brand-600 underline underline-offset-2">Our work</Link> · <Link to="/contact" className="text-brand-600 underline underline-offset-2">Contact</Link></p>
    </section>
  );
}
