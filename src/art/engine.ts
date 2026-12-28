import { BLUE_NOISE } from './noise.ts';

/*
 * A tiny pixel canvas. Every drawing on the site is a grid of palette indexes,
 * painted by code and shown at 2 CSS pixels per cell. Index 0 is the paper.
 */
export const PALETTE = {
  none: '',
  ink: '#22332d',
  pine: '#2f5d4c',
  leaf: '#6d9b76',
  sage: '#a5c4ab',
  mist: '#d3e1d5',
  rose: '#c5687a',
  blush: '#ecaeb0',
  petal: '#f8dcd8',
  butter: '#f4cf8a',
  amber: '#e0a052',
  plum: '#66394a',
  white: '#fffdfa',
  brown: '#9c6543',
  coat: '#e0d3c7',
  night: '#1e3a36',
  skin: '#b87c5e',
  dusk: '#54857d',
  black: '#2a2322',
} as const;

export type Color = keyof typeof PALETTE;
const NAMES = Object.keys(PALETTE) as Color[];
export const C = Object.fromEntries(NAMES.map((n, i) => [n, i])) as Record<Color, number>;

/** Palette as RGBA words, ready to copy into ImageData. */
export const RGBA = new Uint32Array(
  NAMES.map(n => {
    const hex = PALETTE[n];
    if (!hex) return 0;
    const v = parseInt(hex.slice(1), 16);
    return ((255 << 24) | ((v & 255) << 16) | (v & 0xff00) | (v >> 16)) >>> 0;
  }),
);

const NOISE = Uint8Array.from(atob(BLUE_NOISE), c => c.charCodeAt(0));

/** Dither threshold, 0 to 1. `k` picks an independent pattern. */
export const bn = (x: number, y: number, k = 0) =>
  (NOISE[(((y + k * 23) & 63) << 6) | ((x + k * 41) & 63)] + 0.5) / 256;

export const hash = (x: number, y = 0, k = 0) => {
  let h = (x | 0) * 374761393 + (y | 0) * 668265263 + k * 1274126177;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const smooth = (t: number) => t * t * (3 - 2 * t);

function value(x: number, y: number, k: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const a = hash(xi, yi, k) * (1 - u) + hash(xi + 1, yi, k) * u;
  const b = hash(xi, yi + 1, k) * (1 - u) + hash(xi + 1, yi + 1, k) * u;
  return a * (1 - v) + b * v;
}

/** Soft fractal noise, 0 to 1. */
export const fbm = (x: number, y: number, k = 0) =>
  value(x, y, k) * 0.55 + value(x * 2.1, y * 2.1, k + 1) * 0.3 + value(x * 4.3, y * 4.3, k + 2) * 0.15;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export type Key = Record<string, Color>;

export class Px {
  readonly w: number;
  readonly h: number;
  readonly d: Uint8Array;
  /** Marks cells that belong to the sky, so light can glow behind things. */
  readonly sky: Uint8Array;
  skyMode = 0;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.d = new Uint8Array(w * h);
    this.sky = new Uint8Array(w * h).fill(1);
  }

  set(x: number, y: number, c: number) {
    x |= 0;
    y |= 0;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = y * this.w + x;
    this.d[i] = c;
    this.sky[i] = this.skyMode;
  }
  get(x: number, y: number) {
    x |= 0;
    y |= 0;
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.d[y * this.w + x];
  }
  /** Paint only if the dither pattern allows it at this density. */
  dot(x: number, y: number, c: number, density: number, k = 0) {
    if (bn(x | 0, y | 0, k) < density) this.set(x, y, c);
  }
  rect(x: number, y: number, w: number, h: number, c: number) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
  }
  dither(x: number, y: number, w: number, h: number, c: number, density: number, k = 0) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.dot(x + i, y + j, c, density, k);
  }
  line(x0: number, y0: number, x1: number, y1: number, c: number) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) {
      this.set(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
    }
  }
  disc(cx: number, cy: number, r: number, c: number, density = 1, k = 0) {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++)
        if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + 0.6) this.dot(x, y, c, density, k);
  }
  /** Soft light that thins out with distance. */
  glow(cx: number, cy: number, r: number, c: number, strength = 1, k = 0, squash = 1, skyOnly = false) {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) {
        const q = Math.hypot(x - cx, (y - cy) * squash) / r;
        if (q >= 1 || x < 0 || y < 0 || x >= this.w || y >= this.h) continue;
        if (skyOnly && !this.sky[y * this.w + x]) continue;
        const m = this.skyMode;
        if (skyOnly) this.skyMode = 1;
        this.dot(x, y, c, (1 - q) ** 1.4 * strength, k);
        this.skyMode = m;
      }
  }
  sprite(rows: string[], key: Key, x: number, y: number, flip = false) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const row = rows[j];
      for (let i = 0; i < row.length; i++) {
        const c = key[row[flip ? row.length - 1 - i : i]];
        if (c) this.set(x + i, y + j, C[c]);
      }
    }
  }
}
