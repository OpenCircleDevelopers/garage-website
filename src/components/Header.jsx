import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site, telLink, waLink } from '../data/site.js';
import { serviceBySlug, serviceMenu } from '../data/services.js';
import { brands, groups } from '../data/brands.js';

function ServicesPanel() {
  return (
    <div className="menu-cols wrap">
      {Object.entries(serviceMenu).map(([title, slugs]) => (
        <div key={title}>
          <h2>{title}</h2>
          <ul>{slugs.map((s) => {
            const service = serviceBySlug[s];
            return <li key={s}><Link to={service.path}>{service.name}</Link><small>{service.summary}</small></li>;
          })}</ul>
        </div>
      ))}
      <div className="menu-promo">
        <p className="menu-promo-eyebrow">Not sure what it needs?</p>
        <h2>Tell us what the car is doing</h2>
        <p>Send a photo or a voice note on WhatsApp and we match it to the right service.</p>
        <a className="btn" href={waLink('Hello, I am not sure which service I need. My car is ')} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
      </div>
      <p className="menu-all"><Link to="/services">See all services</Link></p>
    </div>
  );
}

function BrandsPanel() {
  return (
    <div className="menu-cols wrap">
      {groups.filter((g) => g.id !== 'other').map((g) => (
        <div key={g.id}>
          <h2>{g.name}</h2>
          <ul>
            {g.brands.slice(0, 7).map((b) => <li key={b.slug}><Link to={b.path}>{b.name}</Link></li>)}
            <li><Link className="more" to={`/brands#${g.id}`}>All {g.brands.length}</Link></li>
          </ul>
        </div>
      ))}
      <div className="menu-promo">
        <p className="menu-promo-eyebrow">{brands.length} brands, one workshop</p>
        <h2>Can&rsquo;t find your make?</h2>
        <p>Japanese, Korean, German, American, British, European and Chinese cars, hybrid and electric included.</p>
        <a className="btn" href={waLink('Hello, I want to ask about my car. The brand is ')} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(null); // 'services', 'brands' or null
  const [mobile, setMobile] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !ref.current.contains(e.target)) { setOpen(null); setMobile(false); }
    };
    document.addEventListener('keydown', close);
    document.addEventListener('mousedown', close);
    return () => { document.removeEventListener('keydown', close); document.removeEventListener('mousedown', close); };
  }, []);

  const toggle = (name) => setOpen(open === name ? null : name);
  const group = (name, label, to, panel) => (
    <li className="nav-group">
      <NavLink to={to}>{label}</NavLink>
      <button type="button" aria-expanded={open === name} aria-label={`Show ${name} menu`} onClick={() => toggle(name)}>
        <svg viewBox="0 0 12 8" width="12" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
      {open === name && <div className="panel">{panel}</div>}
    </li>
  );

  return (
    <header className="header" ref={ref}>
      <div className="wrap header-in">
        <Link className="brand" to="/">{site.name}</Link>
        <button type="button" className="burger" aria-expanded={mobile} aria-controls="nav" onClick={() => setMobile(!mobile)}>
          {mobile ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={mobile ? 'nav is-open' : 'nav'} aria-label="Main">
          <ul>
            {group('services', 'Services', '/services', <ServicesPanel />)}
            {group('brands', 'Brands', '/brands', <BrandsPanel />)}
            <li><NavLink to="/blog">Blog</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <div className="header-cta">
          <a className="btn btn-line" href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn" href={telLink}>Call<span className="phone"> {site.phone}</span></a>
        </div>
      </div>
    </header>
  );
}
