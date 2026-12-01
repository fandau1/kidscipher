const CELL_W = 58;
const CELL_H = 50;
const COLS = 9;
const ROWS = 3;
const SINGLE_DIVIDERS = [3, 7];
const DOUBLE_DIVIDER = 5;

const DEFAULT_ALPHABET = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'CH',
  'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q',
  'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

type CrossToolProps = {
  /** Fixed-size alphabet (27 symbols), row-major order. Falls back to A–Z + CH. */
  alphabet?: string[];
};

export default function DifferentCrossTool({
  alphabet = DEFAULT_ALPHABET,
}: CrossToolProps) {
  const letters =
    alphabet.length === DEFAULT_ALPHABET.length ? alphabet : DEFAULT_ALPHABET;
  const width = COLS * CELL_W;
  const height = ROWS * CELL_H;
  const offset = 4;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ maxWidth: 620 }}
      role="img"
      aria-label="Different cross cipher grid"
    >
      <g stroke="currentColor" strokeWidth={3}>
        {Array.from({ length: ROWS - 1 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={(i + 1) * CELL_H}
            x2={width}
            y2={(i + 1) * CELL_H}
          />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth={3}>
        {SINGLE_DIVIDERS.map((c) => (
          <line
            key={`v-${c}`}
            x1={c * CELL_W}
            y1={0}
            x2={c * CELL_W}
            y2={height}
          />
        ))}
        <line
          x1={DOUBLE_DIVIDER * CELL_W - offset}
          y1={0}
          x2={DOUBLE_DIVIDER * CELL_W - offset}
          y2={height}
        />
        <line
          x1={DOUBLE_DIVIDER * CELL_W + offset}
          y1={0}
          x2={DOUBLE_DIVIDER * CELL_W + offset}
          y2={height}
        />
      </g>
      {letters.map((letter, index) => {
        const row = Math.floor(index / COLS);
        const col = index % COLS;
        return (
          <text
            key={`${row}-${col}`}
            x={col * CELL_W + CELL_W / 2}
            y={row * CELL_H + CELL_H / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            fontFamily="inherit"
            fontSize={18}
          >
            {letter}
          </text>
        );
      })}
    </svg>
  );
}