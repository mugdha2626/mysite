import { PALETTE } from '@/art/engine';
import { MARK_KEY, MARKS } from '@/art/sprites';

/** A small pixel icon as crisp SVG. '#' cells take the text color. */
export default function Mark({
  name,
  scale = 2,
  flip = false,
  className,
}: {
  name: keyof typeof MARKS;
  scale?: number;
  flip?: boolean;
  className?: string;
}) {
  const rows: string[] = MARKS[name];
  const w = Math.max(...rows.map(r => r.length));
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const ch = row[x];
      let n = 1;
      while (row[x + n] === ch) n++;
      if (ch !== '.') paths[ch] = (paths[ch] ?? '') + `M${x} ${y}h${n}v1h-${n}z`;
      x += n;
    }
  });
  return (
    <svg
      className={className}
      width={w * scale}
      height={rows.length * scale}
      viewBox={`0 0 ${w} ${rows.length}`}
      shapeRendering="crispEdges"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden>
      {Object.entries(paths).map(([ch, d]) => (
        <path key={ch} d={d} fill={ch === '#' ? 'currentColor' : PALETTE[MARK_KEY[ch]]} />
      ))}
    </svg>
  );
}
