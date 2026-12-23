// Shared by About, How we price, Warranty, Terms, Privacy and Cookies.
import { image } from '../data/images.js';
import { PageHead, PriceTable, Section, Seo } from '../components/ui.jsx';

export default function TextPage({ page }) {
  return (
    <>
      <Seo title={page.title} description={page.intro} />
      <PageHead title={page.title} intro={page.intro} waText={page.legal ? null : undefined}
        image={image('text')} />
      {page.prices && <Section title="Guide prices"><PriceTable /></Section>}
      <div className="wrap prose">
        {page.legal && <p className="note">Sample text. Have it reviewed before you publish the site.</p>}
        {page.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      </div>
    </>
  );
}
