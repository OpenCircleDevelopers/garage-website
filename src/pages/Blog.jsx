import { useState } from 'react';
import { postCategories, posts } from '../data/posts.js';
import { image } from '../data/images.js';
import { PageHead, PostCard, Section, Seo } from '../components/ui.jsx';

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const shown = posts.filter((p) => (category === 'All' || p.category === category) && p.title.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <Seo title="Car care guides" description="Guides to running costs, warning signs and car care." />
      <PageHead title="Guides" intro="Running costs, warning signs and everyday car care." waText={null}
        image={image('blog')} />
      <Section>
        <label className="search">Search guides<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Brake" /></label>
        <div className="tabs" role="group" aria-label="Filter by topic">{['All', ...postCategories].map((c) => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
        <p role="status" className="status">{shown.length ? `${shown.length} guides` : 'No guide matches. Try another word or choose All.'}</p>
        <div className="post-cards">{shown.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </Section>
    </>
  );
}
