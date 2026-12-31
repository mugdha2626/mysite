/*
 * Photos of wins, events and places, mixed together. The files are in
 * /public/life. `wide` and `phone` say where each one sits in the collage, as
 * row / column / row end / column end (see .collage in Site.module.css).
 */
export type Moment = {
  title: string;
  line: string;
  photo: string;
  /** What the photo shows, for people who can't see it. */
  alt: string;
  wide: string;
  phone: string;
  /** Which part to keep when the space is a different shape. */
  focus?: string;
};

export const LIFE: Moment[] = [
  {
    title: 'Pickleball in Austin',
    line: 'Boiler Blockchain hosted 250+ people at UBC 2026',
    photo: '/life/austin.jpg',
    alt: 'The Boiler Blockchain team in matching black shirts on a pickleball court at night.',
    wide: '1 / 1 / 55 / 3',
    phone: '1 / 1 / 46 / 3',
  },
  {
    title: 'Half marathon',
    line: 'Finished it, at Purdue',
    photo: '/life/half-marathon.jpg',
    alt: 'Mugdha holding up a half marathon medal near the finish line.',
    wide: '59 / 5 / 101 / 6',
    phone: '1 / 3 / 46 / 4',
    focus: '60% 55%',
  },
  {
    title: 'Sheero and me',
    line: 'The dog at the top of the page',
    photo: '/life/sheero.jpg',
    alt: 'Mugdha on a sofa hugging Sheero, a brown and white Shih Tzu with his tongue out.',
    wide: '1 / 5 / 59 / 6',
    phone: '166 / 3 / 208 / 4',
    focus: '45% 30%',
  },
  {
    title: 'New York',
    line: 'Boats at sunset',
    photo: '/life/new-york.jpg',
    alt: 'Sailboats on the water at sunset with tall buildings behind them.',
    wide: '1 / 4 / 53 / 5',
    phone: '46 / 1 / 96 / 2',
    focus: '75% 70%',
  },
  {
    title: 'University Blockchain Conference 2026',
    line: 'Pitching coPAYMe, 2nd place on the Gemini track',
    photo: '/life/pitch.jpg',
    alt: 'Mugdha and three teammates pitching from a podium.',
    wide: '101 / 4 / 157 / 6',
    phone: '46 / 2 / 96 / 4',
  },
  {
    title: 'San Francisco',
    line: 'While I was at Aptos Labs',
    photo: '/life/golden-gate.jpg',
    alt: 'Mugdha on a beach with the Golden Gate Bridge behind.',
    wide: '108 / 1 / 157 / 3',
    phone: '198 / 1 / 246 / 3',
    focus: '50% 75%',
  },
  {
    title: 'ETHDenver',
    line: 'Another hackathon win',
    photo: '/life/eth-denver.jpg',
    alt: 'Mugdha and two teammates next to a glowing ETHDenver sign.',
    wide: '113 / 3 / 157 / 4',
    phone: '146 / 1 / 198 / 3',
    focus: '75% 50%',
  },
  {
    title: 'El Ateneo, Buenos Aires',
    line: 'A bookstore inside an old theater',
    photo: '/life/el-ateneo.jpg',
    alt: 'Mugdha on a balcony above a bookstore in a grand old theater.',
    wide: '1 / 3 / 65 / 4',
    phone: '96 / 3 / 135 / 4',
    focus: '50% 70%',
  },
  {
    title: 'ETHGlobal New York 2026',
    line: '1st place, with Nyx',
    photo: '/life/eth-new-york.jpg',
    alt: 'Mugdha and two teammates with their arms around each other.',
    wide: '53 / 4 / 101 / 5',
    phone: '208 / 3 / 246 / 4',
    focus: '50% 60%',
  },
  {
    title: 'The Smokies',
    line: 'Hiking',
    photo: '/life/smokies.jpg',
    alt: 'Mugdha on a rocky summit taking a photo of the mountains.',
    wide: '65 / 3 / 113 / 4',
    phone: '135 / 3 / 166 / 4',
    focus: '75% 100%',
  },
  {
    title: 'Ramp Hackathon 2026',
    line: 'Finalists, with CacheApp',
    photo: '/life/ramp.jpg',
    alt: 'Mugdha and three teammates around a cardboard cutout of a man holding a Ramp card.',
    wide: '55 / 1 / 108 / 3',
    phone: '96 / 1 / 146 / 3',
  },
];
