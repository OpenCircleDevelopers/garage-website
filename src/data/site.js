// Business details. Change them here and every page updates.
export const site = {
  name: 'Your Garage',
  city: 'Dubai',
  area: 'Al Quoz',
  address: 'Your street address, Dubai',
  phone: '04 000 0000',
  // Digits only, with country code. Empty = WhatsApp opens without a contact chosen.
  whatsapp: '',
  email: 'hello@example.com',
  mapQuery: 'Al Quoz Industrial Area, Dubai',
  social: { Facebook: '', Instagram: '', YouTube: '', LinkedIn: '' },
  timeZone: 'Asia/Dubai',
  // 0 = Sunday. null = closed. Hours use the 24 hour clock.
  hours: { 0: null, 1: [9, 19], 2: [9, 19], 3: [9, 19], 4: [9, 19], 5: [9, 19], 6: [9, 19] },
};

export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const clock = (h) => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
export const hoursText = (day) => (site.hours[day] ? `${clock(site.hours[day][0])} to ${clock(site.hours[day][1])}` : 'Closed');

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || 'Hello, I would like to ask about my car.')}`;
export const telLink = `tel:${site.phone.replace(/\s/g, '')}`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
export const directionsFrom = (place) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${place}, ${site.city}`)}&destination=${encodeURIComponent(site.mapQuery)}`;

// Sample distances. Replace them with the real drive from each area.
export const areas = {
  'Central Dubai': [['Downtown Dubai', 14, 16], ['Business Bay', 12, 16], ['Al Quoz', 3, 7], ['Al Barsha', 3, 7], ['Sheikh Zayed Road', 14, 17]],
  Coast: [['Jumeirah', 13, 16], ['Umm Suqeim', 6, 9], ['Dubai Marina', 12, 14], ['JBR', 15, 17], ['Palm Jumeirah', 16, 21]],
  'South and new Dubai': [['Jebel Ali', 25, 25], ['Dubai Hills', 8, 11], ['Arabian Ranches', 13, 16], ['Dubai Sports City', 14, 16], ['JVC', 11, 13]],
  'North and east': [['Deira', 23, 23], ['Bur Dubai', 19, 20], ['Al Nahda', 28, 29], ['Mirdif', 31, 28], ['Dubai Silicon Oasis', 27, 26]],
};
