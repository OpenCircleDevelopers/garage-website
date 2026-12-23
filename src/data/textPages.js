import { site } from './site.js';
// One screen shows all six of these pages.
export const textPages = [
  { slug: 'about', title: 'About us', intro: `${site.name} is an independent car workshop in ${site.area}, ${site.city}.`, photo: true, sections: [
    ['What we do', 'We service and repair Japanese, Korean, German, American, European and Chinese cars.'],
    ['How we work', 'We inspect first, write the price down, and start after you approve it.'],
    ['Parts', 'You choose between genuine and quality aftermarket parts where both exist. Ask to see the old parts.']] },
  { slug: 'how-we-price', title: 'How we price', intro: 'You see parts and labour separately before any work starts.', prices: true, sections: [
    ['Labour', 'Labour is priced by the job, based on the usual time for your make and model.'],
    ['Parts', 'We list the part, the brand and the price. You choose which one to fit.'],
    ['If we find something else', 'We stop, show you, and write a new price. You decide whether to add it.']] },
  { slug: 'warranty', title: 'Warranty', intro: 'The warranty period for each part and repair is written on your invoice.', legal: true, sections: [
    ['What is covered', 'Parts we supply and fit, and the workmanship of the repair.'],
    ['What is not covered', 'Normal wear, accident damage, and parts supplied by the customer.'],
    ['How to claim', 'Send your invoice number and a description of the problem. We inspect the car and explain the result.']] },
  { slug: 'terms', title: 'Terms', intro: 'The rules for inspections, prices, payment and collection.', legal: true, sections: [
    ['Prices and approval', 'Work starts after you approve the written price. Extra work needs a new approval.'],
    ['Payment and collection', 'Payment is due when the work is finished and before the car is collected.'],
    ['Your belongings', 'Please remove valuables before leaving the car.']] },
  { slug: 'privacy', title: 'Privacy', intro: 'What we collect when you contact us, and why.', legal: true, sections: [
    ['What we collect', 'Your name, contact details, car details and what you tell us about the problem.'],
    ['How we use it', 'To reply, prepare a price, carry out the work and keep service records.'],
    ['Your choices', `Write to ${site.email} to see, correct or delete your details.`]] },
  { slug: 'cookie-policy', title: 'Cookies', intro: 'This site stores your cookie choice. The map loads only if you allow it.', legal: true, sections: [
    ['Essential storage', 'Your cookie choice is saved in this browser.'],
    ['Google Maps', 'Google may set its own cookies when the map loads.']] },
];
export const textPageBySlug = Object.fromEntries(textPages.map((p) => [p.slug, p]));
