// Shared by all 114 brand pages.
import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { groups } from '../data/brands.js';
import { categories } from '../data/services.js';
import { carFaqs, electricSchedule, faultsFor, overrides, serviceSchedule } from '../data/content.js';
import Estimator from '../components/Estimator.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, Faults, LinkList, PageHead, PriceTable, Schedule, Section, Seo } from '../components/ui.jsx';

export default function BrandPage({ brand }) {
  const custom = overrides[brand.path] || {};
  const type = brand.premium ? 'luxury' : 'sedan';
  const intro = custom.intro || `Servicing, diagnostics and repair for ${brand.name} cars in ${site.city}, with a written price before any work.`;
  const others = groups.find((g) => g.name === brand.group).brands.filter((b) => b !== brand).slice(0, 12);
  return (
    <>
      <Seo title={`${brand.name} repair in ${site.city}`} description={intro} />
      <PageHead title={`${brand.name} repair`} intro={intro} crumbs={[['Brands', '/brands']]} waText={`Hello, I need help with my ${brand.name}. It is a `} />
      {brand.models.length > 0 && <Section title="Choose your model"><LinkList items={brand.models} /></Section>}
      <Section title={`What will your ${brand.name} cost to repair?`} tone="tint"><Estimator make={brand.name} type={type} /></Section>
      <Section title={`Common ${brand.name} problems`}><Faults items={custom.faults || faultsFor(brand)} /></Section>
      <Section title={`${brand.name} services`} tone="tint">
        <LinkList items={brand.services.length ? brand.services : categories} />
      </Section>
      <Section title="Service schedule" intro="A guide for hot, dusty conditions. Your handbook comes first."><Schedule rows={brand.electric ? electricSchedule : serviceSchedule} /></Section>
      <Section title="Guide prices" tone="tint"><PriceTable type={type} /></Section>
      <Section title="Common questions"><Faq items={custom.faqs || carFaqs(brand.name)} /></Section>
      {others.length > 0 && <Section title={`Other ${brand.group === 'Other makes' ? 'makes' : `${brand.group} makes`}`} tone="tint"><LinkList items={others} /><p><Link to="/brands">See all brands</Link></p></Section>}
      <Areas />
      <Enquiry car={brand.name} />
    </>
  );
}
