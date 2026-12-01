import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL = 44;
const GAP = 40;
const DOT_MARGIN = 30;
const GRID_COUNT = 3;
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

export default function HebrewCrossTool({
  alphabet = DEFAULT_ALPHABET,
}: CrossToolProps) {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const letters =
    alphabet.length === DEFAULT_ALPHABET.length ? alphabet : DEFAULT_ALPHABET;
  const gridSize = 3 * CELL;
  const width = GRID_COUNT * gridSize + (GRID_COUNT - 1) * GAP;
  const height = gridSize + DOT_MARGIN;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 520 }}
      role="img"
      aria-label={isCzech ? 'Mřížka hebrejštiny' : 'Hebrew cross cipher grid'}
    >
      {Array.from({ length: GRID_COUNT }, (_, g) => {
        const x0 = g * (gridSize + GAP);
        const centerX = x0 + gridSize / 2;
        const dotY = gridSize + 16;
        const gridLetters = letters.slice(g * 9, g * 9 + 9);

        return (
          <g key={g}>
            <g stroke="currentColor" strokeWidth={TOOL_STROKE}>
              {[1, 2].map((i) => (
                <line
                  key={`v-${i}`}
                  x1={x0 + i * CELL}
                  y1={0}
                  x2={x0 + i * CELL}
                  y2={gridSize}
                />
              ))}
              {[1, 2].map((i) => (
                <line
                  key={`h-${i}`}
                  x1={x0}
                  y1={i * CELL}
                  x2={x0 + gridSize}
                  y2={i * CELL}
                />
              ))}
            </g>
            {gridLetters.map((letter, index) => {
              const r = Math.floor(index / 3);
              const c = index % 3;
              return (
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
              );
            })}
            {g === 1 && (
              <circle
                cx={centerX}
                cy={dotY}
                r={DOT_RADIUS}
                fill="currentColor"
              />
            )}
            {g === 2 && (
              <>
                <circle
                  cx={centerX - 10}
                  cy={dotY}
                  r={DOT_RADIUS}
                  fill="currentColor"
                />
                <circle
                  cx={centerX + 10}
                  cy={dotY}
                  r={DOT_RADIUS}
                  fill="currentColor"
                />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
