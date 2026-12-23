import { useState } from 'react';
import { Link } from 'react-router-dom';
import { hoursText, site, telLink, waLink } from '../data/site.js';
import { categories } from '../data/services.js';
import { submitEnquiry } from '../lib/submitEnquiry.js';
import { Section } from './ui.jsx';

const result = {
  sent: 'Enquiry sent. We will reply on the number you gave.',
  'not-connected': 'Nothing was sent, because this form is not connected yet. Set VITE_ENQUIRY_URL to receive enquiries.',
  failed: 'The enquiry was not sent. Check your connection and try again, or call us.',
};

export default function Enquiry({ car = '', service = '' }) {
  const [status, setStatus] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const { company, ...data } = Object.fromEntries(new FormData(form));
    if (company) return; // hidden field: only bots fill it in
    setStatus('sending');
    try {
      const r = await submitEnquiry(data);
      setStatus(r);
      if (r === 'sent') form.reset();
    } catch { setStatus('failed'); }
  }
  return (
    <Section eyebrow="Get in touch" title="Send an enquiry" id="enquiry" tone="dark" intro="Tell us about the car and what you noticed. We reply with the next step.">
      <div className="enquiry">
        <form onSubmit={submit}>
          <div className="fields">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Phone or WhatsApp number<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ \-]{7,18}" title="Use 7 to 18 digits. Spaces, + and - are fine." /></label>
            <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
            <label>Car make, model and year<input name="car" required defaultValue={car} /></label>
            <label>What do you need?<select name="service" defaultValue={service}><option value="">Not sure yet</option>{categories.map((c) => <option key={c.slug}>{c.name}</option>)}</select></label>
            <label>Preferred day or time (optional)<input name="time" /></label>
            <label className="wide">What have you noticed? (optional)<textarea name="notes" rows="4" /></label>
            <label className="trap" aria-hidden="true">Company<input name="company" tabIndex="-1" autoComplete="off" /></label>
          </div>
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send enquiry'}</button>
          <p role="status" className="status">{result[status]}</p>
          <p><small>We use your details only to reply. <Link to="/privacy">Privacy</Link></small></p>
        </form>
        <dl className="details">
          <div><dt>Call</dt><dd><a href={telLink}>{site.phone}</a></dd></div>
          <div><dt>Message</dt><dd><a href={waLink()} target="_blank" rel="noreferrer">WhatsApp</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>Visit</dt><dd>{site.address}</dd></div>
          <div><dt>Open</dt><dd>Monday to Saturday, {hoursText(1)}</dd></div>
        </dl>
      </div>
    </Section>
  );
}
