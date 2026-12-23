import { Link } from 'react-router-dom';
import { brands } from '../data/brands.js';

const half = Math.ceil(brands.length / 2);
const rowA = brands.slice(0, half);
const rowB = brands.slice(half);

// Decorative only: screen readers get the real "See all" link below instead.
function Row({ items, reverse }) {
  const loop = [...items, ...items];
  return (
    <div className={reverse ? 'brand-row brand-row-rev' : 'brand-row'}>
      <ul>{loop.map((b, i) => <li key={`${b.slug}-${i}`}>{b.name}</li>)}</ul>
    </div>
  );
}

export default function BrandStrip() {
  return (
    <div>
      <div className="brand-strip" aria-hidden="true">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
      <p className="brand-strip-link"><Link to="/brands">See all {brands.length} brands we repair</Link></p>
    </div>
  );
}
