// Shared by all 226 service pages.
import { serviceBySlug } from '../data/services.js';
import { groupForCategory } from '../data/estimator.js';
import { overrides, serviceFaqs } from '../data/content.js';
import { aed, lower } from '../lib/text.js';
import { site } from '../data/site.js';
import { brands } from '../data/brands.js';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, LinkList, PageHead, PriceTable, Section, Seo, Steps } from '../components/ui.jsx';

export default function ServicePage({ service }) {
  const { category } = service;
  const custom = overrides[service.path] || {};
  const group = groupForCategory[category.slug];
  const intro = custom.intro || (service.isCategory
    ? `${service.summary}. We find the cause first, then give you a written price.`
    : `We check whether ${lower(service.name)} is what your car needs, then give you a written price.`);
  const related = category.subs.filter((s) => s !== service.slug).map((s) => serviceBySlug[s]);
  return (
    <>
      <Seo title={`${service.name} in ${site.city}`} description={intro} />
      <PageHead title={service.name} intro={intro} waText={`Hello, I need help with ${lower(service.name)}. My car is `}
        crumbs={[['Services', '/services'], ...(service.isCategory ? [] : [[category.name, category.path]])]}>
        {service.isCategory && <p className="from">{service.from ? `From ${aed(service.from)}` : 'Price on request'}</p>}
      </PageHead>
      <Section title="Estimate the cost"><Estimator group={group} /></Section>
      <Section title={service.isCategory ? `${service.name}: individual jobs` : `Other jobs in ${lower(category.name)}`} tone="tint"><LinkList items={related} /></Section>
      {service.isCategory && <Section title="What is your car doing?"><SymptomFinder /></Section>}
      <Section title="How it works"><Steps /></Section>
      <Section title="Guide prices" tone="tint"><PriceTable group={group} /></Section>
      <Section title="Popular brands"><LinkList items={brands.filter((b) => b.services.length).slice(0, 24)} /></Section>
      <Section title="Common questions" tone="tint"><Faq items={custom.faqs || serviceFaqs(service.name)} /></Section>
      <Areas />
      <Enquiry service={category.name} />
    </>
  );
}
