import { PageHero, Products as List, Cta } from '@/components/Ui';
import { PRODUCTS } from '@/data/site';

const schema = PRODUCTS.map((p) => ({
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name, url: p.url,
  applicationCategory: p.slug === 'bd3schools' ? 'EducationalApplication' : 'BusinessApplication',
  operatingSystem: 'Web', description: p.text, author: { '@id': 'https://nexolioit.com/#org' },
}));

export default function Products() {
  return (
    <>
      <PageHero
        seo={{ title: 'Products: bd3schools & Velo AI', description: 'Software products built by Nexolio IT: bd3schools, the exam-prep platform for BCS and government jobs, and Velo AI, the voice-powered online shop builder.', schema: { '@context': 'https://schema.org', '@graph': schema } }}
        eyebrow="Products"
        title={<>Products we build, <span className="text-grad">own and run.</span></>}
        lead="We design, build and operate our own software. Every lesson from running real products goes straight into the work we do for clients."
      />
      <section className="section pt-8"><div className="shell"><List full /></div></section>
      <Cta />
    </>
  );
}
