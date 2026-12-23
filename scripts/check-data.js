import { routesByScreen, allRoutes } from '../src/lib/routes.js';
import { serviceBySlug, serviceMenu } from '../src/data/services.js';
import { brands, comboServices } from '../src/data/brands.js';
import { symptoms, carParts, faultsFor, overrides } from '../src/data/content.js';
import { existsSync } from 'node:fs';
import { allImages } from '../src/data/images.js';
import { allLayouts, brandSections } from '../src/data/layouts.js';
import { posts } from '../src/data/posts.js';

for (const [screen, list] of Object.entries(routesByScreen)) console.log(screen.padEnd(18), list.length);
console.log('Total'.padEnd(18), allRoutes.length);

const problems = [];
const dupes = allRoutes.filter((r, i) => allRoutes.indexOf(r) !== i);
if (dupes.length) problems.push(`Duplicate addresses: ${dupes.join(', ')}`);
const used = [
  ...Object.values(serviceMenu).flat(), ...symptoms.flatMap((s) => s.links), ...carParts.map((p) => p.service),
  ...comboServices.map((c) => c.service), ...posts.map((p) => p.service),
  ...brands.flatMap((b) => faultsFor(b).map((f) => f[2])), ...Object.values(overrides).flatMap((o) => (o.faults || []).map((f) => f[2])),
];
for (const slug of new Set(used)) if (!serviceBySlug[slug]) problems.push(`Unknown service: ${slug}`);
for (const path of Object.keys(overrides)) if (!allRoutes.includes(path)) problems.push(`Override for unknown page: ${path}`);
for (const file of allImages) if (!existsSync(`public/images/${file}`)) problems.push(`Missing picture: public/images/${file}`);
for (const name of allLayouts.flat()) if (!brandSections.includes(name)) problems.push(`Unknown brand section: ${name}`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('No duplicate addresses or broken service links.');
