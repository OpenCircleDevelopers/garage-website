import { titleize } from '../lib/text.js';

// slug | name | sample starting price in AED (0 = on request) | short description | sub-service slugs
const raw = `
car-service|Car servicing|200|Oil, filters and scheduled checks|oil-change minor-service major-service service-schedule-by-km oil-filter-replacement air-filter-replacement cabin-filter-replacement car-service-at-home
engine-repair|Engine repair|600|Misfires, leaks, smoke and lost power|engine-oil-leak-repair engine-overheating-repair head-gasket-repair cylinder-head-repair engine-rebuild engine-replacement timing-belt-replacement timing-chain-replacement crankshaft-repair rod-bearing-replacement rear-main-seal-replacement oil-pan-gasket-replacement valve-cover-gasket-replacement pcv-valve-replacement turbocharger-repair engine-mount-replacement serpentine-belt-replacement ignition-coil-replacement spark-plug-replacement camshaft-sensor-replacement
gearbox-repair|Gearbox and drivetrain|450|Slipping, jerking and late shifts|automatic-transmission-repair cvt-repair dsg-repair clutch-replacement gearbox-oil-change drivetrain-repair differential-repair driveshaft-repair transfer-case-repair cv-axle-replacement
fuel-system-repair|Fuel and exhaust|300|Hard starts, fuel smells and loud exhausts|fuel-pump-replacement fuel-injector-cleaning fuel-injector-replacement fuel-filter-replacement fuel-tank-repair exhaust-repair exhaust-leak-repair catalytic-converter-replacement dpf-service egr-valve-service oxygen-sensor-replacement
car-ac-repair|Car AC repair|200|Warm air, weak flow, leaks and smells|car-ac-not-cooling car-ac-gas-refill car-ac-leak-repair car-ac-compressor-repair car-ac-condenser-repair car-ac-evaporator-replacement car-ac-blower-motor-repair car-ac-electrical-repair car-ac-smell-cleaning car-ac-service-at-home heater-core-replacement
cooling-system-repair|Radiator and cooling|300|Overheating, coolant leaks and fan faults|radiator-repair radiator-fan-repair coolant-flush coolant-leak-repair expansion-tank-replacement thermostat-replacement water-pump-replacement
brake-repair|Brake repair|150|Squeal, grinding, vibration or a soft pedal|brake-pad-replacement brake-disc-replacement brake-disc-skimming brake-caliper-repair brake-master-cylinder-replacement brake-fluid-change abs-repair handbrake-repair
suspension-repair|Suspension and steering|150|Knocks, pulling and heavy steering|air-suspension-repair shock-absorber-replacement strut-replacement coil-spring-replacement suspension-bushing-replacement ball-joint-replacement control-arm-replacement wheel-bearing-replacement steering-repair power-steering-repair steering-rack-repair tie-rod-replacement electric-power-steering-repair power-steering-pump-replacement power-steering-fluid-change
tyres|Tyres and wheels|50|New tyres, punctures, alignment and rims|mobile-tyre-replacement tyre-puncture-repair tyre-rotation wheel-alignment wheel-balancing tpms-sensor-replacement rim-repair rim-painting
car-electrical-repair|Electrical and battery|150|No start, flat batteries and wiring faults|car-battery-replacement car-battery-test alternator-repair starter-motor-repair car-not-starting car-wiring-repair sensor-replacement ecu-repair ecu-programming frm-module-repair power-window-repair
car-key-programming|Keys, locks and in-car tech|150|Lost keys, locks and frozen screens|key-fob-repair key-battery-replacement central-locking-repair ignition-switch-repair instrument-cluster-repair infotainment-repair apple-carplay-installation navigation-update speaker-system-repair control-button-replacement
adas-calibration|Safety systems|300|Airbags, seat belts and driver-assist sensors|camera-calibration radar-calibration parking-sensor-replacement airbag-repair srs-diagnosis seat-belt-replacement
car-light-repair|Car lights|100|Dim, cloudy or dead lights|headlight-replacement headlight-restoration bulb-replacement brake-light-replacement drl-repair tail-light-repair
car-glass-repair|Car glass|100|Chips, cracks and leaking seals|windshield-replacement windshield-chip-repair windshield-seal-repair rear-windshield-replacement side-window-replacement
car-body-repair|Body repair|250|Dents, accident damage, doors and rust|car-accident-repair car-dent-repair paintless-dent-removal door-ding-removal hail-dent-repair bumper-repair fender-repair car-door-repair door-handle-replacement door-seal-replacement side-mirror-repair trunk-repair grille-replacement emblem-replacement chassis-repair car-rustproofing flooded-car-repair sunroof-repair sunroof-leak-repair convertible-roof-repair
car-painting|Car painting|300|Scratches, single panels or a full respray|full-car-paint panel-painting bumper-painting paint-color-matching scratch-repair brake-caliper-painting
car-detailing|Detailing and protection|150|Wash, polish, coatings, film and tint|car-wash car-polishing interior-detailing paint-correction paint-protection ceramic-coating graphene-coating paint-protection-film interior-ppf window-tinting car-wrapping
car-interior-repair|Car interior repair|400|Seats, headliners, dashboards and trim|car-seat-repair leather-seat-repair fabric-seat-repair car-upholstery-repair headliner-repair dashboard-repair interior-trim-repair cup-holder-replacement
car-diagnostics|Diagnostics and inspections|100|Finding the fault, or checking before you buy|check-engine-light-diagnosis car-noise-diagnosis car-vibration-diagnosis car-inspection pre-purchase-inspection pre-trip-inspection rta-car-passing
ev-repair|Hybrid and electric cars|250|Battery health, charging and hybrid faults|hybrid-car-repair hybrid-battery-diagnosis hybrid-battery-replacement hybrid-system-diagnosis ev-battery-diagnosis ev-charging-fault-diagnosis ev-drive-unit-repair ev-thermal-management
car-recovery|Recovery and mobile help|150|Breakdowns, flat batteries and on-site help|roadside-assistance car-jump-start mobile-car-repair
german-car-repair|Specialist repair|0|Repair by country of origin, plus parts|japanese-car-repair american-car-repair chinese-car-repair car-spare-parts car-modification
`;

export const categories = raw.trim().split('\n').map((line) => {
  const [slug, name, from, summary, subs] = line.split('|');
  return { slug, name, from: Number(from), summary, path: `/services/${slug}`, subs: subs.split(' ') };
});

export const services = categories.flatMap((c) => [
  { slug: c.slug, name: c.name, summary: c.summary, from: c.from, path: c.path, category: c, isCategory: true },
  ...c.subs.map((slug) => ({
    slug, name: titleize(slug), summary: `Part of ${c.name.toLowerCase()}`, from: c.from, path: `/services/${slug}`, category: c, isCategory: false,
  })),
]);
// Turns brand services into items for ServiceTiles.
export const toTiles = (list) => list.map((s) => {
  const general = serviceBySlug[s.service || s.slug];
  return { name: s.name, path: s.path, from: general.from, category: general.category.slug };
});
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

// Columns in the Services menu.
export const serviceMenu = {
  'Engine and servicing': ['car-service', 'engine-repair', 'gearbox-repair', 'fuel-system-repair', 'cooling-system-repair'],
  'Electrical and AC': ['car-ac-repair', 'car-electrical-repair', 'car-battery-replacement', 'ev-repair', 'car-diagnostics'],
  'Brakes, tyres and body': ['brake-repair', 'suspension-repair', 'tyres', 'wheel-alignment', 'car-body-repair', 'car-painting'],
  'Specialist and mobile': ['german-car-repair', 'mobile-car-repair', 'rta-car-passing', 'pre-purchase-inspection', 'car-recovery'],
};
