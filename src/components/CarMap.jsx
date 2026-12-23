import { useState } from 'react';
import { Link } from 'react-router-dom';
import { carParts } from '../data/content.js';
import { serviceBySlug } from '../data/services.js';

// A car parked in a painted bay. Each point opens what gets checked there.
export default function CarMap() {
  const [active, setActive] = useState(carParts[0]);
  const wheel = (cx) => <g key={cx}><circle cx={cx} cy="186" r="37" fill="#15151a" /><circle cx={cx} cy="186" r="21" fill="#b9b6ad" /><circle cx={cx} cy="186" r="6" fill="#15151a" /></g>;
  return (
    <div>
      <div className="carmap">
        <div className="bay">
          <svg viewBox="0 0 680 250" role="group" aria-label="Car with seven points to choose">
            <ellipse cx="340" cy="222" rx="300" ry="10" fill="#000" />
            <path d="M42 176q-6-34 24-46 40-14 128-22 62-52 104-60 40-8 116-6 46 2 86 26l54 36q64 6 74 28 10 24 4 48-2 8-14 8H56q-12 0-14-12z" fill="#fff" />
            <path d="M218 106q46-38 84-44l24-3v47zM340 58q80-4 116 10 26 12 48 34l-6 4H340z" fill="#b9b6ad" />
            <path d="M333 110v74M214 116q-8 34 6 68" fill="none" stroke="#5c5a62" strokeWidth="2" />
            <path d="M352 124h26" stroke="#15151a" strokeWidth="4" strokeLinecap="round" />
            <path d="M48 140q14-8 34-8l-8 16H46z" fill="#ff7a1a" /><path d="M622 130l12 16h-20l-10-14z" fill="#d33b2c" />
            {[176, 510].map(wheel)}
            {carParts.map((p) => (
              <g key={p.id} className={p === active ? 'pin is-on' : 'pin'} role="button" tabIndex="0" aria-pressed={p === active} aria-label={p.name}
                onClick={() => setActive(p)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(p); } }}>
                <circle cx={p.x} cy={p.y} r="22" fill="transparent" />
                <circle className="dot" cx={p.x} cy={p.y} r="10" />
              </g>
            ))}
          </svg>
        </div>
        <div className="carmap-card" aria-live="polite">
          <h2>{active.name}</h2>
          <ul>{active.checks.map((c) => <li key={c}>{c}</li>)}</ul>
          <Link to={serviceBySlug[active.service].path}>{serviceBySlug[active.service].name}</Link>
        </div>
      </div>
      <div className="tabs carmap-tabs" role="group" aria-label="Or pick a car system">
        {carParts.map((p) => <button type="button" key={p.id} aria-pressed={p === active} onClick={() => setActive(p)}>{p.name}</button>)}
      </div>
    </div>
  );
}
