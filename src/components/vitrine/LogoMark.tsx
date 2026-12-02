/** Kantenlänge eines Logo-Quadrats im 120er-Raster des Original-Logos */
const SQUARE = 40;
/** Position der Quadrate: oben links, oben rechts, unten links, unten rechts */
const SQUARES = [
  { x: 16, y: 16 },
  { x: 64, y: 16 },
  { x: 16, y: 64 },
  { x: 64, y: 64 },
] as const;
const ELECTRIC_BLUE = "#3D5CFF";
const CYBER_TEAL = "#00D4AA";
/** Deckkraft der gedämpften Quadrate im Original-Logo */
const MUTED_OPACITY = 0.4;
/** Deckkraft nicht aktiver Quadrate, solange ein Abschnitt aktiv ist */
const DIM_OPACITY = 0.22;

interface LogoMarkProps {
  /** Index des leuchtenden Quadrats; null zeigt das Logo im Originalzustand */
  activeIndex: number | null;
  className?: string;
}

/**
 * Das 2x2-Logo von Luka Dev Studio. Auf der Startseite leuchtet das Quadrat
 * des Abschnitts, in dem man sich gerade befindet.
 */
export function LogoMark({ activeIndex, className }: LogoMarkProps) {
  const opacityFor = (index: number): number => {
    if (activeIndex === null) return index === 1 || index === 2 ? MUTED_OPACITY : 1;
    return index === activeIndex ? 1 : DIM_OPACITY;
  };

  const fillFor = (index: number): string => {
    if (activeIndex === null) return index === 3 ? CYBER_TEAL : ELECTRIC_BLUE;
    return index === activeIndex ? CYBER_TEAL : ELECTRIC_BLUE;
  };

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" rx="24" fill="#0D0D0F" />
      {SQUARES.map((square, index) => (
        <rect
          key={`${square.x}-${square.y}`}
          x={square.x}
          y={square.y}
          width={SQUARE}
          height={SQUARE}
          rx="6"
          fill={fillFor(index)}
          opacity={opacityFor(index)}
          style={{ transition: "opacity 300ms ease-out, fill 300ms ease-out" }}
        />
      ))}
    </svg>
  );
}
