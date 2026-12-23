import { hoursText, site } from '../data/site.js';
import { categories } from '../data/services.js';
import { generalFaqs } from '../data/content.js';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, PageHead, Picture, Section, ServiceCard, Seo, Steps } from '../components/ui.jsx';

export default function LocalGarage() {
  return (
    <>
      <Seo title={`Car garage in ${site.area}`} description={`Visit our car garage in ${site.area}, ${site.city}.`} />
      <PageHead title={`Car garage in ${site.area}`} intro={`Drive in Monday to Saturday, ${hoursText(1)}, or message us before you set off.`}
        media={<Picture ratio="4 / 3" caption={`Entrance to the workshop in ${site.area}`} />} />
      <Areas />
      <Section title="What we repair here" tone="tint">
        <div className="service-cards">{categories.slice(0, 10).map((c) => <ServiceCard key={c.slug} item={c} />)}</div>
      </Section>
      <Section title="What happens when you arrive"><Steps /></Section>
      <Section title="Common questions" tone="tint"><Faq items={generalFaqs} /></Section>
      <Enquiry />
    </>
  );
}
