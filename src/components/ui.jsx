// Small pieces used by most screens.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site.js';
import { serviceBySlug } from '../data/services.js';
import { carTypes, jobGroups, priceFor } from '../data/estimator.js';
import { steps } from '../data/content.js';
import { categoryImage, postImage } from '../data/images.js';
import { aed } from '../lib/text.js';

export const Seo = ({ title, description }) => (
  <>
    <title>{`${title} | ${site.name}`}</title>
    <meta name="description" content={description} />
  </>
);

export const Section = ({ eyebrow, title, intro, tone, id, children }) => (
  <section className={tone ? `section ${tone}` : 'section'} id={id}>
    <div className="wrap">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="h2">{title}</h2>}
      {intro && <p className="intro">{intro}</p>}
      {children}
    </div>
  </section>
);

const headChecks = ['Written price first', 'Work starts after you say yes', 'All makes and models'];

// crumbs: [['Services', '/services'], ...] without the current page. image: a path from src/data/images.js.
export const PageHead = ({ title, intro, crumbs = [], waText, image, eyebrow, price, children }) => (
  <div className="page-head">
    {image && <img className="backdrop" src={image} alt="" width="1600" height="900" fetchPriority="high" />}
    <div className="wrap">
      <nav aria-label="Breadcrumb"><ol className="crumbs">
        <li><Link to="/">Home</Link></li>
        {crumbs.map(([name, to]) => <li key={to}><Link to={to}>{name}</Link></li>)}
        <li aria-current="page">{title}</li>
      </ol></nav>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
      {price && <p className="from">{price}</p>}
      {children}
      {waText !== null && <><Actions waText={waText} /><ul className="chips">{headChecks.map((c) => <li key={c}>{c}</li>)}</ul></>}
    </div>
  </div>
);

export const Actions = ({ waText }) => (
  <div className="row">
    <a className="btn" href={waLink(waText)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
    <a className="btn btn-line" href={telLink}>Call {site.phone}</a>
  </div>
);

export const LinkList = ({ items }) => (
  <ul className="link-list">{items.map((i) => <li key={i.path}><Link to={i.path}>{i.name}</Link></li>)}</ul>
);

export const Faq = ({ items }) => (
  <div className="faq-grid">
    <div className="faq">{items.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
    <aside className="help-card">
      <h3>Question not here?</h3>
      <p>Send the make, model and year with a photo or short video. We reply with the next step.</p>
      <Actions />
    </aside>
  </div>
);

export const Steps = () => (
  <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
);

export const Faults = ({ items }) => (
  <dl className="faults">
    {items.map(([name, text, slug]) => (
      <div key={name}><dt>{name}</dt><dd>{text} <Link to={serviceBySlug[slug].path}>{serviceBySlug[slug].name}</Link></dd></div>
    ))}
  </dl>
);

// rows: [label, our answer, the other column's answer]
export const ComparisonTable = ({ rows, theirs = 'Main dealer' }) => (
  <div className="table-wrap"><table>
    <thead><tr><th scope="col" /><th scope="col">{site.name}</th><th scope="col">{theirs}</th></tr></thead>
    <tbody>{rows.map(([label, us, them]) => <tr key={label}><th scope="row">{label}</th><td>{us}</td><td>{them}</td></tr>)}</tbody>
  </table></div>
);

export const Schedule = ({ rows }) => (
  <ol className="schedule">{rows.map(([km, work]) => <li key={km}><b>{km}</b><p>{work}</p></li>)}</ol>
);

export const Picture = ({ src, className = '' }) => <img className={`pic ${className}`} src={src} alt="" width="1600" height="900" loading="lazy" />;

export const Checklist = ({ items, image: src }) => (
  <div className="split"><Picture src={src} /><ul className="checks">{items.map((c) => <li key={c}>{c}</li>)}</ul></div>
);

export const PostCard = ({ post }) => (
  <Link className="post-card" to={post.path}>
    <Picture src={postImage(post)} />
    <span className="card-body">
      <span className="post-card-tag">{post.category}</span>
      <h3>{post.title}</h3>
      <span className="post-card-time">{post.minutes} minute read</span>
    </span>
  </Link>
);

// A picture card for a service category.
export const ServiceCard = ({ item }) => (
  <Link className="service-card" to={item.path}>
    <Picture src={categoryImage(item.slug)} />
    <span className="card-body">
      <h3>{item.name}</h3>
      <p>{item.summary}</p>
      <span className="service-card-price">{item.from ? `From ${aed(item.from)}` : 'On request'}</span>
    </span>
  </Link>
);

// A compact list for longer sets. category: the slug that chooses the small picture. plain: no pictures.
export const ServiceTiles = ({ items, plain }) => (
  <ul className={plain ? 'tiles tiles-plain' : 'tiles'}>{items.map((s) => (
    <li key={s.path}><Link to={s.path}>{!plain && <Picture src={categoryImage(s.category)} />}<span><b>{s.name}</b><small>{s.from ? `From ${aed(s.from)}` : 'On request'}</small></span></Link></li>
  ))}</ul>
);

export const PromiseBlock = ({ items }) => (
  <ul className="promise">{items.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
);

// Tabs over the job groups, each showing its own slice of the shared price table.
export function PricingTabs({ type }) {
  const [group, setGroup] = useState(jobGroups[0].id);
  return (
    <div>
      <div className="tabs" role="group" aria-label="Pricing by job type">
        {jobGroups.map((g) => <button type="button" key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.name}</button>)}
      </div>
      <PriceTable group={group} type={type} />
    </div>
  );
}

// One car type shows one price column; no type shows all four.
export function PriceTable({ type, group }) {
  const types = type ? carTypes.filter((t) => t.id === type) : carTypes;
  const jobs = jobGroups.filter((g) => !group || g.id === group).flatMap((g) => g.jobs);
  return (
    <div className="table-wrap" tabIndex="0" role="region" aria-label="Guide prices"><table>
      <thead><tr><th scope="col">Job</th>{types.map((t) => <th key={t.id} scope="col">{type ? 'Guide price' : t.name} (AED)</th>)}</tr></thead>
      <tbody>{jobs.map((j) => (
        <tr key={j.id}><th scope="row">{j.name}</th>{types.map((t) => {
          const [low, high] = priceFor(j, t.id);
          return <td key={t.id}>{low.toLocaleString('en-US')} to {high.toLocaleString('en-US')}</td>;
        })}</tr>
      ))}</tbody>
    </table></div>
  );
}
