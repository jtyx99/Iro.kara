import { hexToHsl, hslToHex, hexToRgb, rgbToHex } from './colorUtils';

const HARMONY_MODES = {
  analogous: [0, 30, 60, -30, -60, 15, -15, 45, -45, 90],
  complementary: [0, 180, 30, 210, 60, 240, -30, 150, 90, 270],
  triadic: [0, 120, 240, 30, 150, 270, 60, 180, 300, 90],
  splitComplementary: [0, 150, 210, 30, 180, 240, 60, 120, 270, 90],
};

export function generateHarmony(baseHex, count = 5, mode = 'analogous') {
  const { h, s, l } = hexToHsl(baseHex);
  const rotations = HARMONY_MODES[mode] || HARMONY_MODES.analogous;
  return rotations.slice(0, count).map(deg => {
    const newH = ((h + deg) % 360 + 360) % 360;
    return hslToHex(newH, Math.max(20, Math.min(90, s)), Math.max(25, Math.min(75, l)));
  });
}

export function generateRandom(count = 5) {
  const baseH = Math.floor(Math.random() * 360);
  const baseS = 45 + Math.floor(Math.random() * 40);
  const baseL = 35 + Math.floor(Math.random() * 30);
  const rotations = HARMONY_MODES.analogous.slice(0, count);
  return rotations.map(deg => {
    const h = ((baseH + deg) % 360 + 360) % 360;
    const s = Math.max(20, Math.min(90, baseS + (Math.random() * 20 - 10)));
    const l = Math.max(25, Math.min(75, baseL + (Math.random() * 20 - 10)));
    return hslToHex(h, Math.round(s), Math.round(l));
  });
}

export function generateGradient(startHex, endHex, count) {
  if (count === 1) return [startHex];
  const s = hexToRgb(startHex);
  const e = hexToRgb(endHex);
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    return rgbToHex(
      Math.round(s.r + (e.r - s.r) * t),
      Math.round(s.g + (e.g - s.g) * t),
      Math.round(s.b + (e.b - s.b) * t),
    );
  });
}

export const HARMONY_MODE_LABELS = {
  analogous: 'Analogous',
  complementary: 'Complementary',
  triadic: 'Triadic',
  splitComplementary: 'Split Complementary',
};

export const HARMONY_MODE_DESCRIPTIONS = {
  analogous: 'Colours that sit side by side on the colour wheel. Creates a calm, cohesive look — great for backgrounds and subtle palettes.',
  complementary: 'Colours directly opposite each other on the wheel. High contrast and vibrant — ideal for bold accents and call-to-action elements.',
  triadic: 'Three colours evenly spaced around the wheel. Balanced yet colourful — works well for playful, energetic designs.',
  splitComplementary: 'A base colour plus the two colours on either side of its complement. High contrast like complementary, but softer and more versatile.',
};
