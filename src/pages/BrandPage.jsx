// Shared by all 114 brand pages. src/data/layouts.js decides which sections show and in what order.
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { groups } from '../data/brands.js';
import { brandImage, image } from '../data/images.js';
import { layoutFor } from '../data/layouts.js';
import { categories, toTiles } from '../data/services.js';
import { carFaqs, electricSchedule, faultsFor, overrides, serviceSchedule, usedCarChecklist } from '../data/content.js';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Checklist, Faq, Faults, LinkList, PageHead, PricingTabs, Schedule, Section, ServiceTiles, Seo } from '../components/ui.jsx';

export default function BrandPage({ brand }) {
  const custom = overrides[brand.path] || {};
  const type = brand.premium ? 'luxury' : 'sedan';
  const intro = custom.intro || `Servicing, diagnostics and repair for ${brand.name} cars in ${site.city}, with a written price before any work.`;
  const others = groups.find((g) => g.name === brand.group).brands.filter((b) => b !== brand).slice(0, 12);

  // Each entry draws one section. The tone alternates down the page.
  const sections = {
    estimator: (tone) => <Section title={`What will your ${brand.name} cost to repair?`} tone={tone}><Estimator make={brand.name} type={type} /></Section>,
    models: brand.models.length > 0 && ((tone) => <Section title="Choose your model" tone={tone}><LinkList items={brand.models} /></Section>),
    symptoms: (tone) => <Section title="What is your car doing?" tone={tone}><SymptomFinder /></Section>,
    problems: () => <Section title={`Common ${brand.name} problems`} tone="dark"><Faults items={custom.faults || faultsFor(brand)} /></Section>,
    schedule: (tone) => <Section title="Service schedule" tone={tone} intro="A guide for hot, dusty conditions. Your handbook comes first."><Schedule rows={brand.electric ? electricSchedule : serviceSchedule} /></Section>,
    prices: (tone) => <Section title="Guide prices" tone={tone}><PricingTabs type={type} /></Section>,
    services: (tone) => <Section title={`${brand.name} services`} tone={tone}><ServiceTiles items={toTiles(brand.services.length ? brand.services : categories)} /></Section>,
    used: (tone) => <Section title={`Buying a used ${brand.name}?`} tone={tone} intro="Have these checked before you pay a deposit."><Checklist items={usedCarChecklist} image={image('promise')} /></Section>,
    faqs: (tone) => <Section title="Common questions" tone={tone}><Faq items={custom.faqs || carFaqs(brand.name)} /></Section>,
    others: others.length > 0 && ((tone) => (
      <Section title={`Other ${brand.group === 'Other makes' ? 'makes' : `${brand.group} makes`}`} tone={tone}><LinkList items={others} /><p><Link to="/brands">See all brands</Link></p></Section>
    )),
  };
  const shown = layoutFor(brand).filter((name) => sections[name]);

  return (
    <>
      <Seo title={`${brand.name} repair in ${site.city}`} description={intro} />
      <PageHead title={`${brand.name} repair`} intro={intro} crumbs={[['Brands', '/brands']]} waText={`Hello, I need help with my ${brand.name}. It is a `}
        eyebrow={brand.group === 'Other makes' ? 'Car repair' : `${brand.group} cars`} image={brandImage(brand)} />
      {shown.map((name, i) => <Fragment key={name}>{sections[name](i % 2 ? 'tint' : undefined)}</Fragment>)}
      <Areas tone={shown.length % 2 ? 'tint' : undefined} />
      <Enquiry car={brand.name} />
    </>
  );
}
