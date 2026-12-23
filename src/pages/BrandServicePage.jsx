// Shared by all 549 brand + service pages.
import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { serviceBySlug } from '../data/services.js';
import { groupForCategory } from '../data/estimator.js';
import { overrides, serviceFaqs } from '../data/content.js';
import { lower } from '../lib/text.js';
import Estimator from '../components/Estimator.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, LinkList, PageHead, PriceTable, Section, Seo, Steps } from '../components/ui.jsx';

export default function BrandServicePage({ brand, item }) {
  const custom = overrides[item.path] || {};
  const title = `${brand.name} ${lower(item.name)}`;
  const general = serviceBySlug[item.service];
  const group = groupForCategory[general.category.slug];
  const type = brand.premium ? 'luxury' : 'sedan';
  const intro = custom.intro || `${title} in ${site.city}. We check the car first and price the parts for your exact model and year.`;
  return (
    <>
      <Seo title={`${title} in ${site.city}`} description={intro} />
      <PageHead title={title} intro={intro} crumbs={[['Brands', '/brands'], [brand.name, brand.path]]} waText={`Hello, I need ${title}. The model and year are `} />
      <Section title="Estimate the cost"><Estimator make={brand.name} type={type} group={group} /></Section>
      <Section title="How it works" tone="tint"><Steps /><p>Read more about <Link to={general.path}>{lower(general.name)}</Link> for all cars.</p></Section>
      <Section title="Guide prices"><PriceTable type={type} group={group} /></Section>
      {brand.models.length > 0 && <Section title={`${brand.name} models`} tone="tint"><LinkList items={brand.models.slice(0, 24)} /></Section>}
      <Section title={`Other ${brand.name} services`}><LinkList items={brand.services.filter((s) => s !== item)} /></Section>
      <Section title="Common questions" tone="tint"><Faq items={custom.faqs || serviceFaqs(title)} /></Section>
      <Areas />
      <Enquiry car={brand.name} service={general.category.name} />
    </>
  );
}
