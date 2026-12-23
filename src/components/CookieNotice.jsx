import { Link } from 'react-router-dom';
import { setCookieChoice, useCookieChoice } from '../lib/cookies.js';

export default function CookieNotice() {
  if (useCookieChoice()) return null;
  return (
    <section className="cookie" aria-label="Cookie choice">
      <p>Google Maps sets its own cookies, so we load the map only if you allow it. <Link to="/cookie-policy">Read about cookies</Link></p>
      <div className="row">
        <button type="button" className="btn" onClick={() => setCookieChoice('all')}>Allow map</button>
        <button type="button" className="btn btn-line" onClick={() => setCookieChoice('essential')}>Essential only</button>
      </div>
    </section>
  );
}
