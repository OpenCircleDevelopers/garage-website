// The order of sections on brand pages. An admin dashboard can save this same shape.
// Remove a name to hide that section. Pages always end with areas and the enquiry form.
export const brandSections = ['estimator', 'models', 'symptoms', 'problems', 'schedule', 'prices', 'services', 'used', 'faqs', 'others'];

const byGroup = {
  'Japanese and Korean': ['estimator', 'models', 'problems', 'schedule', 'services', 'prices', 'used', 'symptoms', 'faqs', 'others'],
  German: ['estimator', 'models', 'services', 'problems', 'prices', 'symptoms', 'schedule', 'used', 'faqs', 'others'],
  American: ['models', 'estimator', 'problems', 'prices', 'services', 'schedule', 'symptoms', 'faqs', 'used', 'others'],
  'British and European': ['estimator', 'problems', 'models', 'services', 'schedule', 'prices', 'used', 'faqs', 'others'],
  'Chinese and EV': ['estimator', 'schedule', 'models', 'problems', 'services', 'symptoms', 'prices', 'faqs', 'others'],
  'Other makes': ['estimator', 'symptoms', 'schedule', 'problems', 'services', 'prices', 'faqs', 'others'],
};
// One brand with its own order, for example: toyota: ['models', 'estimator', 'prices', 'faqs'].
const byBrand = {};

export const layoutFor = (brand) => byBrand[brand.slug] || byGroup[brand.group] || brandSections;
export const allLayouts = [...Object.values(byGroup), ...Object.values(byBrand)];
