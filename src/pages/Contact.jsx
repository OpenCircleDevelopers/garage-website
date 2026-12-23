import { useEffect, useState } from 'react';
import { dayNames, hoursText, mapLink, site, telLink, waLink } from '../data/site.js';
import Areas from '../components/Areas.jsx';
import Enquiry from '../components/Enquiry.jsx';
import { Faq, PageHead, Picture, Section, Seo } from '../components/ui.jsx';

const methods = [
  { label: 'WhatsApp', detail: 'Usually the fastest way to reach us', href: waLink(), external: true },
  { label: 'Call', detail: site.phone, href: telLink },
  { label: 'Visit the workshop', detail: site.address, href: mapLink, external: true },
  { label: 'Enquiry form', detail: 'Tell us about the car in writing', href: '#enquiry' },
];

function garageNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: site.timeZone, weekday: 'long', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  const day = dayNames.indexOf(get('weekday'));
  const hour = Number(get('hour'));
  const today = site.hours[day];
  return { day, open: Boolean(today && hour >= today[0] && hour < today[1]) };
}

const faqs = [
  ['What should I send in my first message?', 'The make, model and year, what you noticed, and a photo of any warning light. A short video helps with noises.'],
  ['Can I get a price before bringing the car?', 'For many jobs we can give a guide price. The written price follows the inspection.'],
  ['What if I arrive when you are closed?', 'Send a message first. We reply when the workshop opens and tell you where to leave the car.'],
  ['Do you service company cars?', 'Yes. Send the number of cars and the brands, and we suggest a plan.'],
];

export default function Contact() {
  // Set in the browser, so a saved page never shows an old status.
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(garageNow());
    const t = setInterval(() => setNow(garageNow()), 60000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <Seo title="Contact" description={`Call, message or visit ${site.name} in ${site.area}, ${site.city}.`} />
      <PageHead title="Contact" intro="Call, message, or drive in during opening hours."
        media={<Picture ratio="4 / 3" caption="Workshop reception" />}>
        <p className="from">{now ? (now.open ? `Open now, ${hoursText(now.day)} today` : 'Closed now. Send a message and we reply when we open.') : `Monday to Saturday, ${hoursText(1)}`}</p>
      </PageHead>
      <Section title="How to contact us">
        <div className="service-cards">{methods.map((m) => (
          <a key={m.label} className="service-card" href={m.href} target={m.external ? '_blank' : undefined} rel={m.external ? 'noreferrer' : undefined}>
            <h3>{m.label}</h3>
            <p>{m.detail}</p>
          </a>
        ))}</div>
      </Section>
      <Enquiry />
      <Section title="Opening hours">
        <div className="table-wrap narrow"><table><tbody>{[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <tr key={d} className={now?.day === d ? 'today' : undefined}><th scope="row">{dayNames[d]}{now?.day === d && ' (today)'}</th><td>{hoursText(d)}</td></tr>
        ))}</tbody></table></div>
      </Section>
      <Section title="Car will not start?" tone="tint" intro="Stop somewhere safe, then call. Share your live location on WhatsApp so the driver can find you.">
        <div className="row"><a className="btn" href={telLink}>Call {site.phone}</a><a className="btn btn-line" href={waLink('My car has broken down. My location is ')} target="_blank" rel="noreferrer">Share location</a></div>
      </Section>
      <Section title="Company cars and fleets" intro="Tell us how many vehicles you run and which brands. We plan servicing around your working hours.">
        <a className="btn" href={waLink('Hello, I would like to discuss fleet servicing. Number of cars: ')} target="_blank" rel="noreferrer">Ask about fleet servicing</a>
      </Section>
      <Areas />
      <Section title="Common questions" tone="tint"><Faq items={faqs} /></Section>
    </>
  );
}
