import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, serviceBySlug, services } from '../data/services.js';
import { generalFaqs } from '../data/content.js';
import { aed } from '../lib/text.js';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, PageHead, Picture, PriceTable, Section, Seo } from '../components/ui.jsx';

export default function Services() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = categories
    .map((c) => ({ ...c, items: c.subs.map((s) => serviceBySlug[s]).filter((s) => !q || c.name.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)) }))
    .filter((c) => !q || c.items.length || c.name.toLowerCase().includes(q));
  return (
    <>
      <Seo title="Car repair services" description={`${services.length} car services in ${categories.length} groups, from oil changes to engine repair.`} />
      <PageHead title="Services" intro={`${categories.length} groups and ${services.length - categories.length} individual jobs. Search for a part or a problem.`}
        media={<Picture ratio="4 / 3" caption="Services counter and workshop entrance" />} />
      <Section tone="tint">
        <label className="search">Search services<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Brake pads" /></label>
        <p role="status" className="status">{q && (shown.length ? `Matches in ${shown.length} of ${categories.length} groups` : `No service matches "${query}". Try a shorter word, or describe the problem in the form below.`)}</p>
        <div className="directory">{shown.map((c) => (
          <div key={c.slug} id={c.slug}>
            <h2><Link to={c.path}>{c.name}</Link></h2>
            <p>{c.summary}. {c.from ? `From ${aed(c.from)}.` : 'Price on request.'}</p>
            <ul>{c.items.map((s) => <li key={s.slug}><Link to={s.path}>{s.name}</Link></li>)}</ul>
          </div>
        ))}</div>
      </Section>
      <Section title="Guide prices" tone="tint"><PriceTable /></Section>
      <Section title="Common questions"><Faq items={generalFaqs} /></Section>
      <Areas />
      <Enquiry />
    </>
  );
}
