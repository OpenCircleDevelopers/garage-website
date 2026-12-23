// Every picture on the site. These are original drawings.
// To use a real photo, put it in public/images and change the file name here.
const folder = '/images/';
const files = {
  home: 'workshop.svg', services: 'lift.svg', brands: 'workshop.svg', blog: 'diagnostics.svg', contact: 'lift.svg', local: 'lift.svg', text: 'workshop.svg',
  car: 'car.svg', heat: 'cooling.svg', promise: 'diagnostics.svg',
};
const byCategory = {
  'car-service': 'oil.svg', 'engine-repair': 'engine.svg', 'gearbox-repair': 'gearbox.svg', 'fuel-system-repair': 'engine.svg', 'car-ac-repair': 'ac.svg',
  'cooling-system-repair': 'cooling.svg', 'brake-repair': 'brakes.svg', 'suspension-repair': 'suspension.svg', tyres: 'tyres.svg', 'car-electrical-repair': 'battery.svg',
  'car-key-programming': 'interior.svg', 'adas-calibration': 'diagnostics.svg', 'car-light-repair': 'lights.svg', 'car-glass-repair': 'glass.svg', 'car-body-repair': 'lift.svg',
  'car-painting': 'paint.svg', 'car-detailing': 'paint.svg', 'car-interior-repair': 'interior.svg', 'car-diagnostics': 'diagnostics.svg', 'ev-repair': 'electric.svg',
  'car-recovery': 'recovery.svg', 'german-car-repair': 'workshop.svg',
};
// Add a line such as toyota: 'toyota.webp' to give one brand its own picture.
const byBrand = {};
const byPostCategory = { 'Running costs': 'oil.svg', 'Air conditioning': 'ac.svg', 'Brakes and tyres': 'brakes.svg', 'Engine and gearbox': 'engine.svg', 'Body and paint': 'paint.svg', 'Car care': 'lift.svg' };

export const image = (name) => folder + files[name];
export const categoryImage = (slug) => folder + byCategory[slug];
export const brandImage = (brand) => folder + (byBrand[brand.slug] || (brand.electric ? 'electric.svg' : brand.premium ? 'workshop.svg' : 'lift.svg'));
export const postImage = (post) => (post.image ? folder + post.image : folder + byPostCategory[post.category]);
export const allImages = [...new Set([files, byCategory, byBrand, byPostCategory].flatMap((m) => Object.values(m)))];
