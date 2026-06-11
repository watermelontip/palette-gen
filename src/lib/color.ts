export function hexToHSL(hex: string): { h: number; s: number; l: number } {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h: number, s: number, l: number): string {
  h /= 360; s /= 100; l /= 100;
  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return '#' + [r, g, b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
}

export type HarmonyType = 'complementary' | 'analogous' | 'triadic' | 'split-complementary' | 'tetradic' | 'monochromatic';

export const harmonies: { id: HarmonyType; name: string; description: string }[] = [
  { id: 'complementary', name: '互补色', description: '色轮对面的颜色' },
  { id: 'analogous', name: '类似色', description: '色轮相邻的颜色' },
  { id: 'triadic', name: '三角色', description: '色轮等距三角' },
  { id: 'split-complementary', name: '分裂互补', description: '互补色两侧的颜色' },
  { id: 'tetradic', name: '四角色', description: '色轮等距四角' },
  { id: 'monochromatic', name: '单色系', description: '同一色相的不同明暗' },
];

export function generatePalette(hex: string, harmony: HarmonyType): string[] {
  const hsl = hexToHSL(hex);
  const { h, s, l } = hsl;

  switch (harmony) {
    case 'complementary':
      return [hex, hslToHex((h + 180) % 360, s, l)];
    case 'analogous':
      return [
        hslToHex((h - 30 + 360) % 360, s, l),
        hex,
        hslToHex((h + 30) % 360, s, l),
      ];
    case 'triadic':
      return [
        hex,
        hslToHex((h + 120) % 360, s, l),
        hslToHex((h + 240) % 360, s, l),
      ];
    case 'split-complementary':
      return [
        hex,
        hslToHex((h + 150) % 360, s, l),
        hslToHex((h + 210) % 360, s, l),
      ];
    case 'tetradic':
      return [
        hex,
        hslToHex((h + 90) % 360, s, l),
        hslToHex((h + 180) % 360, s, l),
        hslToHex((h + 270) % 360, s, l),
      ];
    case 'monochromatic':
      return [
        hslToHex(h, s, Math.max(l - 30, 10)),
        hslToHex(h, s, Math.max(l - 15, 10)),
        hex,
        hslToHex(h, s, Math.min(l + 15, 90)),
        hslToHex(h, s, Math.min(l + 30, 90)),
      ];
  }
}

export function generateTints(hex: string, count: number = 5): string[] {
  const hsl = hexToHSL(hex);
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    const l = Math.round((i / (count - 1)) * 100);
    result.push(hslToHex(hsl.h, hsl.s, l));
  }
  return result;
}