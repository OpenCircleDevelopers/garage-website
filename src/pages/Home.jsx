import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { categories } from '../data/services.js';
import { groups } from '../data/brands.js';
import { postBySlug } from '../data/posts.js';
import { generalFaqs } from '../data/content.js';
import { aed } from '../lib/text.js';
import CarMap from '../components/CarMap.jsx';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Actions, Faq, Section, Seo, Steps } from '../components/ui.jsx';

const featured = ['summer-car-care', 'car-service-schedule', 'car-maintenance-cost', 'car-ac-blowing-hot-air'].map((s) => postBySlug[s]);

export default function Home() {
  return (
    <>
      <Seo title={`Car repair in ${site.city}`} description={`Car servicing and repair in ${site.area}, ${site.city}. Written price before any work starts.`} />
      <div className="hero"><div className="wrap">
        <h1>Car repair in {site.city}, with the price agreed first</h1>
        <p className="lead">Touch a point on the car to see what we check there.</p>
        <CarMap />
        <Actions />
      </div></div>
      <Section title="What will it cost?" intro="Pick your car and the jobs to see a guide price in AED."><Estimator /></Section>
      <Section title="What is your car doing?" tone="tint"><SymptomFinder /></Section>
      <Section title="Services">
        <ul className="index">{categories.map((c) => (
          <li key={c.slug}><Link to={c.path}>{c.name}</Link><span>{c.summary}</span><b>{c.from ? `From ${aed(c.from)}` : 'On request'}</b></li>
        ))}</ul>
      </Section>
      <Section title="Brands we repair" tone="tint">
        <div className="brand-groups">{groups.map((g) => (
          <div key={g.id}><h3>{g.name}</h3><p>{g.brands.slice(0, 10).map((b) => <Link key={b.slug} to={b.path}>{b.name}</Link>)}{g.brands.length > 10 && <Link className="more" to={`/brands#${g.id}`}>All {g.brands.length}</Link>}</p></div>
        ))}</div>
      </Section>
      <Section title="How a repair works"><Steps /></Section>
      <Section title="Guides" tone="tint">
        <ul className="posts">{featured.map((p) => <li key={p.slug}><Link to={p.path}>{p.title}</Link><span>{p.category}</span></li>)}</ul>
        <p><Link to="/blog">See all guides</Link></p>
      </Section>
      <Areas />
      <Section title="Common questions"><Faq items={generalFaqs} /></Section>
      <Enquiry />
    </>
  );
}
