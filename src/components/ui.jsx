// Small pieces used by most screens.
import { Link } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site.js';
import { serviceBySlug } from '../data/services.js';
import { carTypes, jobGroups, priceFor } from '../data/estimator.js';
import { steps } from '../data/content.js';

export const Seo = ({ title, description }) => (
  <>
    <title>{`${title} | ${site.name}`}</title>
    <meta name="description" content={description} />
  </>
);

export const Section = ({ title, intro, tone, id, children }) => (
  <section className={tone ? `section ${tone}` : 'section'} id={id}>
    <div className="wrap">
      {title && <h2 className="h2">{title}</h2>}
      {intro && <p className="intro">{intro}</p>}
      {children}
    </div>
  </section>
);

// crumbs: [['Services', '/services'], ...] without the current page
export const PageHead = ({ title, intro, crumbs = [], waText, children }) => (
  <div className="page-head">
    <div className="wrap">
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

export const Schedule = ({ rows }) => (
  <div className="table-wrap"><table>
    <thead><tr><th scope="col">At</th><th scope="col">What is due</th></tr></thead>
    <tbody>{rows.map(([km, work]) => <tr key={km}><th scope="row">{km}</th><td>{work}</td></tr>)}</tbody>
  </table></div>
);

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
