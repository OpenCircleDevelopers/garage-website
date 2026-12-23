import { Link } from 'react-router-dom';
import { hoursText, mapLink, site, telLink, waLink } from '../data/site.js';
import { categories } from '../data/services.js';
import { textPages } from '../data/textPages.js';
import { setCookieChoice } from '../lib/cookies.js';

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.address}<br />Monday to Saturday, {hoursText(1)}</p>
          <p><a href={telLink}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a> or <a href={mapLink} target="_blank" rel="noreferrer">get directions</a></p>
          {social.length > 0 && <p className="inline-links">{social.map(([n, url]) => <a key={n} href={url}>{n}</a>)}</p>}
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul className="two-col">{categories.slice(0, 16).map((c) => <li key={c.slug}><Link to={c.path}>{c.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {textPages.map((p) => <li key={p.slug}><Link to={`/${p.slug}`}>{p.title}</Link></li>)}
            <li><Link to="/car-garage-al-quoz">Garage in {site.area}</Link></li>
            <li><button type="button" className="link" onClick={() => setCookieChoice('')}>Change cookie choice</button></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
