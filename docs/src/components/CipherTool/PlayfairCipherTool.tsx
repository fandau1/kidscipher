import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL = 60;

type PlayfairCipherToolProps = {
  /** 5x5 key square (rows of letters). */
  square: string[][];
};

export default function PlayfairCipherTool({
  square,
}: PlayfairCipherToolProps) {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const rows = square.length;
  const cols = square[0]?.length ?? 0;
  const width = cols * CELL;
  const height = rows * CELL;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 340 }}
      role="img"
      aria-label={
        isCzech ? 'Klíčový čtverec Playfairovy šifry' : 'Playfair key square'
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
      {square.map((row, r) =>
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
