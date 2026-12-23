import { useState } from 'react';
import { Link } from 'react-router-dom';
import { symptoms } from '../data/content.js';
import { categoryImage } from '../data/images.js';
import { serviceBySlug } from '../data/services.js';
import { Picture } from './ui.jsx';

export default function SymptomFinder() {
  const [active, setActive] = useState(symptoms[0]);
  return (
    <div className="finder">
      <div className="finder-list" role="group" aria-label="What is the car doing?">
        {symptoms.map((s) => <button type="button" key={s.name} aria-pressed={s === active} onClick={() => setActive(s)}><b>{s.name}</b><small>{s.hint}</small></button>)}
      </div>
      <div className="finder-answer" aria-live="polite">
        <h3>{active.name}</h3>
        <p>{active.cause}</p>
        <p className="inline-links">{active.links.map((l) => <Link key={l} to={serviceBySlug[l].path}>{serviceBySlug[l].name}</Link>)}</p>
        <Picture src={categoryImage(serviceBySlug[active.links[0]].category.slug)} />
      </div>
    </div>
  );
}
