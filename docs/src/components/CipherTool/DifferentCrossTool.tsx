import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL_W = 58;
const CELL_H = 50;
const COLS = 9;
const ROWS = 3;
const SINGLE_DIVIDERS = [3, 7];
const DOUBLE_DIVIDER = 5;
const DOUBLE_OFFSET = 4;

const DEFAULT_ALPHABET = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'CH',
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

export default function DifferentCrossTool({
  alphabet = DEFAULT_ALPHABET,
}: CrossToolProps) {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const letters =
    alphabet.length === DEFAULT_ALPHABET.length ? alphabet : DEFAULT_ALPHABET;
  const width = COLS * CELL_W;
  const height = ROWS * CELL_H;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 620 }}
      role="img"
      aria-label={
        isCzech ? 'Mřížka křížové šifry' : 'Different cross cipher grid'
      }
    >
      <g stroke="currentColor" strokeWidth={TOOL_STROKE}>
        {Array.from({ length: ROWS - 1 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={(i + 1) * CELL_H}
            x2={width}
            y2={(i + 1) * CELL_H}
          />
        ))}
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
          x1={DOUBLE_DIVIDER * CELL_W - DOUBLE_OFFSET}
          y1={0}
          x2={DOUBLE_DIVIDER * CELL_W - DOUBLE_OFFSET}
          y2={height}
        />
        <line
          x1={DOUBLE_DIVIDER * CELL_W + DOUBLE_OFFSET}
          y1={0}
          x2={DOUBLE_DIVIDER * CELL_W + DOUBLE_OFFSET}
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
            fontSize={TOOL_FONT.md}
          >
            {letter}
          </text>
        );
      })}
    </svg>
  );
}
