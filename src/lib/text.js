const special = {
  'c-hr': 'C-HR', 'cr-v': 'CR-V', 'hr-v': 'HR-V', 'zr-v': 'ZR-V', 'cr-z': 'CR-Z', 'cx-5': 'CX-5', 'gt-r': 'GT-R', bz4x: 'bZ4X', eos: 'Eos',
  'e-tron': 'e-tron', 'e-tron-gt': 'e-tron GT', 'a6-e-tron': 'A6 e-tron', 'q4-e-tron': 'Q4 e-tron', 'q6-e-tron': 'Q6 e-tron', 'q8-e-tron': 'Q8 e-tron',
  'id-3': 'ID.3', 'id-4': 'ID.4', 'id-5': 'ID.5', 'id-6': 'ID.6', 'id-7': 'ID.7', 'id-buzz': 'ID. Buzz', 'maybach-s-class': 'Maybach S-Class',
  'mustang-mach-e': 'Mustang Mach-E', 'coupe-roadster-paceman': 'Coupe, Roadster and Paceman', 'boxster-cayman': 'Boxster and Cayman',
  'lx-700h': 'LX 700h', '12cilindri': '12Cilindri', i35: 'I35', one: 'One', 'santa-fe': 'Santa Fe', laferrari: 'LaFerrari', gtc4lusso: 'GTC4Lusso', 't-roc': 'T-Roc', rio: 'Rio', ff: 'FF',
};
const acronyms = new Set('ac abs cvt dsg dpf egr ecu frm tpms rta srs ppf ev drl cv gps uae bmw gmc byd amg suv pcv adas'.split(' '));

// "timing-belt-replacement" -> "Timing belt replacement"
export function titleize(slug) {
  const s = slug.split('-').map((w) => (acronyms.has(w) ? w.toUpperCase() : w)).join(' ')
    .replace('apple carplay', 'Apple CarPlay').replace('by km', 'by kilometres');
  return s[0].toUpperCase() + s.slice(1);
}

// "land-cruiser" -> "Land Cruiser", "x5" -> "X5", "g-class" -> "G-Class"
export function modelName(slug) {
  if (special[slug]) return special[slug];
  const cap = (w) => {
    if (/^ix\d?$/.test(w)) return `iX${w.slice(2)}`;
    if (/^i\d+$/.test(w)) return w;
    if (w.length <= 3 || (/\d/.test(w) && w.length <= 5)) return w.toUpperCase();
    return w[0].toUpperCase() + w.slice(1);
  };
  const parts = slug.split('-').map(cap);
  if (parts[1] === 'Class' || (parts[0].length === 1 && /[A-Z]/.test(parts[0]) && parts.length === 2)) return parts.join('-');
  return parts.join(' ');
}

export const aed = (n) => `AED ${n.toLocaleString('en-US')}`;
// Lower-cases the first letter unless the word is an acronym or a name.
export const lower = (s) => (/^[A-Z][a-z]/.test(s) && !/^(Apple|Android)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
