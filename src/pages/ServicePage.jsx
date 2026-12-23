// Shared by all 226 service pages.
import { serviceBySlug } from '../data/services.js';
import { groupForCategory } from '../data/estimator.js';
import { overrides, partOptions, serviceFaqs, symptoms } from '../data/content.js';
import { aed, lower } from '../lib/text.js';
import { site } from '../data/site.js';
import { brands } from '../data/brands.js';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, Faults, LinkList, PageHead, Picture, PriceTable, PromiseBlock, Section, ServiceCard, Seo, Steps } from '../components/ui.jsx';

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
        media={<Picture ratio="4 / 3" caption={`${service.name} at our workshop`} />}>
        {service.isCategory && <p className="from">{service.from ? `From ${aed(service.from)}` : 'Price on request'}</p>}
      </PageHead>
      <Section title="Estimate the cost"><Estimator group={group} /></Section>
      <Section title={service.isCategory ? `${service.name}: individual jobs` : `Other jobs in ${lower(category.name)}`} tone="tint">
        <div className="service-cards">{related.map((s) => <ServiceCard key={s.slug} item={s} />)}</div>
      </Section>
      {service.isCategory && <Section title="What is your car doing?"><SymptomFinder /></Section>}
      {matched.length > 0 && (
        <Section title="Could this be the cause?">
          <Faults items={matched.map((s) => [s.name, s.cause, s.links[0]])} />
        </Section>
      )}
      <Section title="At our workshop" tone="tint">
        <div className="media-grid">
          <Picture ratio="4 / 3" caption="Inspection before any price" />
          <Picture ratio="4 / 3" caption="Written price, parts and labour listed" />
        </div>
      </Section>
      <Section title="How it works"><Steps /></Section>
      <Section title="Guide prices" tone="tint"><PriceTable group={group} /></Section>
      <Section title="Genuine or aftermarket parts?"><PromiseBlock items={partOptions} /></Section>
      <Section title="Popular brands" tone="tint"><LinkList items={brands.filter((b) => b.services.length).slice(0, 24)} /></Section>
      <Section title="Common questions"><Faq items={custom.faqs || serviceFaqs(service.name)} /></Section>
      <Areas />
      <Enquiry service={category.name} />
    </>
  );
}
