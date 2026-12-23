import { titleize } from '../lib/text.js';

const slugs = `jeep-maintenance-cost byd-maintenance-cost tesla-maintenance-cost ford-maintenance-cost gmc-maintenance-cost bentley-maintenance-cost volkswagen-maintenance-cost audi-maintenance-cost porsche-maintenance-cost range-rover-maintenance-cost bmw-maintenance-cost mercedes-maintenance-cost chevrolet-maintenance-cost car-maintenance-cost
summer-car-care car-service-schedule where-to-repair-a-car-scratch is-a-slightly-bent-rim-dangerous audi-lower-control-arm-wear-symptoms how-to-fix-a-leaking-car-door-seal nissan-cvt-problems car-ac-not-working-on-one-side seat-ateca-timing-belt-change-interval how-to-fix-sluggish-acceleration drive-shaft-damage-symptoms mini-3-door-hatch-common-problems what-is-a-coolant-flush-service when-to-replace-brake-pads car-smells-like-petrol-inside faulty-dsg-mechatronic-unit-symptoms bad-car-thermostat-symptoms car-ac-blowing-hot-air why-is-my-abs-light-on when-to-replace-a-car-blower-motor what-is-an-engine-control-module what-is-a-courtesy-light-in-a-car what-is-an-engine-overhaul sticking-brake-caliper-symptoms painting-over-existing-car-paint recovering-a-low-car how-to-read-an-engine-oil-dipstick how-long-to-regas-car-ac hail-damage-to-a-car gps-not-working genuine-nissan-and-infiniti-parts fuel-pressure-regulator-symptoms fault-code-scanning electric-car-will-not-start common-steering-problems check-engine-light-meaning check-car-accident-history car-wrap-design car-modification-guide car-jerking-when-accelerating car-headlight-problems car-door-handle-repair car-ac-making-noise car-ac-evaporator-leak car-ac-compressor-failure-symptoms broken-car-windshield bridgestone-or-michelin-tyres bad-torque-converter-symptoms bad-master-cylinder-symptoms bad-flywheel-symptoms bad-flexplate-symptoms apple-carplay-for-toyota-prado`.split(/\s+/);

const rules = [
  ['Running costs', /cost/, 'car-service'],
  ['Air conditioning', /\bac\b|blower|regas/, 'car-ac-repair'],
  ['Brakes and tyres', /brake|abs|tyre|rim|master/, 'brake-repair'],
  ['Engine and gearbox', /engine|cvt|dsg|torque|fly|flex|acceler|drive-shaft|thermostat|coolant|fuel|petrol|timing/, 'engine-repair'],
  ['Body and paint', /scratch|paint|hail|door|wrap|windshield|headlight/, 'car-body-repair'],
  ['Car care', /./, 'car-diagnostics'],
];
const names = { jeep: 'Jeep', tesla: 'Tesla', ford: 'Ford', bentley: 'Bentley', volkswagen: 'Volkswagen', audi: 'Audi', porsche: 'Porsche', range: 'Range', rover: 'Rover', mercedes: 'Mercedes', chevrolet: 'Chevrolet', nissan: 'Nissan', infiniti: 'Infiniti', seat: 'SEAT', ateca: 'Ateca', mini: 'Mini', bridgestone: 'Bridgestone', michelin: 'Michelin', toyota: 'Toyota', prado: 'Prado' };
const title = (slug) => titleize(slug).split(' ').map((w) => names[w.toLowerCase()] || w).join(' ');

export const posts = slugs.map((slug) => {
  const [category, , service] = rules.find(([, re]) => re.test(slug.replace('3-door', '')));
  return { slug, title: title(slug) + (/^(is|why|what|when|how-long|where)-/.test(slug) ? '?' : ''), category, service, path: `/blog/${slug}`, minutes: 5 };
});
export const postBySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));
export const postCategories = rules.map(([name]) => name);
