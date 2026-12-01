import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL = 64;

// Chinese cipher uses a 5x5 grid and omits the letter Q.
const MATRIX: string[][] = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'J'],
  ['K', 'L', 'M', 'N', 'O'],
  ['P', 'R', 'S', 'T', 'U'],
  ['V', 'W', 'X', 'Y', 'Z'],
];

export default function ChineseCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const rows = MATRIX.length;
  const cols = MATRIX[0].length;
  const width = cols * CELL;
  const height = rows * CELL;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 380 }}
      role="img"
      aria-label={
        isCzech ? 'Tabulka čínštiny 5 × 5' : 'Chinese cipher 5x5 table'
      }
    >
      <g stroke="currentColor" strokeWidth={TOOL_STROKE}>
        {Array.from({ length: cols - 1 }, (_, i) => (
          <line
            key={`v-${i}`}
            x1={(i + 1) * CELL}
            y1={0}
            x2={(i + 1) * CELL}
            y2={height}
          />
        ))}
        {Array.from({ length: rows - 1 }, (_, i) => (
          <line
            key={`h-${i}`}
            x1={0}
            y1={(i + 1) * CELL}
            x2={width}
            y2={(i + 1) * CELL}
          />
        ))}
      </g>
      {MATRIX.map((row, r) =>
        row.map((letter, c) => (
          <text
            key={`${r}-${c}`}
            x={c * CELL + CELL / 2}
            y={r * CELL + CELL / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            fontFamily="inherit"
            fontSize={TOOL_FONT.lg}
            fontWeight={700}
          >
            {letter}
          </text>
        )),
      )}
    </svg>
  );
}
