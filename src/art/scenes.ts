import { bn, C, clamp, fbm, hash, Px } from './engine.ts';
import { PERSON, PERSON_KEY, PERSON_SIT, PUP, PUP_KEY, PUP_SIT } from './sprites.ts';

/*
 * One day out with the dog. Each part of the page is a stretch of the hike.
 *   intro     dawn at Purdue's Bell Tower
 *   work      the Bay Area, West Lafayette and New York in one panorama
 *   projects  sunset on a ridge that is a price chart, one flag per hackathon win
 *   writing   night, one constellation per article
 */
export const ROWS = 88;
const GROUND = 60;

export type SceneId = 'intro' | 'work' | 'projects' | 'writing';
export const SCENES: SceneId[] = ['intro', 'work', 'projects', 'writing'];

/** What the page is pointing at, so the drawing can answer. */
export type Focus = { place?: 'bay' | 'purdue' | 'nyc'; flags?: number; post?: number };

export type Scene = { base: Px; tick: (px: Px, t: number, focus: Focus) => void };

/** Ground dissolves into loose dots, then paper. */
function fade(px: Px, from = GROUND + 5) {
  for (let y = from; y < px.h; y++) {
    const keep = (1 - (y - from) / (px.h - from)) ** 1.5;
    for (let x = 0; x < px.w; x++) if (bn(x, y, 5) >= keep * 0.95) px.d[y * px.w + x] = 0;
  }
}

function ground(px: Px, top: (x: number) => number, shades: number[], k: number, light = 0.5) {
  px.skyMode = 0;
  for (let x = 0; x < px.w; x++) {
    const y0 = Math.round(top(x));
    for (let y = y0; y < px.h; y++) {
      const depth = y - y0;
      const n = fbm(x / 26, y / 5, k) + (light - 0.5) - depth * 0.012;
      const v = clamp(((1 - n) * 1.7 - 0.36) * shades.length + (bn(x, y, k) - 0.5) * 1.5, 0, shades.length - 1);
      px.set(x, y, shades[Math.round(v)]);
    }
  }
}

/** Tall grass and flowers along the front edge, where Sheero walks. */
function meadow(px: Px) {
  for (let x = 0; x < px.w; x++) {
    const top = px.h - 9 + Math.round(fbm(x / 17, 1, 7) * 3);
    for (let y = top; y < px.h; y++) px.set(x, y, bn(x, y, 4) < 0.45 + (y - top) * 0.08 ? C.pine : C.leaf);
    if (hash(x, 1, 5) > 0.66) px.rect(x, top - 1 - Math.floor(hash(x, 2, 5) * 3), 1, 4, C.pine);
    if (hash(x, 4, 5) > 0.965) {
      px.rect(x, top - 3, 1, 3, C.pine);
      px.rect(x - 1, top - 4, 3, 1, C.blush);
      px.set(x, top - 5, C.blush);
      px.set(x, top - 4, C.butter);
    }
  }
}

function tree(px: Px, x: number, y: number, r: number, tones: number[], k: number) {
  const h = Math.round(r * 1.5);
  px.rect(x, y - h, 2, h, C.plum);
  px.set(x - 1, y - 1, C.plum);
  px.line(x, y - h * 0.6, x - r * 0.6, y - h - 1, C.plum);
  px.line(x + 1, y - h * 0.7, x + r * 0.7, y - h - 2, C.plum);
  for (let i = 0; i < 9; i++) {
    const a = hash(i, k, 1) * 6.28;
    const q = Math.sqrt(hash(i, k, 2)) * r * 0.75;
    const cx = x + 1 + Math.cos(a) * q * 1.35;
    const cy = y - h - r * 0.45 + Math.sin(a) * q * 0.7;
    const cr = r * (0.34 + hash(i, k, 3) * 0.2);
    px.disc(cx, cy, cr, tones[1], 0.96, k);
    px.disc(cx + cr * 0.3, cy + cr * 0.45, cr * 0.75, tones[2], 0.5, k + 1);
    px.disc(cx - cr * 0.3, cy - cr * 0.4, cr * 0.65, tones[0], 0.55, k + 2);
  }
}

function pineTree(px: Px, x: number, y: number, h: number, dark: number, light: number) {
  for (let j = 0; j < h; j++) {
    const half = Math.floor((j % 4) * 0.55 + (j / h) * h * 0.24);
    for (let i = -half; i <= half; i++) px.set(x + i, y - h + j, i < 0 && bn(x + i, y + j) < 0.55 ? light : dark);
  }
  px.rect(x, y, 1, 2, C.plum);
}

function bands(px: Px, list: { c: number; y: number; r: number; p: number; k: number }[]) {
  px.skyMode = 1;
  for (const b of list)
    for (let y = Math.max(0, Math.floor(b.y - b.r)); y < b.y + b.r; y++)
      for (let x = 0; x < px.w; x++) {
        const q = 1 - Math.abs(y - b.y) / b.r;
        const n = fbm(x / 46, y / 4.5, b.k);
        px.dot(x, y, b.c, clamp((n - 0.36) * 2.6) * q * b.p, b.k);
      }
}

function walkers(px: Px, x: number, y: number, t: number, moving = true) {
  const f = moving ? Math.floor(t * 3) % 2 : 1;
  px.sprite(PERSON[f], PERSON_KEY, x, y - 14);
  px.sprite(PUP[moving ? Math.floor(t * 5) % 2 : 1], PUP_KEY, x + 12, y - 6);
}

const mountainWalk = (w: number) => Math.round(w * (w < 220 ? 0.27 : 0.42));

/* ---------- intro ---------- */
function intro(w: number): Scene {
  const px = new Px(w, ROWS);
  const sun = { x: Math.round(w * 0.2), y: 34 };
  const tower = Math.round(w * 0.7);
  bands(px, [
    { c: C.petal, y: 22, r: 34, p: 1, k: 3 },
    { c: C.blush, y: 34, r: 24, p: 0.85, k: 7 },
    { c: C.mist, y: 10, r: 16, p: 0.55, k: 11 },
  ]);
  px.glow(sun.x, sun.y, 84, C.butter, 1, 2, 1.6);
  px.disc(sun.x, sun.y, 17, C.butter);
  px.disc(sun.x + 2, sun.y + 5, 13, C.amber, 0.4, 4);

  const far = (x: number) => 47 - fbm(x / 60, 1, 21) * 13;
  ground(px, far, [C.mist, C.sage, C.sage], 22, 0.55);
  const mid = (x: number) => 57 - fbm(x / 44, 2, 31) * 9;
  ground(px, mid, [C.sage, C.leaf, C.leaf, C.pine], 32, 0.62);
  for (let x = 4; x < w; x += 7)
    if (hash(x, 1, 9) > 0.45 && Math.abs(x - tower) > 46)
      pineTree(px, x, Math.round(mid(x)) + 2, 6 + Math.floor(hash(x, 2, 9) * 7), C.pine, C.leaf);

  hall(px, tower - 42, 58);
  hall(px, tower + 14, 58);
  bellTower(px, tower, 60);
  tree(px, tower - 18, 61, 12, [C.petal, C.blush, C.rose], 41);
  tree(px, tower + 25, 62, 14, [C.petal, C.blush, C.rose], 43);
  if (w > 300) {
    tree(px, tower - 54, 61, 13, [C.sage, C.leaf, C.pine], 45);
    tree(px, tower + 58, 61, 12, [C.sage, C.leaf, C.pine], 47);
    tree(px, Math.round(w * 0.06), 62, 15, [C.petal, C.blush, C.rose], 49);
  }
  if (w > 620) {
    tree(px, Math.round(w * 0.36), 61, 11, [C.petal, C.blush, C.rose], 51);
    tree(px, Math.round(w * 0.93), 62, 15, [C.petal, C.blush, C.rose], 53);
  }
  ground(px, x => 61 - fbm(x / 70, 3, 61) * 3, [C.sage, C.leaf, C.leaf, C.pine], 62, 0.52);
  // The path from the tower down to the reader.
  for (let y = 60; y < ROWS; y++) {
    const q = (y - 60) / 28;
    const cx = tower - q * q * w * 0.16;
    for (let x = cx - 2 - q * 15; x < cx + 2 + q * 15; x++) px.dot(x, y, C.petal, 0.88, 6);
  }
  for (let i = 0; i < w / 5; i++) px.set(hash(i, 3, 8) * w, 63 + hash(i, 4, 8) * 14, i % 3 ? C.blush : C.white);
  meadow(px);

  return {
    base: px,
    tick(p, t) {
      const x = mountainWalk(w);
      walkers(p, x, 60, t);
      // Petals come loose and drift.
      for (let i = 0; i < Math.max(8, w / 26); i++) {
        const life = (t * (0.05 + hash(i, 1, 4) * 0.05) + hash(i, 2, 4)) % 1;
        const from = i % 2 ? tower + 25 : tower - 18;
        p.set(from + (hash(i, 3, 4) - 0.7) * 30 - life * 46 + Math.sin(t + i) * 2, 34 + life * 40, i % 3 ? C.blush : C.rose);
      }
      for (let i = 0; i < 3; i++) {
        const bx = ((t * 3.2 + i * 9) % (w + 40)) - 20;
        const by = 12 + i * 3 + Math.sin(t * 0.7 + i) * 2;
        const up = Math.floor(t * 4 + i) % 2 ? 1 : 0;
        p.set(bx, by, C.pine);
        p.set(bx - 1, by - up, C.pine);
        p.set(bx + 1, by - up, C.pine);
      }
      // The bell swings.
      const s = Math.round(Math.sin(t * 2.4));
      p.rect(tower - 1 + s, 21, 3, 2, C.amber);
      p.set(tower + s, 23, C.plum);
    },
  };
}

function hall(px: Px, x: number, y: number) {
  px.rect(x, y - 11, 28, 14, C.rose);
  px.dither(x, y - 11, 28, 14, C.plum, 0.24, 3);
  px.dither(x, y - 11, 10, 14, C.blush, 0.4, 4);
  for (let i = 0; i < 5; i++) px.rect(x - 1 + i, y - 12 - i, 30 - i * 2, 1, i % 2 ? C.pine : C.dusk);
  for (let i = 0; i < 5; i++) {
    px.rect(x + 3 + i * 5, y - 8, 2, 3, C.butter);
    px.rect(x + 3 + i * 5, y - 3, 2, 3, C.plum);
  }
}

function bellTower(px: Px, x: number, y: number) {
  const brick = (bx: number, by: number, bw: number, bh: number) => {
    px.rect(bx, by, bw, bh, C.rose);
    px.dither(bx, by, Math.ceil(bw * 0.45), bh, C.blush, 0.5, 2);
    px.dither(bx + bw * 0.6, by, Math.ceil(bw * 0.4), bh, C.plum, 0.5, 7);
  };
  brick(x - 5, y - 33, 11, 34);
  px.rect(x, y - 24, 1, 23, C.plum);
  for (let j = 0; j < 4; j++) px.rect(x - 5, y - 3 - j * 7, 11, 1, C.petal);
  px.rect(x - 6, y - 1, 13, 3, C.petal);
  // Clock
  px.disc(x, y - 29, 3, C.white);
  px.set(x, y - 29, C.ink);
  px.set(x, y - 30, C.ink);
  px.set(x, y - 31, C.ink);
  px.set(x + 1, y - 29, C.ink);
  // Belfry, open on the sides
  px.rect(x - 7, y - 35, 15, 2, C.petal);
  px.rect(x - 7, y - 34, 15, 1, C.plum);
  px.rect(x - 5, y - 43, 11, 8, C.plum);
  px.rect(x - 6, y - 43, 2, 8, C.rose);
  px.rect(x + 5, y - 43, 2, 8, C.rose);
  px.set(x - 4, y - 43, C.rose);
  px.set(x + 4, y - 43, C.rose);
  px.rect(x - 7, y - 45, 15, 2, C.petal);
  for (let i = 0; i < 6; i++) {
    px.rect(x - 6 + i, y - 46 - i, 13 - i * 2, 1, C.pine);
    px.rect(x - 6 + i, y - 46 - i, 3, 1, C.dusk);
  }
  px.rect(x, y - 55, 1, 4, C.ink);
}

/* ---------- work ---------- */
function work(w: number): Scene {
  const px = new Px(w, ROWS);
  const at = { bay: Math.round(w * 0.17), purdue: Math.round(w * 0.51), nyc: Math.round(w * 0.84) };
  const lamps: { x: number; y: number; at: keyof typeof at }[] = [];
  const s = clamp(w / 370, 0.62, 1);
  bands(px, [
    { c: C.mist, y: 12, r: 20, p: 1.1, k: 71 },
    { c: C.sage, y: 24, r: 16, p: 0.6, k: 73 },
    { c: C.petal, y: 38, r: 18, p: 1, k: 75 },
  ]);
  px.glow(Math.round(w * 0.66), 12, 34, C.butter, 0.7, 3);
  px.disc(Math.round(w * 0.66), 12, 7, C.butter);

  const edgeA = w * 0.33;
  const edgeB = w * 0.68;
  // Marin hills behind the bridge, low plains in the middle.
  ground(
    px,
    x => {
      const bay = clamp(1 - x / edgeA);
      return 53 - fbm(x / 34, 4, 81) * (6 + bay * 26) + (x > edgeB ? 3 : 0);
    },
    [C.mist, C.sage, C.leaf, C.leaf],
    82,
    0.62,
  );

  // New York
  const B: [number, number, number, number, number?][] = [
    [-34, 7, 14, 0], [-27, 6, 21, 1], [-21, 8, 17, 0], [-13, 5, 26, 1], [-8, 9, 20, 0], [1, 11, 30, 1, 1],
    [12, 7, 22, 0], [19, 7, 29, 1, 2], [26, 6, 18, 0], [32, 8, 24, 1], [40, 6, 15, 0], [46, 8, 19, 1], [-41, 7, 10, 1],
  ];
  for (const [dx, bw, bh, tone, crown] of B) {
    const x = at.nyc + Math.round(dx * s);
    const ww = Math.max(4, Math.round(bw * s) + 1);
    const y = 59 - bh;
    px.rect(x, y, ww, bh + 2, tone ? C.pine : C.dusk);
    px.dither(x, y, Math.ceil(ww * 0.4), bh, tone ? C.dusk : C.sage, 0.45, 5);
    if (crown === 1) {
      const m = x + (ww >> 1);
      px.rect(m - 3, y - 4, 7, 4, C.pine);
      px.rect(m - 2, y - 8, 5, 4, C.pine);
      px.rect(m - 1, y - 11, 3, 3, C.dusk);
      px.rect(m, y - 18, 1, 7, C.ink);
    }
    if (crown === 2) {
      const m = x + (ww >> 1);
      for (let i = 0; i < 6; i++) px.rect(m - 2 + (i >> 1), y - 1 - i, 5 - (i >> 1) * 2, 1, i % 2 ? C.mist : C.dusk);
      px.rect(m, y - 12, 1, 6, C.ink);
    }
    for (let j = 2; j < bh - 1; j += 3)
      for (let i = 1; i < ww - 1; i += 2)
        if (hash(x + i, y + j, 6) > 0.35) {
          px.set(x + i, y + j, hash(x + i, y + j, 7) > 0.72 ? C.butter : C.mist);
          lamps.push({ x: x + i, y: y + j, at: 'nyc' });
        }
  }

  // Water on both coasts, fields between.
  ground(px, () => 59, [C.leaf, C.leaf, C.pine], 91, 0.6);
  for (let y = 59; y < ROWS; y++)
    for (let x = 0; x < w; x++) {
      const wob = fbm(x / 9, y / 3, 95) * 14 - 7 + (y - 59) * 1.2;
      const wet = x < edgeA - 4 + wob * 0.6 - (y - 59) * 1.6 || x > edgeB + wob * 0.6 + (y - 59) * 1.6;
      if (wet) {
        const n = fbm(x / 13, y * 0.9, 97);
        px.set(x, y, n > 0.63 ? C.white : n > 0.47 ? C.mist : bn(x, y, 8) < 0.5 ? C.dusk : C.sage);
      } else {
        // Corn rows, running to the horizon.
        const vx = (x - at.purdue) / (1 + (y - 58) * 0.16);
        const row = Math.abs(Math.round(vx / 3)) % 2;
        px.set(x, y, row ? (bn(x, y, 9) < 0.7 ? C.leaf : C.butter) : bn(x, y, 10) < 0.6 ? C.pine : C.leaf);
      }
    }

  // The bridge
  const half = Math.round(24 * s);
  const top = 22;
  const deck = 49;
  const L = at.bay - half;
  const R = at.bay + half;
  const cable = (x: number) => {
    if (x < L) return top + 1 + ((L - x) / (half * 0.9)) ** 1.1 * 26;
    if (x > R) return top + 1 + ((x - R) / (half * 0.9)) ** 1.1 * 26;
    return top + 1 + (1 - ((x - at.bay) / half) ** 2) * 23;
  };
  for (let x = L - half; x <= R + half; x++) {
    const y = Math.min(deck, Math.round(cable(x)));
    px.set(x, y, C.rose);
    if (x % 3 === 0) for (let j = y; j < deck; j++) px.dot(x, j, C.rose, 0.55, 2);
  }
  px.rect(L - half - 6, deck, half * 4 + 12, 2, C.rose);
  px.rect(L - half - 6, deck + 2, half * 4 + 12, 1, C.plum);
  for (const x of [L, R]) {
    px.rect(x - 2, top - 2, 2, 42, C.rose);
    px.rect(x + 1, top - 2, 2, 42, C.plum);
    for (let j = 0; j < 4; j++) px.rect(x - 1, top + j * 7, 3, 2, C.rose);
    px.rect(x - 3, 61, 7, 2, C.pine);
    lamps.push({ x, y: top - 3, at: 'bay' });
  }
  for (let x = L - half; x < R + half; x += 5) lamps.push({ x, y: deck - 1, at: 'bay' });

  // West Lafayette: barn, silo, and the Bell Tower small in the distance.
  const m = at.purdue;
  px.rect(m + 12, 44, 5, 16, C.mist);
  px.rect(m + 15, 44, 2, 16, C.sage);
  px.rect(m + 13, 42, 3, 2, C.dusk);
  px.rect(m - 7, 50, 17, 10, C.rose);
  px.dither(m + 2, 50, 8, 10, C.plum, 0.3, 5);
  for (let i = 0; i < 6; i++) px.rect(m - 8 + i, 49 - i, 19 - i * 2, 1, i < 5 ? C.plum : C.petal);
  px.rect(m - 2, 53, 7, 7, C.petal);
  px.line(m - 1, 54, m + 3, 59, C.rose);
  px.line(m + 3, 54, m - 1, 59, C.rose);
  px.rect(m + 1, 47, 1, 2, C.butter);
  const bt = m - 20;
  px.rect(bt - 2, 38, 5, 22, C.rose);
  px.rect(bt + 1, 38, 2, 22, C.plum);
  px.rect(bt - 3, 37, 7, 1, C.petal);
  px.rect(bt - 2, 33, 1, 4, C.rose);
  px.rect(bt + 2, 33, 1, 4, C.rose);
  px.rect(bt - 3, 32, 7, 1, C.petal);
  for (let i = 0; i < 3; i++) px.rect(bt - 2 + i, 31 - i, 5 - i * 2, 1, C.pine);
  px.disc(bt, 40, 1, C.white);
  lamps.push({ x: bt, y: 35, at: 'purdue' }, { x: m + 1, y: 47, at: 'purdue' }, { x: m + 1, y: 48, at: 'purdue' });
  for (const [dx, h] of [[-32, 9], [-28, 12], [22, 10], [27, 13], [32, 8]]) pineTree(px, m + dx, 59, h, C.pine, C.leaf);
  fade(px);

  return {
    base: px,
    tick(p, t, focus) {
      const f = focus.place;
      if (f) {
        const pulse = 0.85 + Math.sin(t * 3) * 0.1;
        p.glow(at[f], 40, 58, C.butter, pulse, 9, 1.35, true);
        for (const l of lamps) if (l.at === f) p.set(l.x, l.y, C.butter);
      }
      // A ferry in New York and a sail in the bay.
      const fx = edgeB + 14 + ((t * 1.6) % Math.max(20, w * 0.3));
      p.rect(fx, 65, 11, 2, C.rose);
      p.rect(fx + 2, 63, 7, 2, C.white);
      const bx = at.bay + Math.round(Math.sin(t * 0.12) * 14);
      p.line(bx, 58, bx, 65, C.plum);
      for (let j = 0; j < 6; j++) p.rect(bx + 1, 59 + j, 1 + (j >> 1), 1, C.petal);
      p.rect(bx - 3, 66, 8, 1, C.plum);
      walkers(p, at.purdue - Math.round(Math.min(46, w * 0.12)), 74, t);
    },
  };
}

/* ---------- projects ---------- */
export const FLAGS = 9;
const CHART: [number, number][] = [
  [0, 52], [0.05, 45], [0.09, 49], [0.16, 39], [0.2, 45], [0.27, 37], [0.32, 42], [0.38, 31], [0.43, 38],
  [0.49, 29], [0.545, 35], [0.6, 24], [0.655, 32], [0.71, 22], [0.76, 28], [0.82, 17], [0.86, 23], [0.92, 12], [1, 26],
];
function projects(w: number): Scene {
  const px = new Px(w, ROWS);
  const sun = { x: Math.round(w * 0.24), y: 34 };
  bands(px, [
    { c: C.petal, y: 14, r: 24, p: 1.3, k: 101 },
    { c: C.blush, y: 26, r: 22, p: 1.25, k: 103 },
    { c: C.rose, y: 34, r: 12, p: 0.55, k: 105 },
  ]);
  px.glow(sun.x, sun.y, 90, C.butter, 1, 2, 1.7);
  px.disc(sun.x, sun.y, 15, C.rose);
  px.disc(sun.x, sun.y - 3, 14, C.blush, 0.45, 3);

  const line = (x: number) => {
    const q = clamp(x / w);
    let i = 0;
    while (i < CHART.length - 2 && CHART[i + 1][0] < q) i++;
    const [x0, y0] = CHART[i];
    const [x1, y1] = CHART[i + 1];
    const mid = Math.sin(clamp((q - x0) / (x1 - x0)) * Math.PI);
    return y0 + ((y1 - y0) * (q - x0)) / (x1 - x0) + (fbm(x / 7, 1, 111) - 0.5) * 5 * mid;
  };
  px.skyMode = 0;
  for (let x = 0; x < w; x++) {
    const y0 = Math.round(line(x));
    const falling = line(x + 2) > line(x - 2);
    for (let y = y0; y < 64; y++) {
      const d = (y - y0) / 26;
      const n = fbm(x / 8 + y / 11, y / 9, 113);
      const sx = x - (y - y0) * 0.55 + (n - 0.5) * 9;
      const lit = line(sx + 3) > line(sx - 3) ? 0.1 : 0.6;
      const v = n * 0.7 + bn(x, y, 11) * 0.5 - d * 0.3;
      px.set(x, y, v < 1 - lit - 0.28 ? C.pine : v < 1.02 - lit ? C.dusk : v < 1.18 - lit ? C.sage : C.blush);
    }
    px.set(x, y0, C.plum);
    if (!falling) px.set(x, y0 + 1, C.petal);
  }

  // Low hills, planted with candlesticks: wick, body, wick. Green closed up.
  const hill = (x: number) => 59 - fbm(x / 40, 6, 121) * 6;
  ground(px, hill, [C.leaf, C.pine, C.pine, C.ink], 122, 0.5);
  let level = 0.35;
  for (let x = 6; x < w - 4; x += 9) {
    const open = level;
    level = clamp(level + (hash(x, 1, 13) - 0.44) * 1.1, 0.05, 1);
    const y = Math.round(hill(x)) + 2;
    const up = level >= open;
    const a = Math.round(3 + Math.min(open, level) * 9);
    const b = a + 4 + Math.round(Math.abs(level - open) * 20);
    px.rect(x, y - b - 3 - Math.floor(hash(x, 2, 13) * 4), 1, b + 6, up ? C.ink : C.plum);
    px.rect(x - 2, y - b, 5, b - a, up ? C.leaf : C.rose);
    px.dither(x - 2, y - b, 2, b - a, up ? C.sage : C.blush, 0.6, 4);
    px.dither(x + 1, y - b, 2, b - a, up ? C.pine : C.plum, 0.45, 5);
  }
  ground(px, x => 61 - fbm(x / 60, 7, 131) * 3, [C.leaf, C.pine, C.pine, C.ink], 132, 0.55);
  fade(px);

  const peaks = CHART.filter((_, i) => i % 2 === 1).map(([q]) => {
    let best = Math.round(q * w);
    for (let x = best - 5; x <= best + 5; x++) if (line(x) < line(best)) best = x;
    return { x: best, y: Math.round(line(best)) };
  });
  return {
    base: px,
    tick(p, t, focus) {
      peaks.forEach((k, i) => {
        // Flags named by the page wave from the top of the climb down.
        const lit = (focus.flags ?? 0) > FLAGS - 1 - i;
        const h = lit ? 11 : 8;
        p.rect(k.x, k.y - h, 1, h, C.ink);
        const wave = Math.floor(t * (lit ? 7 : 3) + i * 1.7) % 2;
        for (let c = 1; c < 7; c++) {
          const dy = (c + wave * 2) % 4 > 1 ? 1 : 0;
          p.rect(k.x + c, k.y - h + dy, 1, c < 5 ? 4 : 2, lit ? (c % 2 ? C.butter : C.amber) : C.rose);
        }
        if (lit) p.glow(k.x + 3, k.y - h + 2, 13, C.butter, 0.8, 6, 1, true);
      });
      const x = mountainWalk(w);
      walkers(p, x, 70, t);
      for (let i = 0; i < 2; i++) {
        const bx = w - (((t * 2.4 + i * 14) % (w + 40)) - 20);
        const up = Math.floor(t * 3 + i) % 2 ? 1 : 0;
        const by = 9 + i * 4;
        p.set(bx, by, C.plum);
        p.set(bx - 1, by - up, C.plum);
        p.set(bx + 1, by - up, C.plum);
      }
    },
  };
}

/* ---------- writing ---------- */
/**
 * One constellation per article, in the order of POSTS. Points are cells.
 * `x` is where its middle sits across the sky (0 to 1), `y` its top row.
 */
export const CONSTELLATIONS: { x: number; y: number; stars: [number, number][]; lines: [number, number][] }[] = [
  {
    // A key, for "Your address is your key".
    x: 0.5,
    y: 17,
    stars: [[4, 0], [11, 1], [15, 7], [11, 13], [4, 14], [0, 7], [27, 7], [38, 7], [48, 7], [38, 14], [48, 13]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [6, 7], [7, 8], [7, 9], [8, 10]],
  },
];
function writing(w: number): Scene {
  const px = new Px(w, ROWS);
  px.skyMode = 1;
  for (let y = 0; y < 62; y++)
    for (let x = 0; x < w; x++) {
      const n = fbm(x / 40, y / 7, 141) - 0.5;
      const q = y / 60 + n * 0.22;
      const r = bn(x, y, 12);
      const milky = clamp(0.5 - Math.abs(y - 8 - x * 0.04 - n * 26) / 26) * fbm(x / 9, y / 7, 143);
      px.set(x, y, r < (q - 0.4) * 1.7 ? (bn(x, y, 14) < (q - 0.62) * 2.4 ? (r < 0.3 ? C.rose : C.blush) : C.dusk) : r < milky ? C.dusk : C.night);
    }
  const twinkles: [number, number, number][] = [];
  for (let i = 0; i < w * 0.42; i++) {
    const x = Math.floor(hash(i, 1, 15) * w);
    const y = Math.floor(hash(i, 2, 15) ** 1.5 * 44);
    // Leave a quiet patch of sky around each constellation.
    if (CONSTELLATIONS.some(k => Math.abs(x - w * k.x) < 32 && y > k.y - 7 && y < k.y + 19)) continue;
    px.set(x, y, hash(i, 3, 15) > 0.7 ? C.butter : C.mist);
    if (hash(i, 4, 15) > 0.8) twinkles.push([x, y, i]);
  }
  ground(px, x => 54 - fbm(x / 50, 8, 151) * 14, [C.dusk, C.pine, C.pine], 152, 0.4);
  const hill = (x: number) => 60 - Math.max(0, 1 - Math.abs(x / w - 0.8) * 5) * 7 - fbm(x / 40, 9, 161) * 3;
  for (let x = 3; x < w; x += 6)
    if (hash(x, 5, 17) > 0.35 && Math.abs(x / w - 0.8) > 0.12)
      pineTree(px, x, Math.round(hill(x)) + 2, 8 + Math.floor(hash(x, 6, 17) * 9), C.ink, C.pine);
  ground(px, hill, [C.pine, C.ink, C.ink, C.night], 162, 0.45);

  // Tent, lit from inside.
  const tent = Math.round(w * 0.2);
  px.glow(tent, 56, 26, C.amber, 0.5, 7, 1.3);
  for (let j = 0; j < 14; j++) {
    px.rect(tent - j, 48 + j, j * 2 + 1, 1, C.rose);
    px.dither(tent, 48 + j, j + 1, 1, C.plum, 0.4, 3);
    if (j > 3) px.rect(tent - ((j - 3) >> 1), 48 + j, ((j - 3) >> 1) * 2 + 1, 1, C.butter);
  }
  px.line(tent, 48, tent, 45, C.ink);
  px.glow(tent, 63, 20, C.butter, 0.5, 8, 2.4);
  fade(px);

  const seat = Math.round(w * 0.8);
  return {
    base: px,
    tick(p, t, focus) {
      for (const [x, y, i] of twinkles) {
        const s = Math.sin(t * (0.8 + (i % 5) * 0.3) + i);
        if (s > 0.6) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.set(x + a, y + b, C.sage);
        else if (s < -0.7) p.set(x, y, C.dusk);
      }
      CONSTELLATIONS.forEach((k, n) => {
        const lit = focus.post === n;
        const ox = Math.round(w * k.x - Math.max(...k.stars.map(s => s[0])) / 2);
        const ky = k.y;
        for (const [a, b] of k.lines) {
          const [x0, y0] = k.stars[a];
          const [x1, y1] = k.stars[b];
          const len = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
          for (let i = 1; i < len; i++)
            if (lit || i % 2) p.set(Math.round(ox + x0 + ((x1 - x0) * i) / len), Math.round(ky + y0 + ((y1 - y0) * i) / len), lit ? C.butter : C.sage);
        }
        k.stars.forEach(([x, y], i) => {
          const big = lit || Math.sin(t * 1.5 + i * 2) > -0.4;
          p.set(ox + x, ky + y, C.white);
          if (big) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) p.set(ox + x + a, ky + y + b, C.butter);
        });
      });
      const y = Math.round(hill(seat));
      p.sprite(PERSON_SIT, PERSON_KEY, seat - 5, y - 8);
      p.sprite(PUP_SIT, PUP_KEY, seat + 6, y - 6);
      // A shooting star now and then.
      const m = t % 11;
      if (m < 0.7) for (let i = 0; i < 7; i++) p.set(w * 0.62 + m * 50 - i, 5 + m * 16 - i * 0.35, i < 3 ? C.white : C.sage);
    },
  };
}

const PAINT: Record<SceneId, (w: number) => Scene> = { intro, work, projects, writing };
export const paintScene = (id: SceneId, w: number) => PAINT[id](w);
