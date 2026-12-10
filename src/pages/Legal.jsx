import { PageHero } from '@/components/Ui';
import { LEGAL } from '@/data/site';

export default function Legal({ kind }) {
  const d = LEGAL[kind];
  return (
    <>
      <PageHero seo={{ title: d.title, description: d.intro }} eyebrow="Legal" title={d.title} lead={d.intro} />
      <section className="shell max-w-3xl pb-24">
        <p className="text-sm text-slate">Last updated: December 2026</p>
        <div className="prose-n">
          {d.sections.map((s) => (
            <section key={s.h}><h2>{s.h}</h2>{s.p.map((p) => <p key={p}>{p}</p>)}</section>
          ))}
        </div>
      </section>
    </>
  );
}
