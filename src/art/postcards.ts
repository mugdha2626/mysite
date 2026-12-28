import { drawDog } from './dog.ts';
import { bn, C, Px, type Color } from './engine.ts';
import { paintScene, type Scene, type SceneId } from './scenes.ts';
import { MARKS } from './sprites.ts';

/* Small live pictures: a corner of the big drawing, or Sheero with a letter. */
export const CARD_W = 104;
export const CARD_H = 54;

export type Place = 'tower' | 'farm' | 'bay' | 'nyc';
export type Mail = 'github' | 'linkedin' | 'x' | 'mail';
export type Art = Place | Mail;

const VIEW = 370;
const CROPS: Record<Place, { scene: SceneId; x: number; y: number; light?: 'purdue' | 'bay' | 'nyc' }> = {
  tower: { scene: 'intro', x: 207, y: 4 },
  farm: { scene: 'work', x: 138, y: 16, light: 'purdue' },
  bay: { scene: 'work', x: 11, y: 16, light: 'bay' },
  nyc: { scene: 'work', x: 260, y: 10, light: 'nyc' },
};
const SKY: Record<Mail, [Color, Color]> = {
  github: ['mist', 'sage'],
  linkedin: ['petal', 'blush'],
  x: ['mist', 'sage'],
  mail: ['petal', 'blush'],
};
const cache: Partial<Record<SceneId, Scene>> = {};

export function drawCard(art: Art, t: number): Px {
  const out = new Px(CARD_W, CARD_H);
  if (art in CROPS) {
    const crop = CROPS[art as Place];
    const scene = (cache[crop.scene] ??= paintScene(crop.scene, VIEW));
    const px = new Px(VIEW, scene.base.h);
    px.d.set(scene.base.d);
    px.sky.set(scene.base.sky);
    scene.tick(px, t, { place: crop.light });
    for (let y = 0; y < CARD_H; y++)
      for (let x = 0; x < CARD_W; x++) out.d[y * CARD_W + x] = px.get(x + crop.x, y + crop.y);
    return out;
  }
  const [a, b] = SKY[art as Mail];
  for (let y = 0; y < CARD_H; y++)
    for (let x = 0; x < CARD_W; x++) {
      const ground = y - 40;
      if (ground >= 0) out.set(x, y, bn(x, y, 2) < 0.25 + ground * 0.05 ? C.pine : C.leaf);
      else out.set(x, y, bn(x, y, 1) < y / 70 ? C[b] : C[a]);
    }
  const f = Math.floor(t * 8);
  const dog = drawDog(t < 1.1 ? 'happy' : 'sit', t < 1.1 ? f : Math.floor(t * 3));
  for (let y = 0; y < dog.h; y++) for (let x = 0; x < dog.w; x++) if (dog.d[y * dog.w + x]) out.set(x + 14, y + 17, dog.d[y * dog.w + x]);
  const lift = Math.floor(t * 2) % 2;
  out.rect(58, 14 - lift, 27, 27, C.ink);
  out.rect(59, 15 - lift, 25, 25, C.white);
  MARKS[art as Mail].forEach((row, y) =>
    [...row].forEach((c, x) => c === '#' && out.rect(61 + x * 2, 17 - lift + y * 2, 2, 2, C.ink)),
  );
  return out;
}
