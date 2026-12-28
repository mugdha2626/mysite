import type { Key } from './engine.ts';

/* Mugdha: long dark hair, pink dress, green backpack. Two walking frames. */
export const PERSON_KEY: Key = { k: 'black', s: 'skin', r: 'rose', p: 'blush', g: 'pine', l: 'leaf', o: 'plum' };
export const PERSON: string[][] = [
  [
    '..kkkk..', '.kkkkkk.', '.kkksss.', '.kkksss.', '.kkkss..', 'gkkrpr..', 'ggkrrps.', 'ggkprr.s',
    'g.krrr..', '..rprr..', '..rrrpr.', '.rrprrr.', '..s..s..', '..s...s.', '.oo...oo',
  ],
  [
    '..kkkk..', '.kkkkkk.', '.kkksss.', '.kkksss.', '.kkkss..', 'gkkrpr..', 'ggkrrps.', 'ggkprrs.',
    'g.krrr..', '..rprr..', '..rrrpr.', '..rprrr.', '...ss...', '...ss...', '...ooo..',
  ],
];
/* Seen from behind, sitting and looking up. */
export const PERSON_SIT = [
  '..kkkk..', '.kkkkkk.', '.kkkkkk.', '.kkkkkk.', '.kkkkkk.', '.rkkkkr.', '.rkkkkr.', 'sprkkrps', '.rrprrr.', 'rrrrprrr',
];

export const PUP_KEY: Key = { w: 'white', b: 'brown', k: 'black', s: 'coat' };
export const PUP: string[][] = [
  ['w......bwwb', 'ww....bbwkwb', 'wwwwwwwbwwwk', '.wbbwwwwwww.', '.wbkwwwwsw..', '.wwwwwwwww..', '.w.w..w.w...'],
  ['.w.....bwwb', 'ww....bbwkwb', 'wwwwwwwbwwwk', '.wbbwwwwwww.', '.wbkwwwwsw..', '.wwwwwwwww..', '..ww...ww...'],
];
export const PUP_SIT = ['..bwwb.', '.bbwwbb', '.bkwwkb', '..wwww.', '.wwwww.', '.wbbww.', 'wwbkwww', 'wwwwwww'];

/* Small marks used in the interface. '#' takes the text color unless keyed. */
export const MARKS = {
  github: ['..#######..', '.#########.', '##.#...#.##', '##.......##', '##.......##', '##.......##', '###.....###', '#.###.#####', '##..#.#.###', '.###...###.', '..##...##..'],
  linkedin: ['###########', '#..########', '#..########', '###########', '#..#..#..##', '#..#.....##', '#..#..#...#', '#..#..#...#', '#..#..#...#', '#..#..#...#', '###########'],
  x: ['###.....##.', '.##....##..', '.###..##...', '..##.##....', '..####.....', '...###.....', '...####....', '..##.##....', '.##..###...', '##....##...', '#.....####.'],
  mail: ['...........', '###########', '##.......##', '#.#.....#.#', '#..#...#..#', '#...#.#...#', '#....#....#', '#.........#', '#.........#', '###########', '...........'],
  down: ['#.....#', '.#...#.', '..#.#..', '...#...'],
  play: ['##......', '####....', '######..', '########', '######..', '####....', '##......'],
  out: ['..#####', '.....##', '....#.#', '...#..#', '..#...#', '.#.....', '#......'],
  sprig: ['....ll.', '..l.lg.', '.ll.g..', '.lg.g..', '..gg.ll', 'l..g.lg', 'llg.gg.', '.gggg..', 'l..g.ll', 'll.g.lg', '.lggg..', '..gg.ll', 'll..gg.', '.llg.g.', '..ggg..'],
  paw: ['..#.#..', '..#.#..', '#.....#', '#.###.#', '.#####.', '.#####.', '..#.#..'],
  heart: ['.rr.rr.', 'rprrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'],
  plus: ['..#..', '..#..', '#####', '..#..', '..#..'],
  minus: ['.....', '.....', '#####', '.....', '.....'],
  back: ['...#...', '..#....', '.######', '..#....', '...#...'],
  /* Badges for each place in the work list. */
  ellipsis: ['ggggggggggg', 'ggggggggggg', 'ggggggggggg', 'ggggggggggg', 'gwwgwwgwwgg', 'gwwgwwgwwgg', 'ggggggggggg', 'ggggggggggg', 'ggggggggggg', 'ggggggggggg', 'ggggggggggg'],
  aptos: ['...kkkkk...', '..kkkkkkk..', '.wwwwkwwww.', 'kkkkkwkkkkk', 'kkkkkkkkkkk', 'wwwkwwwwwww', 'kkkwkkkkkkk', 'kkkkkkkkkkk', '.wwwwwwkww.', '..kkkkkwk..', '...kkkkk...'],
  stax: ['.....r.....', '...rrrrr...', '.rrrrrrrrr.', '...rrrrr...', 'p....r....p', '.pp.....pp.', '...pp.pp...', 'd....p....d', '.dd.....dd.', '...dd.dd...', '.....d.....'],
  vrai: ['...........', '...........', '.ddddddddd.', 'ddddddddddd', 'dwwwdddwwwd', 'dwwwdddwwwd', 'dwwwdddwwwd', 'ddddd.ddddd', '.ddd...ddd.', '...........', '...........'],
  boiler: ['.....b.....', '...bbbbb...', '.bbbbbbbbb.', 'abbbbbbbbbk', 'aaabbbbbkkk', 'aaaaabkkkkk', 'aaaaaakkkkk', 'aaaaaakkkkk', '.aaaaakkkk.', '...aaakk...', '.....a.....'],
  innovateher: ['.pp.....pp.', 'pppprrrpppp', 'pprrrrrrrpp', 'pprkrrrkrpp', '.prrrrrrrp.', '...rrrrr...', '....rrr....', '....rrr....', '....rrr.r..', '....rrrrr..', '.....rrr...'],
  ta: ['..bbbbbbb..', '..bkkkkkkb.', '...bkk.bkkb', '...bkk.bkkb', '..bkkbbbkkb', '..bkkkkkkb.', '.bkkbbbbb..', '.bkkb......', 'bbkkbb.....', 'bkkkkb.....', 'bbbbbb.....'],
} satisfies Record<string, string[]>;

export const MARK_KEY: Key = {
  g: 'pine', w: 'white', k: 'ink', r: 'rose', p: 'blush', d: 'dusk', b: 'butter', a: 'amber', l: 'leaf',
};
