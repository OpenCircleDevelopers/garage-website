import { useState } from 'react';
import { Link } from 'react-router-dom';
import { carParts } from '../data/content.js';
import { image } from '../data/images.js';
import { serviceBySlug } from '../data/services.js';

// Each point opens what gets checked there.
export default function CarMap() {
  const [active, setActive] = useState(carParts[0]);
  return (
    <div>
      <div className="carmap">
        <div className="bay">
          <svg viewBox="0 0 900 300" role="group" aria-label="Car with seven points to choose">
            <image href={image('car')} width="900" height="300" />
            {carParts.map((p) => (
              <g key={p.id} className={p === active ? 'pin is-on' : 'pin'} role="button" tabIndex="0" aria-pressed={p === active} aria-label={p.name}
                onClick={() => setActive(p)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(p); } }}>
                <circle cx={p.x} cy={p.y} r="28" fill="transparent" />
                <circle className="dot" cx={p.x} cy={p.y} r="11" />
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
