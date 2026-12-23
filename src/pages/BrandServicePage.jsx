// Shared by all 549 brand + service pages.
import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { serviceBySlug } from '../data/services.js';
import { groupForCategory } from '../data/estimator.js';
import { dealerComparison, overrides, serviceFaqs, symptoms } from '../data/content.js';
import { lower } from '../lib/text.js';
import Estimator from '../components/Estimator.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { ComparisonTable, Faq, Faults, LinkList, PageHead, Picture, PriceTable, Section, ServiceCard, Seo, Steps } from '../components/ui.jsx';

export default function BrandServicePage({ brand, item }) {
  const custom = overrides[item.path] || {};
  const title = `${brand.name} ${lower(item.name)}`;
  const general = serviceBySlug[item.service];
  const group = groupForCategory[general.category.slug];
  const type = brand.premium ? 'luxury' : 'sedan';
  const intro = custom.intro || `${title} in ${site.city}. We check the car first and price the parts for your exact model and year.`;
  const matched = symptoms.filter((s) => s.links.includes(general.category.slug) || s.links.includes(general.slug));
  const otherServices = brand.services.filter((s) => s !== item).map((s) => ({ ...s, summary: serviceBySlug[s.service].summary, from: serviceBySlug[s.service].from }));
  return (
    <>
      <Seo title={`${title} in ${site.city}`} description={intro} />
      <PageHead title={title} intro={intro} crumbs={[['Brands', '/brands'], [brand.name, brand.path]]} waText={`Hello, I need ${title}. The model and year are `}
        media={<Picture ratio="4 / 3" caption={`${title} at our workshop`} />} />
      <Section title="Estimate the cost"><Estimator make={brand.name} type={type} group={group} /></Section>
      {matched.length > 0 && <Section title="Possible causes" tone="tint"><Faults items={matched.map((s) => [s.name, s.cause, s.links[0]])} /></Section>}
      <Section title="How it works"><Steps /><p>Read more about <Link to={general.path}>{lower(general.name)}</Link> for all cars.</p></Section>
      <Section title="Guide prices" tone="tint"><PriceTable type={type} group={group} /></Section>
      {brand.models.length > 0 && <Section title={`${brand.name} models`}><LinkList items={brand.models.slice(0, 24)} /></Section>}
      <Section title={`${brand.name} independent repair or the dealer?`} tone="tint"><ComparisonTable rows={dealerComparison} theirs={`${brand.name} dealer`} /></Section>
      <Section title={`Other ${brand.name} services`}>
        <div className="service-cards">{otherServices.map((s) => <ServiceCard key={s.slug} item={s} />)}</div>
      </Section>
      <Section title="Common questions" tone="tint"><Faq items={custom.faqs || serviceFaqs(title)} /></Section>
      <Areas />
      <Enquiry car={brand.name} service={general.category.name} />
    </>
  );
}
