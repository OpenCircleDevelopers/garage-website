import { modelName } from '../lib/text.js';

const groupsRaw = {
  'japanese-korean': ['Japanese and Korean', 'Toyota Nissan Lexus Honda Hyundai Kia Mitsubishi Infiniti Mazda Acura Daihatsu Genesis Isuzu Oullim Subaru Suzuki'],
  german: ['German', 'Mercedes=Mercedes_Benz BMW Audi Porsche Volkswagen BMW-Alpina=BMW_Alpina Borgward Brabus Cupra Gumpert Maybach Opel SEAT Skoda Smart Wiesmann'],
  american: ['American', 'Ford Chevrolet GMC Jeep Dodge Cadillac Tesla Chrysler Fisker Hummer Lincoln Lucid RAM Rivian'],
  'british-european': ['British and European', 'Range-Rover=Range_Rover Bentley Rolls-Royce=Rolls_Royce Ferrari Lamborghini Maserati Mini-Cooper=Mini_Cooper Jaguar Aston-Martin=Aston_Martin Volvo Abarth Alfa-Romeo=Alfa_Romeo Ariel BAC Citroen Fiat INEOS Koenigsegg Lotus McLaren Morgan Noble Pagani Peugeot Renault Spyker Zenvo'],
  'chinese-ev': ['Chinese and EV', 'MG Jetour BYD Geely Haval Chery Changan EXEED Avatr BAIC Bestune Brilliance Deepal Denza Dongfeng FAW Fengon GAC Great-Wall=Great_Wall HiPhi Hongqi JAC Jaecoo JMC Li-Auto=Li_Auto Luxgen Lynk-and-Co=Lynk_and_Co Maxus NIO Omoda Polestar Soueast Tank Voyah XPeng Zeekr Zotye'],
  other: ['Other makes', 'Mahindra UAZ VinFast W-Motors=W_Motors'],
};

const models = {
  toyota: 'land-cruiser prado corolla camry rav4 hilux fortuner yaris highlander prius avalon sienna tundra tacoma hiace sequoia innova gt86 c-hr celica alphard raize echo avanza fj-cruiser previa mr2 bz4x coaster corolla-cross crown gr-corolla gr-yaris granvia land-cruiser-70 land-cruiser-fj liteace rush supra urban-cruiser veloz',
  nissan: 'patrol altima sentra maxima x-trail sunny pathfinder rogue micra x-terra navara kicks gt-r leaf 350z 370z murano versa qashqai juke quest ariya skyline magnite z urvan patrol-pickup',
  lexus: 'es rx lx-570 lx-600 is ls gs gx-460 nx ux sc gx-550 gx-470 lbx lc lfa ct rc rz lx-470 lx-700h',
  honda: 'civic accord cr-v pilot odyssey jazz city hr-v element insight crosstour cr-z s2000 legend passport prelude ridgeline zr-v',
  hyundai: 'sonata elantra santa-fe tucson accent i20 veloster i10 creta kona veracruz venue i30 getz azera equus ioniq genesis-sedan coupe matrix ioniq-5 ioniq-6 palisade porter santa-cruz genesis-coupe staria h1 terracan',
  kia: 'sportage sorento optima rio soul niro bongo ev3 ev5 ev6 ev9 k4 cerato picanto carnival stinger telluride seltos sonet cadenza carens',
  mitsubishi: 'pajero outlander l200 pajero-sport',
  infiniti: 'qx80 qx60 qx70 qx50 q50 q60 q30 qx30 qx55 q45 g35 g37 i35 q70',
  mazda: 'mazda-3 mazda-6 cx-5',
  mercedes: 'g-class s-class e-class c-class gle glc gls cls a-class cla gla amg-gt glb maybach-s-class v-class sprinter eqs eqe eqb cle sl m-class vito glk gl-class clk r-class slk b-class cl-class eqa slc sls-amg eqc',
  bmw: 'x5 x6 x7 x3 3-series 4-series 5-series 7-series x1 1-series z4 6-series m4 x2 m5 i8 ix m2 z3 x4 i3 m3 m6 2-series 8-series i4 i5 ix1 ix2 ix3 ix5 m8 x3-m x4-m x5-m x6-m xm z8 i7',
  audi: 'a4 a6 q5 q7 a3 a5 tt q3 a8 a1 s3 a7 s4 s5 rs3 q8 r8 rs4 rs5 e-tron sq5 q2 rs6 s8 rs7 s6 s7 a6-e-tron e-tron-gt q4-e-tron q6-e-tron q8-e-tron rs-q3 rs-q8 sq7',
  porsche: 'cayenne macan panamera porsche-911 taycan boxster-cayman porsche-944 porsche-928 918-spyder porsche-968 carrera-gt',
  volkswagen: 'golf touareg teramont caddy cc beetle vento amarok eos bora arteon id-buzz id-3 id-4 id-5 scirocco phaeton id-7 id-6 sharan t-cross tayron taos t-roc transporter touran',
  ford: 'f-150 explorer mustang expedition edge focus fusion fiesta escape taurus ranger transit mondeo flex f-350 f-250 bronco bronco-sport territory everest five-hundred crown-victoria excursion gt mustang-mach-e thunderbird tourneo',
  chevrolet: 'tahoe silverado cruze spark aveo captiva traverse optra sonic trax avalanche blazer camaro colorado caprice bolt corvette epica equinox express groove impala lumina malibu',
  gmc: 'yukon sierra acadia terrain canyon envoy savana hummer-ev',
  jeep: 'wrangler grand-cherokee cherokee compass renegade liberty grand-cherokee-l grand-wagoneer commander gladiator patriot wagoneer',
  dodge: 'charger challenger durango',
  cadillac: 'escalade cts',
  tesla: 'model-3 model-y model-s model-x cybertruck',
  'range-rover': 'sport evoque velar defender discovery discovery-sport freelander',
  bentley: 'continental-gt bentayga flying-spur mulsanne arnage azure brooklands turbo-r',
  'rolls-royce': 'cullinan ghost phantom wraith dawn spectre corniche silver-seraph silver-spirit silver-spur',
  ferrari: '458-italia 488-gtb f8 roma portofino sf90 360-modena 12cilindri 296-gtb 348-tb 550-maranello 812-superfast f355 f430 f12 enzo california 599-gtb ff gtc4lusso laferrari purosangue testarossa',
  lamborghini: 'urus huracan aventador countach diablo gallardo murcielago revuelto temerario',
  maserati: 'ghibli granturismo quattroporte grancabrio grecale mc20',
  'mini-cooper': 'countryman clubman aceman convertible coupe-roadster-paceman',
  jaguar: 'f-pace xf xj f-type',
  'aston-martin': 'db11 db9 dbs rapide vantage virage',
  volvo: 'xc90 xc60 xc40 s90 s60 v90 v60',
  mg: 'hs gt zs one rx5',
  jetour: 't2 dashing',
};

// The services a brand can have a page for. "service" links back to the general page.
const combo = `
ac-repair|AC repair|car-ac-repair
engine-repair|Engine repair|engine-repair
gearbox-repair|Gearbox repair|gearbox-repair
brake-repair|Brake repair|brake-repair
brake-pad-replacement|Brake pad replacement|brake-pad-replacement
suspension-repair|Suspension repair|suspension-repair
steering-repair|Steering repair|steering-repair
electrical-repair|Electrical repair|car-electrical-repair
diagnostics|Diagnostics|car-diagnostics
battery-replacement|Battery replacement|car-battery-replacement
cooling-system-repair|Cooling system repair|cooling-system-repair
service|Service|car-service
oil-change|Oil change|oil-change
body-repair|Body repair|car-body-repair
dent-repair|Dent repair|car-dent-repair
painting|Painting|car-painting
glass-repair|Glass repair|car-glass-repair
headlight-repair|Headlight repair|car-light-repair
tyres|Tyres|tyres
rim-repair|Rim repair|rim-repair
wheel-alignment|Wheel alignment|wheel-alignment
detailing|Detailing|car-detailing
upholstery-repair|Upholstery repair|car-upholstery-repair
convertible-roof-repair|Convertible roof repair|convertible-roof-repair
infotainment-repair|Infotainment repair|infotainment-repair
key-programming|Key programming|car-key-programming
inspection|Inspection|car-inspection
ev-repair|Electric car repair|ev-repair
hybrid-car-repair|Hybrid car repair|hybrid-car-repair
spare-parts|Spare parts|car-spare-parts
dsg-gearbox-repair|DSG gearbox repair|dsg-repair
air-suspension-repair|Air suspension repair|air-suspension-repair
`;
export const comboServices = combo.trim().split('\n').map((l) => {
  const [slug, name, service] = l.split('|');
  return { slug, name, service };
});
const standard = comboServices.slice(0, 30).map((c) => c.slug);
const all = (without = '', plus = '') => [...standard.filter((s) => !without.split(' ').includes(s)), ...plus.split(' ').filter(Boolean)];

const brandServices = {
  toyota: all('convertible-roof-repair'),
  mercedes: all('brake-pad-replacement', 'air-suspension-repair'),
  volkswagen: all('ac-repair engine-repair gearbox-repair brake-pad-replacement', 'dsg-gearbox-repair'),
  tesla: all('engine-repair gearbox-repair convertible-roof-repair hybrid-car-repair'),
  ford: all('brake-pad-replacement suspension-repair steering-repair electrical-repair infotainment-repair key-programming inspection ev-repair'),
  bmw: all(),
  'range-rover': all('convertible-roof-repair ev-repair', 'air-suspension-repair'),
  audi: all('', 'dsg-gearbox-repair'),
  lexus: all('brake-repair steering-repair diagnostics battery-replacement headlight-repair'),
  'mini-cooper': 'ac-repair engine-repair gearbox-repair brake-repair brake-pad-replacement suspension-repair steering-repair electrical-repair diagnostics battery-replacement cooling-system-repair service oil-change'.split(' '),
  bentley: all('dent-repair wheel-alignment hybrid-car-repair'),
  mitsubishi: 'engine-repair gearbox-repair brake-repair electrical-repair diagnostics battery-replacement dent-repair painting glass-repair headlight-repair tyres rim-repair upholstery-repair infotainment-repair key-programming hybrid-car-repair spare-parts'.split(' '),
  'rolls-royce': all('hybrid-car-repair'),
  porsche: all(),
  lamborghini: all('hybrid-car-repair'),
  chevrolet: all('hybrid-car-repair'),
  ferrari: all('steering-repair electrical-repair diagnostics battery-replacement cooling-system-repair oil-change body-repair hybrid-car-repair'),
  maserati: all('hybrid-car-repair'),
  gmc: all('convertible-roof-repair hybrid-car-repair'),
  jeep: 'ac-repair engine-repair gearbox-repair brake-repair brake-pad-replacement suspension-repair steering-repair electrical-repair diagnostics cooling-system-repair service oil-change'.split(' '),
  nissan: all('wheel-alignment detailing convertible-roof-repair infotainment-repair key-programming inspection ev-repair hybrid-car-repair spare-parts'),
  jetour: ['service'],
  honda: 'ac-repair engine-repair gearbox-repair brake-repair brake-pad-replacement suspension-repair steering-repair electrical-repair diagnostics battery-replacement cooling-system-repair service oil-change'.split(' '),
};

const comboBySlug = Object.fromEntries(comboServices.map((c) => [c.slug, c]));
const premium = new Set('mercedes bmw audi porsche volkswagen range-rover bentley rolls-royce ferrari lamborghini maserati mini-cooper jaguar aston-martin volvo maybach brabus mclaren'.split(' '));
const electric = new Set('tesla lucid rivian nio xpeng zeekr polestar li-auto hiphi avatr fisker'.split(' '));

export const groups = Object.entries(groupsRaw).map(([id, [name, list]]) => ({
  id, name,
  brands: list.split(' ').map((entry) => {
    const [key, label] = entry.split('=');
    const slug = key.toLowerCase();
    const brandName = (label || key).replaceAll('_', ' ');
    const path = `/brands/${slug}`;
    return {
      slug, name: brandName, path, group: name, premium: premium.has(slug), electric: electric.has(slug),
      models: (models[slug] || '').split(' ').filter(Boolean).map((m) => {
        const short = modelName(m);
        return { slug: m, name: short, full: short.startsWith(brandName) ? short : `${brandName} ${short}`, path: `${path}/${m}` };
      }),
      services: (brandServices[slug] || []).map((s) => ({ ...comboBySlug[s], path: `${path}/${s}` })),
    };
  }),
}));

export const brands = groups.flatMap((g) => g.brands);
export const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));
