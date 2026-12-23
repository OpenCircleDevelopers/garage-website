import { PageHead, Section, ServiceCard, Seo } from '../components/ui.jsx';
import { categories } from '../data/services.js';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page does not exist." />
      <meta name="robots" content="noindex" />
      <PageHead title="Page not found" intro="The address may be mistyped or the page may have moved. Choose a service, or search all brands from the menu." waText={null} />
      <Section title="Services"><div className="service-cards">{categories.map((c) => <ServiceCard key={c.slug} item={c} />)}</div></Section>
    </>
  );
}
