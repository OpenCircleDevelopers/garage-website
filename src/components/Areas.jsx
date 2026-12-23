import { useRef, useState } from 'react';
import { areas, directionsFrom, mapLink, site, telLink, waLink } from '../data/site.js';
import { setCookieChoice, useCookieChoice } from '../lib/cookies.js';
import { Section } from './ui.jsx';

export default function Areas({ tone, eyebrow }) {
  const [area, setArea] = useState(null);
  const dialog = useRef(null);
  const allowed = useCookieChoice() === 'all';
  const open = (a) => { setArea(a); dialog.current.showModal(); };
  return (
    <Section eyebrow={eyebrow} title={`How far are you from ${site.area}?`} intro="Choose your area for directions. Times are for a clear road." tone={tone}>
      <div className="areas">
        {Object.entries(areas).map(([region, list]) => (
          <div key={region}><h3>{region}</h3>
            <ul>{list.map((a) => <li key={a[0]}><button type="button" onClick={() => open(a)}><span>{a[0]}</span><span>{a[1]} km, {a[2]} min</span></button></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="map">
        {allowed ? <iframe title={`Map of ${site.name}`} loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} /> : (
          <div><p>The Google map sets its own cookies.</p><div className="row">
            <button type="button" className="btn" onClick={() => setCookieChoice('all')}>Show the map</button>
            <a className="btn btn-line" href={mapLink} target="_blank" rel="noreferrer">Open in Google Maps</a></div></div>
        )}
      </div>
      <dialog ref={dialog} aria-labelledby="area-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {area && (
          <div className="dialog-in">
            <h3 id="area-title">{area[0]}: {area[1]} km, about {area[2]} minutes</h3>
            <p>The drive to our workshop at {site.address}.</p>
            <a className="btn" href={directionsFrom(area[0])} target="_blank" rel="noreferrer">Get directions</a>
            <a className="btn btn-line" href={waLink(`I am in ${area[0]}. How can I get my car to you?`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
            <a className="btn btn-line" href={telLink}>Call {site.phone}</a>
            <button type="button" className="link" onClick={() => dialog.current.close()}>Close</button>
          </div>
        )}
      </dialog>
    </Section>
  );
}
