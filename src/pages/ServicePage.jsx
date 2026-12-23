// Shared by all 226 service pages.
import { serviceBySlug, toTiles } from '../data/services.js';
import { categoryImage } from '../data/images.js';
import { groupForCategory } from '../data/estimator.js';
import { overrides, partOptions, serviceFaqs, symptoms } from '../data/content.js';
import { aed, lower } from '../lib/text.js';
import { site } from '../data/site.js';
import { brands } from '../data/brands.js';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, Faults, LinkList, PageHead, Picture, PriceTable, PromiseBlock, Section, ServiceTiles, Seo, Steps } from '../components/ui.jsx';

export default function ServicePage({ service }) {
  const { category } = service;
  const custom = overrides[service.path] || {};
  const group = groupForCategory[category.slug];
  const intro = custom.intro || (service.isCategory
    ? `${service.summary}. We find the cause first, then give you a written price.`
    : `We check whether ${lower(service.name)} is what your car needs, then give you a written price.`);
  const related = category.subs.filter((s) => s !== service.slug).map((s) => serviceBySlug[s]);
  const matched = service.isCategory ? [] : symptoms.filter((s) => s.links.includes(category.slug) || s.links.includes(service.slug));
  return (
    <>
      <Seo title={`${service.name} in ${site.city}`} description={intro} />
      <PageHead title={service.name} intro={intro} waText={`Hello, I need help with ${lower(service.name)}. My car is `}
        crumbs={[['Services', '/services'], ...(service.isCategory ? [] : [[category.name, category.path]])]}
        eyebrow={service.isCategory ? `${category.subs.length} jobs in this group` : category.name} image={categoryImage(category.slug)}
        price={service.isCategory ? (service.from ? `From ${aed(service.from)}` : 'Price on request') : undefined} />
      <Section title="Estimate the cost"><Estimator group={group} /></Section>
      <Section title={service.isCategory ? `${service.name}: individual jobs` : `Other jobs in ${lower(category.name)}`} tone="tint">
        <ServiceTiles items={toTiles(related)} plain />
      </Section>
      {service.isCategory && <Section title="What is your car doing?"><SymptomFinder /></Section>}
      {matched.length > 0 && (
        <Section title="Could this be the cause?">
          <Faults items={matched.map((s) => [s.name, s.cause, s.links[0]])} />
        </Section>
      )}
      <Section title="How it works" tone="dark"><Steps /></Section>
      <Section title="Guide prices" tone="tint"><PriceTable group={group} /></Section>
      <Section title="Genuine or aftermarket parts?"><div className="split split-rev"><Picture src={categoryImage(category.slug)} /><PromiseBlock items={partOptions} /></div></Section>
      <Section title="Popular brands" tone="tint"><LinkList items={brands.filter((b) => b.services.length).slice(0, 24)} /></Section>
      <Section title="Common questions"><Faq items={custom.faqs || serviceFaqs(service.name)} /></Section>
      <Areas tone="tint" />
      <Enquiry service={category.name} />
    </>
  );
}
