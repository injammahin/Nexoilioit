import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

export function FaqList({ faqs, className = '' }) {
  return (
    <Accordion type="single" collapsible className={`border-t ${className}`}>
      {faqs.map(([q, a], i) => (
        <AccordionItem key={i} value={`f${i}`}>
          <AccordionTrigger className="py-5 text-left text-[16px] hover:no-underline focus-visible:ring-0">{q}</AccordionTrigger>
          <AccordionContent className="text-[15px] leading-7 text-slate">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function PostList({ posts, className = '' }) {
  return (
    <div className={`grid gap-5 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {posts.map((p) => (
        <Link key={p.slug} to={`/insights/${p.slug}`} className="card-x group overflow-hidden p-0">
          {p.cover && <div className="aspect-[1200/630] overflow-hidden border-b bg-mist"><img src={p.cover} alt={p.title} loading="lazy" width="1200" height="630" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>}
          <div className="p-6"><p className="eyebrow">{p.category}{p.read ? ` · ${p.read}` : ''}</p><h3 className="text-[17px] leading-snug tracking-tight text-ink">{p.title}</h3></div>
        </Link>
      ))}
    </div>
  );
}

/** Plain paragraphs and headed lists from data files. */
export const Paras = ({ items, className = 'lead mt-5' }) => items.map((p, i) => <p key={i} className={className}>{p}</p>);
