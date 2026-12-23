import { useState } from 'react';
import { Link } from 'react-router-dom';
import { brands, groups } from '../data/brands.js';
import { generalFaqs } from '../data/content.js';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, PageHead, Picture, Section, Seo, Steps } from '../components/ui.jsx';

export default function Brands() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const q = query.trim().toLowerCase();
  const shown = groups
    .filter((g) => group === 'all' || g.id === group)
    .map((g) => ({ ...g, brands: g.brands.filter((b) => b.name.toLowerCase().includes(q)).sort((a, b) => a.name.localeCompare(b.name)) }))
    .filter((g) => g.brands.length);
  return (
    <>
      <Seo title="Car brands we repair" description={`Repair and servicing for ${brands.length} car brands.`} />
      <PageHead title="Brands" intro={`We work on ${brands.length} makes. Find yours to see models, services and guide prices.`}
        media={<Picture ratio="4 / 3" caption="Several brands of car on lifts in the workshop" />} />
      <Section>
        <label className="search">Search brands<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Toyota" /></label>
        <div className="tabs" role="group" aria-label="Filter by region">
          {[{ id: 'all', name: 'All' }, ...groups].map((g) => <button type="button" key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.name}</button>)}
        </div>
        <p role="status" className="status">{shown.length === 0 && `No brand matches "${query}". Check the spelling, or ask us in the form below.`}</p>
        {shown.map((g) => (
          <div key={g.id} id={g.id} className="brand-block"><h2>{g.name}</h2>
            <ul className="link-list">{g.brands.map((b) => <li key={b.slug}><Link to={b.path}>{b.name}</Link>{b.models.length > 0 && <small>{b.models.length} models</small>}</li>)}</ul>
          </div>
        ))}
      </Section>
      <Section title="How a repair works" tone="tint"><Steps /></Section>
      <Section title="Common questions"><Faq items={generalFaqs} /></Section>
      <Enquiry />
    </>
  );
}
