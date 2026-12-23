// Shared by all 496 model pages.
import { site } from '../data/site.js';
import { categories, serviceBySlug } from '../data/services.js';
import { carFaqs, electricSchedule, faultsFor, overrides, serviceSchedule, usedCarChecklist } from '../data/content.js';
import Estimator from '../components/Estimator.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, Faults, LinkList, PageHead, Picture, PriceTable, Schedule, Section, ServiceCard, Seo } from '../components/ui.jsx';

export default function ModelPage({ brand, model }) {
  const custom = overrides[model.path] || {};
  const type = custom.type || (brand.premium ? 'luxury' : 'sedan');
  const intro = custom.intro || `Servicing and repair for the ${model.full} in ${site.city}. Tell us the year and engine, and we price the right parts.`;
  const serviceItems = brand.services.length
    ? brand.services.map((s) => ({ ...s, summary: serviceBySlug[s.service].summary, from: serviceBySlug[s.service].from }))
    : categories;
  return (
    <>
      <Seo title={`${model.full} repair in ${site.city}`} description={intro} />
      <PageHead title={`${model.full} repair`} intro={intro} crumbs={[['Brands', '/brands'], [brand.name, brand.path]]} waText={`Hello, I need help with my ${model.full}. The year is `}
        media={<Picture ratio="4 / 3" caption={`${model.full} at our workshop`} />} />
      <Section title="Estimate the cost"><Estimator make={brand.name} model={model.name} type={type} /></Section>
      <Section title={`Known ${model.name} faults`} tone="tint"><Faults items={custom.faults || faultsFor(brand)} /></Section>
      <Section title="Guide prices"><PriceTable type={custom.type || (brand.premium ? 'luxury' : undefined)} /></Section>
      <Section title="Service schedule" tone="tint" intro="A guide for hot, dusty conditions. Your handbook comes first."><Schedule rows={brand.electric ? electricSchedule : serviceSchedule} /></Section>
      <Section title={`Buying a used ${model.name}?`} intro="Have these checked before you pay a deposit."><ul className="checks">{usedCarChecklist.map((c) => <li key={c}>{c}</li>)}</ul></Section>
      <Section title={`Other ${brand.name} models`} tone="tint"><LinkList items={brand.models.filter((m) => m !== model).slice(0, 24)} /></Section>
      <Section title={`${brand.name} services`}>
        <div className="service-cards">{serviceItems.map((s) => <ServiceCard key={s.slug} item={s} />)}</div>
      </Section>
      <Section title="Common questions" tone="tint"><Faq items={custom.faqs || carFaqs(model.full)} /></Section>
      <Areas />
      <Enquiry car={model.full} />
    </>
  );
}
