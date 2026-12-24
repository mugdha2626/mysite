/*
 * A leafy branch drawn from a curve. Leaves alternate sides, shrink toward the
 * tip and cycle through `tones`. Everything is rounded so server and
 * client render the same markup.
 */
type Pt = [number, number];

const LEAF = 'M0 0C5 -9 17 -11 28 -1C18 8 7 8 0 0Z';
const r = (n: number) => Math.round(n * 10) / 10;

function at([a, b, c, d]: [Pt, Pt, Pt, Pt], t: number) {
  const u = 1 - t;
  const p = (i: 0 | 1) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i];
  const v = (i: 0 | 1) => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]);
  return { x: p(0), y: p(1), angle: (Math.atan2(v(1), v(0)) * 180) / Math.PI };
}

export default function Branch({
  curve,
  viewBox,
  leaves = 12,
  size = 1,
  spread = 46,
  stem = 1.6,
  className,
  tones,
}: {
  curve: [Pt, Pt, Pt, Pt];
  viewBox: string;
  leaves?: number;
  size?: number;
  spread?: number;
  stem?: number;
  className?: string;
  tones: string[];
}) {
  const [a, b, c, d] = curve;
  return (
    <svg className={className} viewBox={viewBox} fill="none" aria-hidden focusable="false">
      <path
        d={`M${a}C${b} ${c} ${d}`}
        stroke="var(--leaf-stem)"
        strokeWidth={stem}
        strokeLinecap="round"
      />
      {Array.from({ length: leaves }, (_, i) => {
        const last = i === leaves - 1;
        const t = 0.1 + (0.9 * i) / (leaves - 1);
        const p = at(curve, t);
        const side = i % 2 ? 1 : -1;
        const tilt = last ? 0 : side * (spread + ((i * 7) % 12) - 6);
        const s = size * (1.15 - 0.55 * t) * (0.92 + ((i * 5) % 4) * 0.06);
        return (
          <g
            key={i}
            transform={`translate(${r(p.x)} ${r(p.y)}) rotate(${r(p.angle + tilt)}) scale(${r(s * 10) / 10})`}>
            <path d={LEAF} fill={tones[i % tones.length]} />
            <path d="M2 0Q14 -3 25 -1" stroke="var(--leaf-vein)" strokeWidth=".7" />
          </g>
        );
      })}
    </svg>
  );
}
