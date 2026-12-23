import { useState } from 'react';
import { Link } from 'react-router-dom';
import { carParts } from '../data/content.js';
import { serviceBySlug } from '../data/services.js';

// A car parked in a painted bay. Each point opens what gets checked there.
export default function CarMap() {
  const [active, setActive] = useState(carParts[0]);
  const wheel = (cx) => <g key={cx}><circle cx={cx} cy="186" r="37" fill="#17251f" /><circle cx={cx} cy="186" r="21" fill="#c9d3ce" /><circle cx={cx} cy="186" r="6" fill="#17251f" /></g>;
  return (
    <div className="carmap">
      <div className="bay">
        <svg viewBox="0 0 680 250" role="group" aria-label="Car with seven points to choose">
          <ellipse cx="340" cy="222" rx="300" ry="10" fill="#123d2f" />
          <path d="M42 176q-6-34 24-46 40-14 128-22 62-52 104-60 40-8 116-6 46 2 86 26l54 36q64 6 74 28 10 24 4 48-2 8-14 8H56q-12 0-14-12z" fill="#fff" />
          <path d="M218 106q46-38 84-44l24-3v47zM340 58q80-4 116 10 26 12 48 34l-6 4H340z" fill="#9fb8b0" />
          <path d="M333 110v74M214 116q-8 34 6 68" fill="none" stroke="#c9d3ce" strokeWidth="2" />
          <path d="M352 124h26" stroke="#17251f" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 140q14-8 34-8l-8 16H46z" fill="#f3c62f" /><path d="M622 130l12 16h-20l-10-14z" fill="#b8402c" />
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
  );
}
