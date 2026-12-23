import { useState } from 'react';
import { waLink } from '../data/site.js';
import { aed } from '../lib/text.js';
import { carTypes, jobGroups, makes, priceFor } from '../data/estimator.js';

const years = Array.from({ length: 23 }, (_, i) => String(2027 - i));
const stepNames = ['Your car', 'Jobs', 'Estimate'];

// Pass make, model, type or group to open it already filled in for a page.
export default function Estimator({ make = '', model = '', type = 'sedan', group = 'service' }) {
  const [step, setStep] = useState(0);
  const [car, setCar] = useState({ make, model, year: '', type });
  const [tab, setTab] = useState(group);
  const [picked, setPicked] = useState([]);
  const [error, setError] = useState(false);

  const jobs = jobGroups.flatMap((g) => g.jobs).filter((j) => picked.includes(j.id));
  const total = jobs.reduce(([a, b], j) => { const [l, h] = priceFor(j, car.type); return [a + l, b + h]; }, [0, 0]);
  const typeName = carTypes.find((t) => t.id === car.type).name;
  const carName = [car.make, car.model, car.year].filter(Boolean).join(' ') || typeName;
  const set = (key) => (e) => setCar({ ...car, [key]: e.target.value });
  const toggle = (id) => { setError(false); setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]); };
  const message = `Hello, I used the cost estimator. Car: ${carName}${carName === typeName ? '' : ` (${typeName})`}. Jobs: ${jobs.map((j) => j.name).join(', ')}. Estimate: ${aed(total[0])} to ${aed(total[1])}. Please confirm the price.`;
  const makeList = make && !makes.includes(make) ? [make, ...makes] : makes;

  return (
    <div className="est">
      <ol className="est-steps">{stepNames.map((n, i) => <li key={n} aria-current={i === step ? 'step' : undefined}>{n}</li>)}</ol>
      <div className="est-body">
        <div className="est-main">
          {step === 0 && (
            <>
              <fieldset><legend>What type of car is it?</legend>
                <div className="types">{carTypes.map((t) => (
                  <label key={t.id} className="choice"><input type="radio" name={`type-${make}${model}`} checked={car.type === t.id} onChange={() => setCar({ ...car, type: t.id })} /><span><b>{t.name}</b><small>{t.note}</small></span></label>
                ))}</div>
              </fieldset>
              <div className="fields three">
                <label>Make<select value={car.make} onChange={set('make')}><option value="">Choose make</option>{makeList.map((m) => <option key={m}>{m}</option>)}<option>Other</option></select></label>
                <label>Model<input value={car.model} onChange={set('model')} /></label>
                <label>Year<select value={car.year} onChange={set('year')}><option value="">Choose year</option>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
              </div>
              <button type="button" className="btn" onClick={() => setStep(1)}>Choose jobs</button>
            </>
          )}
          {step === 1 && (
            <>
              <div className="tabs" role="group" aria-label="Job groups">{jobGroups.map((g) => {
                const n = g.jobs.filter((j) => picked.includes(j.id)).length;
                return <button type="button" key={g.id} aria-pressed={tab === g.id} onClick={() => setTab(g.id)}>{g.name}{n > 0 && ` (${n})`}</button>;
              })}</div>
              <div className="jobs">{jobGroups.find((g) => g.id === tab).jobs.map((j) => {
                const [l, h] = priceFor(j, car.type);
                return <label key={j.id} className="choice"><input type="checkbox" checked={picked.includes(j.id)} onChange={() => toggle(j.id)} /><span><b>{j.name}</b><small>{j.note}</small></span><em>{aed(l)} to {h.toLocaleString('en-US')}</em></label>;
              })}</div>
              {error && <p className="error" role="alert">Tick at least one job to see an estimate.</p>}
              <div className="row">
                <button type="button" className="btn" onClick={() => (picked.length ? setStep(2) : setError(true))}>See estimate</button>
                <button type="button" className="btn btn-line" onClick={() => setStep(0)}>Back to car</button>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h3>What each job covers</h3>
              <ul className="plain">{jobs.map((j) => <li key={j.id}><b>{j.name}.</b> {j.note}.</li>)}</ul>
              <div className="row">
                <a className="btn" href={waLink(message)} target="_blank" rel="noreferrer">Send this estimate on WhatsApp</a>
                <button type="button" className="btn btn-line" onClick={() => setStep(1)}>Change jobs</button>
              </div>
            </>
          )}
        </div>
        <aside className="est-card" aria-live="polite">
          <h3>{carName}</h3>
          {jobs.length === 0 ? <p>No jobs ticked yet.</p> : (
            <ul>{jobs.map((j) => { const [l, h] = priceFor(j, car.type); return <li key={j.id}><span>{j.name}</span><span>{l.toLocaleString('en-US')} to {h.toLocaleString('en-US')}</span></li>; })}</ul>
          )}
          <p className="est-total">{jobs.length ? `${aed(total[0])} to ${total[1].toLocaleString('en-US')}` : aed(0)}</p>
          <p><small>Guide price. We confirm it after an inspection.</small></p>
        </aside>
      </div>
    </div>
  );
}
