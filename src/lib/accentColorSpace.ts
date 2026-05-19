/** Hex / HSV helpers for the custom accent picker (no external deps). */

export function normalizeHex(input: string | null | undefined): string | null {
  if (input == null) return null;
  let s = String(input).trim();
  if (!s) return null;
  if (s.startsWith("#")) s = s.slice(1);
  if (s.length === 3) {
    s = s
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  return `#${s.toLowerCase()}`;
}

export function hexToRgbTriplet(hex: string): string {
  const n = normalizeHex(hex);
  if (!n) return "168 85 247";
  const r = parseInt(n.slice(1, 3), 16);
  const g = parseInt(n.slice(3, 5), 16);
  const b = parseInt(n.slice(5, 7), 16);
  return `${r} ${g} ${b}`;
}

function toHex2(n: number): string {
  return Math.max(0, Math.min(255, Math.round(n)))
    .toString(16)
    .padStart(2, "0");
}

export function hsvToHex(h: number, s: number, v: number): string {
  const H = ((h % 360) + 360) % 360;
  const S = Math.max(0, Math.min(100, s)) / 100;
  const V = Math.max(0, Math.min(100, v)) / 100;
  const C = V * S;
  const X = C * (1 - Math.abs(((H / 60) % 2) - 1));
  const m = V - C;
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (H < 60) {
    r1 = C;
    g1 = X;
    b1 = 0;
  } else if (H < 120) {
    r1 = X;
    g1 = C;
    b1 = 0;
  } else if (H < 180) {
    r1 = 0;
    g1 = C;
    b1 = X;
  } else if (H < 240) {
    r1 = 0;
    g1 = X;
    b1 = C;
  } else if (H < 300) {
    r1 = X;
    g1 = 0;
    b1 = C;
  } else {
    r1 = C;
    g1 = 0;
    b1 = X;
  }
  const r = (r1 + m) * 255;
  const g = (g1 + m) * 255;
  const b = (b1 + m) * 255;
  return `#${toHex2(r)}${toHex2(g)}${toHex2(b)}`;
}

export function rgbToHsv(r: number, g: number, b: number): {
  h: number;
  s: number;
  v: number;
} {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const d = max - min;
  const v = max;
  const s = max === 0 ? 0 : d / max;
  let h = 0;
  if (d !== 0) {
    switch (max) {
      case R:
        h = ((G - B) / d + (G < B ? 6 : 0)) / 6;
        break;
      case G:
        h = ((B - R) / d + 2) / 6;
        break;
      default:
        h = ((R - G) / d + 4) / 6;
        break;
    }
  }
  return { h: h * 360, s: s * 100, v: v * 100 };
}

export function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const n = normalizeHex(hex);
  if (!n) return { h: 270, s: 72, v: 97 };
  const r = parseInt(n.slice(1, 3), 16);
  const g = parseInt(n.slice(3, 5), 16);
  const b = parseInt(n.slice(5, 7), 16);
  return rgbToHsv(r, g, b);
}

export function rgbTripletStringToHsv(rgb: string): {
  h: number;
  s: number;
  v: number;
} {
  const parts = rgb.trim().split(/\s+/).map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return { h: 270, s: 72, v: 97 };
  }
  return rgbToHsv(parts[0], parts[1], parts[2]);
}
