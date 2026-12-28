import { C, Px, type Key } from './engine.ts';

/*
 * The Shih Tzu. White coat, black and brown ears and patches, plume tail.
 * Built from parts so it can walk, sit, lie down, sleep and wag.
 */
export const DOG_W = 36;
export const DOG_H = 28;

export type Pose = 'walk' | 'stand' | 'sit' | 'lie' | 'sleep' | 'happy';

const KEY: Key = {
  w: 'white',
  s: 'coat',
  b: 'brown',
  k: 'black',
  e: 'black',
  n: 'black',
  p: 'blush',
};

const HEAD = [
  '......w.w......',
  '....wwwwwww....',
  '..bbwwwwwwwbb..',
  '.bbbbwwwwwbbbb.',
  'bbkbwwwwwwwbkbb',
  'bkkweewwweewkkb',
  'bkkweewwweewkkb',
  'bkkwwwnnnwwwkkb',
  'bbkwwwwnwwwwkbb',
  '.bkwswwswwswkb.',
  '.k.wwswwwsww.k.',
  '....wwwwwww....',
  '.....wswsw.....',
];
const swap = (rows: Record<number, string>) => HEAD.map((r, i) => rows[i] ?? r);
const HEAD_SHUT = swap({ 5: 'bkkwwwwwwwwwkkb' });
const HEAD_HAPPY = swap({ 9: '.bkwsnnnnnswkb.', 10: '.k.wwspppsww.k.', 11: '....wwpppww....' });

const BODY = [
  '..wwwwwwwwwwwww..',
  '.wbbbbwwwwwwwwww.',
  'wbbbkkbbwwwwwwwww',
  'wbbkkkkbbwwwwwwww',
  'wwbbkkbbbwwwwwwww',
  'wwwbbbbwwwwwwwwww',
  'wwwwwwwwwwwwwwwww',
  'wwswwwwswwwwswwww',
  'wsswwwsswwwsswwsw',
  'wswwswswwwwswwwsw',
];
const LEGS: string[][] = [
  ['.www.w......www.w', '.ww..........ww..'],
  ['..www.......www..', '..ww........ww...'],
  ['.w.www.....w.www.', '....ww........ww.'],
  ['..www.......www..', '...ww........ww..'],
];
const TAIL = [
  ['...wwww...', '..wwwwwww.', '.wwbbbwwww', '.wbkkbwwww', '.wwkb.swww', '..ww...www', '...s...www'],
  ['.wwwww....', 'wwwwwwww..', 'wwbbbwwww.', 'wbkkbwwwww', '.wkb.swwww', '.sw....www', '.......www'],
];
const SIT = [
  '.......wwwwww....',
  '.....wwwwwwwww...',
  '...wwwbbbwwwwww..',
  '..wwbbbkkbwwwww..',
  '.wwwbbkkkbwwwww..',
  '.wwwwbbkbbwwwww..',
  'wwwwwwbbbwwwwww..',
  'wwwwswwwwwwswww..',
  'wwwsswwwwwsswww..',
  'wwsswwwswwswwww..',
  '.wswwwwsswwwswww.',
  '..wwwwww..www.www',
];
const LIE = [
  '....wwwwwwwwwww...',
  '..wwbbbbwwwwwwwww.',
  '.wwbbkkbbwwwwwwwww',
  'wwbbkkkkbbwwwwwwww',
  'wwwbbkkbbbwwwwwwww',
  'wwswwbbwwwwswwwwww',
  'wsswwwsswwsswwswww',
];
const TAIL_LOW = ['..ww.', '.wwww', 'wwbbw', 'wbkkw', 'wwbw.', '.ww..'];

export function drawDog(pose: Pose, f: number, blink = false): Px {
  const px = new Px(DOG_W, DOG_H);
  const base = DOG_H - 1; // the ground row; feet sit on base - 1
  const head = pose === 'sleep' || blink ? HEAD_SHUT : pose === 'happy' ? HEAD_HAPPY : HEAD;
  if (pose === 'walk' || pose === 'stand' || pose === 'happy') {
    const step = pose === 'walk' ? f % 4 : 1;
    const bob = pose === 'walk' && step % 2 === 0 ? 1 : 0;
    const hop = pose === 'happy' ? [0, 2, 3, 2][f % 4] : 0;
    const y = base - 12 - hop;
    px.sprite(LEGS[step], KEY, 5, y + 10);
    px.sprite(BODY, KEY, 5, y + bob);
    px.sprite(TAIL[pose === 'stand' ? 0 : f % 2], KEY, 1, y - 6 + bob);
    px.sprite(head, KEY, 18, y - 9 + bob);
  } else if (pose === 'sit') {
    px.sprite(TAIL_LOW, KEY, 2 - (f % 2), base - 7 - (f % 2));
    px.sprite(SIT, KEY, 5, base - 12);
    px.sprite(head, KEY, 9, base - 23);
  } else {
    const breathe = pose === 'sleep' ? f % 2 : 0;
    px.sprite(TAIL_LOW, KEY, 1, base - 6);
    px.sprite(breathe ? LIE.slice(0, 6) : LIE, KEY, 4, base - 7 + breathe);
    px.sprite(head, KEY, 19, base - (pose === 'sleep' ? 13 : 15));
    if (pose === 'lie') px.sprite(['wwwwwwwwwwww', 'wwsw....wwsw'], KEY, 20, base - 2);
  }
  outline(px);
  return px;
}

/** A dark line around the coat, so a white dog reads on light paper. */
function outline(px: Px) {
  const src = px.d.slice();
  const on = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < px.w && y < px.h && src[y * px.w + x] !== 0;
  for (let y = 0; y < px.h; y++)
    for (let x = 0; x < px.w; x++)
      if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1)))
        px.d[y * px.w + x] = C.plum;
}
