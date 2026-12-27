import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

/** FAQ list: items = [[question, answer], ...]. */
export function Faq({ items }) {
  return (
    <Accordion type="single" collapsible className="border-t">
      {items.map(([q, a], i) => (
        <AccordionItem key={i} value={`f${i}`}>
          <AccordionTrigger className="py-6 text-left text-[17px] hover:no-underline focus-visible:ring-0">{q}</AccordionTrigger>
          <AccordionContent className="text-[15px] leading-7 text-slate">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export const faqSchema = (items) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
