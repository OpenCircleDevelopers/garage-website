// Shared by all 66 articles. Replace the sample sections by adding "sections" to a post.
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { site } from '../data/site.js';
import { posts } from '../data/posts.js';
import { serviceBySlug } from '../data/services.js';
import { generalFaqs } from '../data/content.js';
import { Actions, Faq, PostCard, PriceTable, Section, Seo } from '../components/ui.jsx';

const checklist = ['Write down when it happens', 'Take a photo of any warning light', 'Check when the car was last serviced', 'Note the mileage'];
const sample = [
  ['The short answer', 'Sample text. Put the direct answer here in two or three sentences, so the reader gets it before the detail.'],
  ['What to look for', 'Sample text. Describe the signs in the order a driver notices them.'],
  ['What to do next', 'Sample text. Say what the driver can check, and when to stop driving and call a garage.'],
];
const id = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-');

export default function ArticlePage({ post }) {
  const [done, setDone] = useState([]);
  const service = serviceBySlug[post.service];
  const sections = post.sections || sample;
  const related = posts.filter((p) => p.category === post.category && p !== post).slice(0, 3);
  return (
    <>
      <Seo title={post.title} description={`${post.title}: a guide for drivers.`} />
      <article className="wrap article">
        <nav aria-label="Breadcrumb"><ol className="crumbs"><li><Link to="/">Home</Link></li><li><Link to="/blog">Guides</Link></li><li aria-current="page">{post.title}</li></ol></nav>
        <h1>{post.title}</h1>
        <p className="lead">{post.category}, {post.minutes} minute read</p>
        <nav className="toc" aria-label="On this page"><h2>On this page</h2><ul>{sections.map(([t]) => <li key={t}><a href={`#${id(t)}`}>{t}</a></li>)}</ul></nav>
        {sections.map(([t, body]) => <section key={t} id={id(t)}><h2>{t}</h2><p>{body}</p></section>)}
        {post.category === 'Running costs' && <section><h2>Guide prices</h2><PriceTable /></section>}
        <section><h2>Before you book</h2>
          <div className="checklist">{checklist.map((c) => <label key={c}><input type="checkbox" checked={done.includes(c)} onChange={() => setDone(done.includes(c) ? done.filter((x) => x !== c) : [...done, c])} />{c}</label>)}</div>
          <p role="status">{done.length} of {checklist.length} done</p>
          <p>Ready to book? See <Link to={service.path}>{service.name}</Link>.</p>
          <Actions waText={`Hello, I read your guide "${post.title}" and have a question.`} />
        </section>
        <section className="author-box">
          <h2>Written by</h2>
          <p><b>{site.name} workshop team</b></p>
          <p>Our technicians write these guides from the repairs they see every day in {site.area}.</p>
        </section>
      </article>
      <Section title="Keep reading" tone="tint"><div className="post-cards">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div></Section>
      <Section title="Common questions"><Faq items={generalFaqs} /></Section>
    </>
  );
}
