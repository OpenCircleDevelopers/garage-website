import { Link } from 'react-router-dom';
import { hoursText, site } from '../data/site.js';
import { categories } from '../data/services.js';
import { generalFaqs } from '../data/content.js';
import { aed } from '../lib/text.js';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, PageHead, Section, Seo, Steps } from '../components/ui.jsx';

export default function LocalGarage() {
  return (
    <>
      <Seo title={`Car garage in ${site.area}`} description={`Visit our car garage in ${site.area}, ${site.city}.`} />
      <PageHead title={`Car garage in ${site.area}`} intro={`Drive in Monday to Saturday, ${hoursText(1)}, or message us before you set off.`} />
      <Areas />
      <Section title="What we repair here" tone="tint">
        <ul className="index">{categories.slice(0, 10).map((c) => <li key={c.slug}><Link to={c.path}>{c.name}</Link><span>{c.summary}</span><b>From {aed(c.from)}</b></li>)}</ul>
      </Section>
      <Section title="What happens when you arrive"><Steps /></Section>
      <Section title="Common questions" tone="tint"><Faq items={generalFaqs} /></Section>
      <Enquiry />
    </>
  );
}
