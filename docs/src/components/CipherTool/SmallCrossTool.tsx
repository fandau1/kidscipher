import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL = 40;
const GRID_SIZE = 3 * CELL;
const X_SIZE = 120;
const GAP = 36;
const DOT_MARGIN = 30;
const DOT_RADIUS = 5;

const DEFAULT_ALPHABET = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];

type CrossToolProps = { alphabet?: string[] };

function toRows(flat: string[]): string[][] {
  return [flat.slice(0, 3), flat.slice(3, 6), flat.slice(6, 9)];
}

function SquareGrid({ x0, grid }: { x0: number; grid: string[][] }) {
  return (
    <g>
      <g stroke="currentColor" strokeWidth={TOOL_STROKE}>
        {[1, 2].map((i) => (
          <line
            key={`v-${i}`}
            x1={x0 + i * CELL}
            y1={0}
            x2={x0 + i * CELL}
            y2={GRID_SIZE}
          />
        ))}
        {[1, 2].map((i) => (
          <line
            key={`h-${i}`}
            x1={x0}
            y1={i * CELL}
            x2={x0 + GRID_SIZE}
            y2={i * CELL}
          />
        ))}
      </g>
      {grid.map((row, r) =>
        row.map((letter, c) => (
          <text
            key={`${r}-${c}`}
            x={x0 + c * CELL + CELL / 2}
            y={r * CELL + CELL / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            fontFamily="inherit"
            fontSize={TOOL_FONT.md}
          >
            {letter}
          </text>
        )),
      )}
    </g>
  );
}

/**
 * X-shaped (rhombus) group. Letters are given clockwise starting at the top:
 * [top, right, bottom, left].
 */
function Rhombus({ x0, letters }: { x0: number; letters: string[] }) {
  const s = X_SIZE;
  const c = s / 2;
  const inset = s * 0.16;
  const [top, right, bottom, left] = letters;

  const placements = [
    { letter: top, x: c, y: inset },
    { letter: right, x: s - inset, y: c },
    { letter: bottom, x: c, y: s - inset },
    { letter: left, x: inset, y: c },
  ];

  return (
    <g>
      <g stroke="currentColor" strokeWidth={TOOL_STROKE}>
        <line x1={x0} y1={0} x2={x0 + s} y2={s} />
        <line x1={x0 + s} y1={0} x2={x0} y2={s} />
      </g>
      {placements.map((p) => (
        <text
          key={p.letter}
          x={x0 + p.x}
          y={p.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={TOOL_FONT.md}
        >
          {p.letter}
        </text>
      ))}
    </g>
  );
}

export default function SmallCrossTool({
  alphabet = DEFAULT_ALPHABET,
}: CrossToolProps) {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const letters =
    alphabet.length === DEFAULT_ALPHABET.length ? alphabet : DEFAULT_ALPHABET;

  const g1x = 0;
  const g2x = GRID_SIZE + GAP;
  const g3x = g2x + GRID_SIZE + GAP;
  const g4x = g3x + X_SIZE + GAP;
  const width = g4x + X_SIZE;
  const height = Math.max(GRID_SIZE, X_SIZE) + DOT_MARGIN;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 620 }}
      role="img"
      aria-label={
        isCzech ? 'Mřížka malého kříže' : 'Small cross / pigpen cipher grid'
      }
    >
      <SquareGrid x0={g1x} grid={toRows(letters.slice(0, 9))} />
      <SquareGrid x0={g2x} grid={toRows(letters.slice(9, 18))} />
      <Rhombus x0={g3x} letters={letters.slice(18, 22)} />
      <Rhombus x0={g4x} letters={letters.slice(22, 26)} />

      <circle
        cx={g2x + GRID_SIZE / 2}
        cy={GRID_SIZE + 16}
        r={DOT_RADIUS}
        fill="currentColor"
      />
      <circle
        cx={g4x + X_SIZE / 2}
        cy={X_SIZE + 16}
        r={DOT_RADIUS}
        fill="currentColor"
      />
    </svg>
  );
}
