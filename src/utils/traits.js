// src/utils/traits.js
// Deterministic RNG based on a string seed -> stable traits per (name+prediction+account)
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

function mulberry32(a) {
  return function () {
    let t = (a += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
const between = (rng, min, max) => Math.floor(min + rng() * (max - min + 1));

export function buildTraits({ name, prediction, account }) {
  const seedStr = `${name}::${prediction}::${account || ''}`.trim();
  const seed = cyrb53(seedStr);
  const rng = mulberry32(seed);

  // Rarity (weighted)
  const r = rng();
  const rarity = r < 0.55 ? 'Common' : r < 0.85 ? 'Rare' : r < 0.97 ? 'Epic' : 'Legendary';

  const confidence = between(rng, 60, 99); // %
  const elements = ['Cosmic', 'Quantum', 'Plasma', 'Nebula', 'Void', 'Aurora', 'Tech'];
  const element = pick(rng, elements);

  const constellations = ['Orion', 'Lyra', 'Draco', 'Phoenix', 'Vela', 'Hydra', 'Perseus'];
  const constellation = `${pick(rng, constellations)}-${between(rng, 1, 999)}`;

  const energy = between(rng, 1200, 9999);

  // Try to read year from prediction (YYYY or YYYY-MM-DD); fallback to 2025–2049
  let epoch = (prediction.match(/\b(20\d{2})\b/) || [])[1];
  if (!epoch) epoch = between(rng, 2025, 2049);

  const quotes = [
    'The stars whisper: Prosperity.',
    'Calibrate destiny. Align vectors.',
    'Signals from the Monad horizon.',
    'Entropy bends to intent.',
    'Future anchored. Path unknown.'
  ];
  const quote = pick(rng, quotes);

  return {
    seed,
    rarity,
    confidence,
    element,
    constellation,
    energy,
    epoch: String(epoch),
    quote
  };
}