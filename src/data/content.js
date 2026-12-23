// Text shared by the repeating screens. {placeholders} become the car or service name.
import { site } from './site.js';
import { lower } from '../lib/text.js';

export const symptoms = [
  { name: 'A new noise', hint: 'Squeal, grind, knock or hum', cause: 'A squeal while braking usually means worn pads. A knock over bumps points to the suspension.', links: ['brake-repair', 'suspension-repair'] },
  { name: 'A warning light', hint: 'Engine, battery or brake light', cause: 'A steady light needs a scan soon. A flashing engine light or a red brake or oil light means stop the car safely and call.', links: ['check-engine-light-diagnosis', 'car-electrical-repair'] },
  { name: 'AC not cold', hint: 'Weak, warm or smelly air', cause: 'Low gas from a slow leak, a blocked cabin filter or a dirty condenser are the usual causes.', links: ['car-ac-repair', 'car-ac-leak-repair'] },
  { name: 'Hard to start', hint: 'Slow cranking or clicking', cause: 'Clicking often means a weak battery. Normal cranking with no start points to fuel or ignition.', links: ['car-battery-replacement', 'car-not-starting'] },
  { name: 'Pulling or shaking', hint: 'Steering wander or vibration', cause: 'Alignment, tyre balance and worn steering joints are checked first.', links: ['wheel-alignment', 'steering-repair'] },
  { name: 'Running hot', hint: 'Gauge rising or coolant low', cause: 'Stop, switch the engine off and let it cool. Never open a hot radiator cap.', links: ['cooling-system-repair', 'engine-overheating-repair'] },
  { name: 'Service is due', hint: 'Oil change or scheduled service', cause: 'Check the handbook for the mileage, then choose a minor or major service.', links: ['minor-service', 'major-service'] },
  { name: 'Buying a used car', hint: 'Want it checked first', cause: 'Book the inspection before you pay a deposit.', links: ['pre-purchase-inspection', 'car-inspection'] },
];

// Points on the car drawing: x and y are positions in the drawing.
export const carParts = [
  { id: 'engine', name: 'Engine and oil', x: 170, y: 142, checks: ['Oil level and leaks', 'Belts and hoses', 'Stored fault codes'], service: 'engine-repair' },
  { id: 'cooling', name: 'Cooling', x: 62, y: 194, checks: ['Coolant level', 'Radiator and fan', 'Water pump'], service: 'cooling-system-repair' },
  { id: 'ac', name: 'Air conditioning', x: 385, y: 104, checks: ['Air temperature at the vents', 'Gas pressure', 'Cabin filter'], service: 'car-ac-repair' },
  { id: 'brakes', name: 'Brakes', x: 200, y: 222, checks: ['Pad and disc thickness', 'Brake fluid', 'Handbrake'], service: 'brake-repair' },
  { id: 'suspension', name: 'Suspension', x: 738, y: 148, checks: ['Shock absorbers', 'Bushes and joints', 'Steering play'], service: 'suspension-repair' },
  { id: 'electrical', name: 'Battery', x: 262, y: 168, checks: ['Battery health', 'Charging rate', 'Lights'], service: 'car-electrical-repair' },
  { id: 'tyres', name: 'Tyres', x: 738, y: 222, checks: ['Tread and age', 'Pressure', 'Wear pattern'], service: 'tyres' },
];

// Parts that wear faster in a hot, dusty climate. Shape matches Faults: [name, text, service slug].
export const heatWear = [
  ['Engine oil and coolant', 'Heat breaks oil down faster and pushes cooling systems harder in traffic.', 'car-service'],
  ['Air conditioning', 'The compressor and condenser work hardest exactly when it is hottest outside.', 'car-ac-repair'],
  ['Brakes', 'Hot roads and heavy traffic braking wear pads faster than in cooler climates.', 'brake-repair'],
  ['Battery', 'High under-bonnet temperatures shorten battery life more than cold ever does.', 'car-battery-replacement'],
  ['Tyres', 'Hot tarmac raises pressure and speeds up tread wear, especially on older tyres.', 'tyres'],
];

export const partOptions = [
  ['Genuine parts', 'From the brand that made the car. The highest cost, with an exact fit.'],
  ['Quality aftermarket', 'From an established parts maker. Usually lower cost, with its own warranty.'],
  ['Your choice, in writing', 'Where both exist we price them side by side, and the choice is yours before we fit anything.'],
];

export const promise = [
  ['Price in writing', 'Every job gets a written price before we start. Nothing is fitted without your yes.'],
  ['You approve every extra', 'If we find something else once the car is open, we stop, show you, and write a new price.'],
  ['Old parts shown on request', 'Ask to see the parts we replace. You choose between genuine and quality aftermarket parts where both exist.'],
];

export const steps = [
  ['Tell us what you noticed', 'Send the make, model, year and what the car is doing.'],
  ['We inspect the car', 'A road test, measurements and a fault scan where needed.'],
  ['You get a written price', 'Parts and labour are listed line by line.'],
  ['You approve the work', 'Nothing is fitted before you say yes.'],
  ['We repair and road test', 'You get the car back with a record of the work.'],
];

export const serviceSchedule = [
  ['10,000 km', 'Engine oil and filter, tyre rotation, fluid check'],
  ['20,000 km', 'Air and cabin filters, brake check'],
  ['40,000 km', 'Brake fluid, spark plug check, alignment'],
  ['60,000 km', 'Gearbox oil, coolant, belts and hoses'],
];

export const electricSchedule = [
  ['10,000 km', 'Tyre rotation, brake check, battery health scan'],
  ['20,000 km', 'Cabin filter, alignment, AC check'],
  ['40,000 km', 'Brake fluid, suspension joints'],
  ['60,000 km', 'Coolant check, charge port and cable inspection'],
];

// Generic enough to use for a brand or a model.
export const usedCarChecklist = [
  'Service history that matches the mileage',
  'Fault codes, including any that were recently cleared',
  'Accident repair, uneven panel gaps and fresh paint',
  'Leaks, tyre age and suspension wear on a lift',
];

// "Us" is what the site already states elsewhere. "Often"/"Usually"/"Varies" for the dealer column, since we cannot speak for a named dealer.
export const dealerComparison = [
  ['Appointment', 'Not usually needed', 'Often required'],
  ['Price before work starts', 'Written price, every job', 'Varies by dealer'],
  ['Parts', 'Genuine or aftermarket, your choice', 'Usually genuine only'],
  ['Who you speak to', 'The technician working on your car', 'Varies by dealer'],
];

const commonFaults = [
  ['Weak AC in traffic', 'Often a slow gas leak or a cooling fan that no longer runs at full speed.', 'car-ac-repair'],
  ['Knock over speed bumps', 'Worn bushes, ball joints or shock absorbers.', 'suspension-repair'],
  ['Temperature climbing at idle', 'Radiator, fan, thermostat or water pump. Stop the car if the gauge reaches red.', 'cooling-system-repair'],
  ['Late or rough gear changes', 'Old fluid is checked first, then the control unit and sensors.', 'gearbox-repair'],
];
const electricFaults = [
  ['Slower charging than usual', 'Charger, cable, charge port and battery temperature are tested in turn.', 'ev-charging-fault-diagnosis'],
  ['Less range', 'A battery health test shows whether it is the battery, the tyres or the heat.', 'ev-battery-diagnosis'],
  ['Knock over speed bumps', 'Worn arms and bushes are common on heavy electric cars.', 'suspension-repair'],
  ['Weak AC', 'The AC also cools the battery, so have it checked early.', 'ev-thermal-management'],
];
export const faultsFor = (brand) => (brand.electric ? electricFaults : commonFaults);

const always = [
  ['Do I need an appointment?', 'No, but booking ahead helps us plan parts and lift time.'],
  ['Will I get a price before any work?', 'Yes. You receive a written price with parts and labour listed, and work starts after you approve it.'],
];
export const generalFaqs = [
  ...always,
  ['What does a car service include?', 'A minor service covers oil, filter and a basic check. A major service adds filters and other items due at that mileage.'],
  ['Can I drive with the engine light on?', 'If it is steady and the car drives normally, have it scanned soon. If it flashes, stop when it is safe and call.'],
  ['Which cars do you repair?', 'Japanese, Korean, German, American, British, European and Chinese cars, including hybrid and electric models.'],
];
export const carFaqs = (name) => [
  [`How much does ${name} repair cost?`, `It depends on the job, the engine and the parts you choose. Use the estimator for a guide price, then we confirm it after an inspection.`],
  [`How often should I service a ${name} in ${site.city}?`, 'Follow the handbook schedule for severe conditions, because heat, dust and traffic wear parts faster.'],
  ['Do you use genuine parts?', 'You choose. Where both exist, we price genuine and quality aftermarket parts side by side.'],
  ...always,
];
export const serviceFaqs = (name) => [
  [`How much does ${lower(name)} cost?`, 'The price depends on your car and the parts needed. You get a written price after the inspection.'],
  [`How long does ${lower(name)} take?`, 'We tell you the time before starting. It depends on the car and whether parts are in stock.'],
  ['Can I keep driving until then?', 'Not if you see a red warning light, smell burning or feel the brakes change. Stop safely and call.'],
  ...always,
];

// Text for one exact page. Add a path here to replace the shared text on that page only.
// An admin dashboard would save to this same shape.
export const overrides = {
  '/brands/toyota/land-cruiser': {
    type: 'suv',
    intro: 'Desert driving, towing and long summers are hard on a Land Cruiser. We check the cooling, suspension and four-wheel drive together, because one often affects the others.',
    faults: [
      ['Running hot on sand', 'Sand and dust block the radiator, so it is cleaned and pressure tested before parts are replaced.', 'cooling-system-repair'],
      ['Knock from the front', 'Lower arms, bushes and ball joints take the load off-road.', 'suspension-repair'],
      ['Four-wheel drive not engaging', 'The transfer case, actuator and wiring are checked in that order.', 'transfer-case-repair'],
    ],
  },
};
