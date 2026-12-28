/** Opens and closes smoothly. Closed content stays in the page but out of reach. */
export default function Fold({
  open,
  id,
  label,
  className,
  style,
  children,
}: {
  open: boolean;
  id: string;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div className={`fold ${className ?? ''}`} data-open={open || undefined} id={id} inert={!open} role="region" aria-label={label} style={style}>
      <div>{children}</div>
    </div>
  );
}
