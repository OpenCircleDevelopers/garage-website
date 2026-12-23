import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { categories, serviceBySlug, toTiles } from '../data/services.js';
import { postBySlug } from '../data/posts.js';
import { image } from '../data/images.js';
import { generalFaqs, heatWear, promise } from '../data/content.js';
import CarMap from '../components/CarMap.jsx';
import BrandStrip from '../components/BrandStrip.jsx';
import Estimator from '../components/Estimator.jsx';
import SymptomFinder from '../components/SymptomFinder.jsx';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Actions, Faq, Faults, Picture, PostCard, PricingTabs, PromiseBlock, Section, ServiceCard, ServiceTiles, Seo, Steps } from '../components/ui.jsx';

const featured = ['summer-car-care', 'car-service-schedule', 'car-maintenance-cost', 'car-ac-blowing-hot-air'].map((s) => postBySlug[s]);
const popularJobs = ['oil-change', 'brake-pad-replacement', 'car-ac-gas-refill', 'wheel-alignment', 'car-battery-replacement', 'scratch-repair', 'car-dent-repair', 'bumper-repair'].map((s) => serviceBySlug[s]);
const heroSteps = [['Tell us', 'What the car is doing'], ['We inspect', 'Free, before any price'], ['You approve', 'Then we repair']];
const heroChecks = ['Free check before any price', 'Price confirmed in writing', 'Work starts only after you say yes'];

export default function Home() {
  return (
    <>
      <Seo title={`Car repair in ${site.city}`} description={`Car servicing and repair in ${site.area}, ${site.city}. Written price before any work starts.`} />
      <div className="hero">
        <img className="backdrop" src={image('home')} alt="" width="1600" height="900" fetchPriority="high" />
        <div className="wrap">
          <p className="eyebrow">Independent garage in {site.area}</p>
          <h1>Car repair in {site.city}, with the price agreed first</h1>
          <p className="lead">Tell us what the car is doing. We inspect it free, write the price down, and start after you say yes.</p>
          <Actions />
          <ul className="chips">{heroChecks.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <ol className="hero-rail wrap">{heroSteps.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      </div>
      <Section eyebrow="Try before you call" title="What will it cost?" intro="Pick your car and the jobs to see a guide price in AED."><Estimator /></Section>
      <Section eyebrow="Not sure what's wrong?" title="What is your car doing?" tone="tint"><SymptomFinder /></Section>
      <Section eyebrow="Every make, every model" title="Brands we repair" tone="dark">
        <BrandStrip />
      </Section>
      <Section eyebrow="What we fix" title="Services" tone="tint">
        <div className="service-cards">{categories.slice(0, 8).map((c) => <ServiceCard key={c.slug} item={c} />)}</div>
        <ServiceTiles items={toTiles(categories.slice(8))} />
        <h3 className="popular-jobs-label">Popular jobs and starting prices</h3>
        <div className="popular-jobs">{popularJobs.map((s) => <Link key={s.slug} to={s.path}>{s.name} <b>From {s.from.toLocaleString('en-US')}</b></Link>)}</div>
      </Section>
      <Section eyebrow="Before any price" title="Car inspection, what we check" intro="Tap a point on the car, or pick a system below." tone="dark">
        <CarMap />
      </Section>
      <Section eyebrow="Built for Dubai heat" title="Parts that wear first in Dubai heat" intro="Sun, dust and stop-start traffic put extra strain on five parts.">
        <div className="split"><Picture src={image('heat')} /><Faults items={heatWear} /></div>
      </Section>
      <Section eyebrow="Step by step" title="How a repair works" tone="tint"><Steps /></Section>
      <Section eyebrow="No surprises" title="Guide prices by job type" intro="Pick a job type to see typical ranges across car types."><PricingTabs /></Section>
      <Section eyebrow="What you can expect" title="Our promise" tone="dark"><div className="split split-rev"><Picture src={image('promise')} /><PromiseBlock items={promise} /></div></Section>
      <Section eyebrow="Car care guides" title="Guides" tone="tint">
        <div className="post-cards">{featured.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        <p><Link to="/blog">See all guides</Link></p>
      </Section>
      <Areas eyebrow="Coverage across Dubai" tone="dark" />
      <Section eyebrow="Questions answered" title="Common questions" tone="tint"><Faq items={generalFaqs} /></Section>
      <Enquiry />
    </>
  );
}
