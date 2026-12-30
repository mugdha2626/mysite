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
  /* The nine wins: one blossom each. Then a medal for each kind of prize. */
  wreath: ['.......g..r.............r..g.......', '.......l.ppp...........ppp.l.......', '.....g.lrpbpr.........rpbprl.g.....', '.....l..gppp...........pppg..l.....', '......lgglr.............rlggl......', '......gg...g...........g...gg......', '.....rgllg...............gllgr.....', '....ppp.....................ppp....', '...rpbpr...#####...........rpbpr...', '..g.ppp...##...##...........ppp.g..', '...lgrlg..##...##..........glrgl...', '....gl....##...##............lg....', '.gl.g.lg...######..##.##...gl.g.lg.', '...lgl.........##..##.##.....lgl...', '....g..........##...###.......g....', '....r.....##..##...##.##......r....', '...ppp.....####....##.##.....ppp...', '..rpbprg...................grpbpr..', '...pppl.g.................g.lppp...', '..glrgg.l.................l.ggrlg..', '......gl...................lg......', '...g..gg...................gg..g...', '....ll.ggr..g.........g..rgg.ll....', '........ppp.lg.......gl.ppp........', '.......rpbprll...r...llrpbpr.......', '........pppgggl.ppp.lgggppp........', '.........rll.ggrpbprgg.llr.........', '.........g..ll..ppp..ll..g.........', '...........g.....r.....g...........'],
  first: ['....aaaaa....', '...aabbbaa...', '..abbbbbbba..', '.aabbbkbbbaa.', '.abbbkkbbbba.', '.abbbbkbbbba.', '.abbbbkbbbba.', '.aabbkkkbbaa.', '..abbbbbbba..', '..raabbbaar..', '..rraaaaarr..', '..rrpr.rprr..', '..rrpr.rprr..', '.rrpr...rprr.', '.rrpr...rprr.', '.r..r...r..r.'],
  second: ['....sssss....', '...ssmmmss...', '..smmmmmmms..', '.ssmmkkmmmss.', '.smmmmmkmmms.', '.smmmmkmmmms.', '.smmmkmmmmms.', '.ssmmkkkmmss.', '..smmmmmmms..', '..rssmmmssr..', '..rrsssssrr..', '..rrpr.rprr..', '..rrpr.rprr..', '.rrpr...rprr.', '.rrpr...rprr.', '.r..r...r..r.'],
  third: ['....nnnnn....', '...nnaaann...', '..naaaaaaan..', '.nnaakkaaann.', '.naaaaakaaan.', '.naaaakaaaan.', '.naaaaakaaan.', '.nnaakkaaann.', '..naaaaaaan..', '..rnnaaannr..', '..rrnnnnnrr..', '..rrpr.rprr..', '..rrpr.rprr..', '.rrpr...rprr.', '.rrpr...rprr.', '.r..r...r..r.'],
  star: ['....aaaaa....', '...aabbbaa...', '..abbbbbbba..', '.aabbbrbbbaa.', '.abbrrrrrbba.', '.abbbrrrbbba.', '.abbbrrrbbba.', '.aabrbbbrbaa.', '..abbbbbbba..', '..raabbbaar..', '..rraaaaarr..', '..rrpr.rprr..', '..rrpr.rprr..', '.rrpr...rprr.', '.rrpr...rprr.', '.r..r...r..r.'],
  pennant: ['n............', 'nggg.........', 'ngggggg......', 'nggwwgggg....', 'nggwgggggggg.', 'nggwwgggg....', 'ngggggg......', 'nggg.........', 'n............', 'n............', 'n............', 'n............'],
  coin: ['...aaaaa...', '.aabbbbbaa.', '.abbbabbba.', 'abbbaaabbba', 'abbabababba', 'abbbaaabbba', 'abbbbababba', 'abbaaaabbba', '.abbbabbba.', '.aabbbbbaa.', '...aaaaa...'],
  key: ['.bbbb..........', 'bbaabb.........', 'ba..abbbbbbbbbb', 'ba..abaaaaabaab', 'bbaabb....ba.ba', '.bbbb.....a..a.'],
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
  s: 'sage', m: 'mist', n: 'brown',
};
