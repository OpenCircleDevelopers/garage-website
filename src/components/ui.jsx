// Small pieces used by most screens.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site.js';
import { serviceBySlug } from '../data/services.js';
import { carTypes, jobGroups, priceFor } from '../data/estimator.js';
import { steps } from '../data/content.js';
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

// crumbs: [['Services', '/services'], ...] without the current page. media: an optional Picture for a two-column head.
export const PageHead = ({ title, intro, crumbs = [], waText, media, children }) => (
  <div className="page-head">
    <div className={media ? 'wrap page-head-grid' : 'wrap'}>
      <div>
        <nav aria-label="Breadcrumb"><ol className="crumbs">
          <li><Link to="/">Home</Link></li>
          {crumbs.map(([name, to]) => <li key={to}><Link to={to}>{name}</Link></li>)}
          <li aria-current="page">{title}</li>
        </ol></nav>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        {waText !== null && <Actions waText={waText} />}
        {children}
      </div>
      {media}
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
  <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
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
  <div className="table-wrap"><table>
    <thead><tr><th scope="col">At</th><th scope="col">What is due</th></tr></thead>
    <tbody>{rows.map(([km, work]) => <tr key={km}><th scope="row">{km}</th><td>{work}</td></tr>)}</tbody>
  </table></div>
);

// Fixed-size placeholder for a real photo or video still to come. ratio is a CSS aspect-ratio value.
export const Picture = ({ ratio = '4 / 3', caption, className }) => (
  <div className={className ? `pic ${className}` : 'pic'} style={{ aspectRatio: ratio }} role="img" aria-label={caption ? `Photo placeholder: ${caption}` : 'Photo placeholder'}>
    <span>{caption || 'Photo placeholder'}</span>
  </div>
);

export const PostCard = ({ post }) => (
  <Link className="post-card" to={post.path}>
    <span className="post-card-tag">{post.category}</span>
    <h3>{post.title}</h3>
    <span className="post-card-time">{post.minutes} minute read</span>
    <span className="post-card-cta">Read the guide &rarr;</span>
  </Link>
);

// n: optional 1-based position, shown as a large "01" style badge.
export const ServiceCard = ({ item, n }) => (
  <Link className="service-card" to={item.path}>
    {n != null && <span className="service-card-n">{String(n).padStart(2, '0')}</span>}
    <h3>{item.name}</h3>
    <p>{item.summary}</p>
    <span className="service-card-price">{item.from ? `From ${aed(item.from)}` : 'On request'}</span>
  </Link>
);

export const PromiseBlock = ({ items }) => (
  <ol className="promise">{items.map(([t, d], i) => (
    <li key={t}><b>{String(i + 1).padStart(2, '0')}</b><div><h3>{t}</h3><p>{d}</p></div></li>
  ))}</ol>
);

// Tabs over the job groups, each showing its own slice of the shared price table.
export function PricingTabs() {
  const [group, setGroup] = useState(jobGroups[0].id);
  return (
    <div>
      <div className="tabs" role="group" aria-label="Pricing by job type">
        {jobGroups.map((g) => <button type="button" key={g.id} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.name}</button>)}
      </div>
      <PriceTable group={group} />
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
