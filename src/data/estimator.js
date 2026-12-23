// Sample prices in AED for a sedan. Car types multiply them. Replace with real prices.
export const carTypes = [
  { id: 'small', name: 'Small car', note: 'Hatchback or compact', rate: 0.9 },
  { id: 'sedan', name: 'Sedan', note: 'Family saloon', rate: 1 },
  { id: 'suv', name: 'SUV or 4WD', note: 'Large family or off-road', rate: 1.25 },
  { id: 'luxury', name: 'European or luxury', note: 'German or premium make', rate: 1.7 },
];

export const jobGroups = [
  { id: 'service', name: 'Service', jobs: [['oil', 'Oil and filter change', 'Engine oil and a new filter', 200, 400], ['minor', 'Minor service', 'Oil, filter and a check of fluids and wear parts', 350, 600], ['major', 'Major service', 'Minor service plus air and cabin filters', 800, 1300]] },
  { id: 'brakes', name: 'Brakes', jobs: [['pads', 'Brake pads', 'One axle', 250, 600], ['discs', 'Brake discs', 'One axle', 550, 1100], ['fluid', 'Brake fluid change', 'Old fluid replaced and air removed', 150, 280]] },
  { id: 'ac', name: 'AC', jobs: [['gas', 'AC gas refill', 'Leak check and refill', 200, 380], ['leak', 'AC leak repair', 'Find and seal one leak', 250, 750], ['compressor', 'AC compressor', 'Supply and fit', 1200, 2800]] },
  { id: 'diagnostics', name: 'Diagnostics', jobs: [['scan', 'Fault code scan', 'Read and explain stored codes', 100, 250], ['noise', 'Noise or vibration check', 'Road test and lift inspection', 150, 300]] },
  { id: 'suspension', name: 'Suspension', jobs: [['shocks', 'Shock absorbers', 'One axle', 400, 1200], ['arm', 'Control arm', 'One side', 350, 900], ['align', 'Wheel alignment', 'Four wheels', 120, 220]] },
  { id: 'electrical', name: 'Electrical', jobs: [['battery', 'New battery', 'Supply, fit and test', 300, 700], ['alternator', 'Alternator repair', 'Test and repair', 300, 900], ['starter', 'Starter motor repair', 'Test and repair', 300, 850]] },
  { id: 'inspection', name: 'Inspection', jobs: [['buying', 'Pre-purchase inspection', 'Full check before you buy', 250, 450], ['trip', 'Pre-trip check', 'Fluids, tyres, brakes and battery', 100, 200]] },
].map((g) => ({ ...g, jobs: g.jobs.map(([id, name, note, low, high]) => ({ id, name, note, low, high })) }));

export const makes = 'Toyota,Nissan,Honda,Hyundai,Kia,Mitsubishi,Mazda,Ford,Chevrolet,Jeep,Range Rover,Mercedes Benz,BMW,Audi,Volkswagen,Porsche,Lexus,Infiniti'.split(',');
const round = (n) => Math.round(n / 10) * 10;
export const priceFor = (job, typeId) => {
  const { rate } = carTypes.find((t) => t.id === typeId);
  return [round(job.low * rate), round(job.high * rate)];
};

// Which estimator tab opens first on each service category page.
export const groupForCategory = { 'brake-repair': 'brakes', 'car-ac-repair': 'ac', 'suspension-repair': 'suspension', 'car-electrical-repair': 'electrical', 'car-diagnostics': 'diagnostics', tyres: 'suspension' };
