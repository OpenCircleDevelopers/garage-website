import { services } from '../data/services.js';
import { brands } from '../data/brands.js';
import { posts } from '../data/posts.js';
import { textPages } from '../data/textPages.js';

// Every address on the site, grouped by the screen that shows it.
export const routesByScreen = {
  Home: ['/'],
  Services: ['/services'],
  Brands: ['/brands'],
  Blog: ['/blog'],
  Contact: ['/contact'],
  LocalGarage: ['/car-garage-al-quoz'],
  TextPage: textPages.map((p) => `/${p.slug}`),
  ServicePage: services.map((s) => s.path),
  BrandPage: brands.map((b) => b.path),
  ModelPage: brands.flatMap((b) => b.models.map((m) => m.path)),
  BrandServicePage: brands.flatMap((b) => b.services.map((s) => s.path)),
  ArticlePage: posts.map((p) => p.path),
};
export const allRoutes = Object.values(routesByScreen).flat();
