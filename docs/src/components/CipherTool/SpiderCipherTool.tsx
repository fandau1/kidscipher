import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Point = { letter: string; x: number; y: number };

const OUTER = { x: 40, y: 40, w: 520, h: 340 };
const R2 = { x: 110, y: 95, w: 380, h: 230 };
const R3 = { x: 180, y: 150, w: 240, h: 120 };
const CX = 300;
const CY = 210;

// Spider cipher omits Q and W (24 letters). Each letter labels the nearest line
// crossing but is shifted off the lines so it stays fully readable.
const LETTERS: Point[] = [
  { letter: 'A', x: 24, y: 24 },
  { letter: 'B', x: 316, y: 24 },
  { letter: 'C', x: 576, y: 24 },
  { letter: 'D', x: 94, y: 79 },
  { letter: 'E', x: 316, y: 79 },
  { letter: 'F', x: 506, y: 79 },
  { letter: 'G', x: 164, y: 134 },
  { letter: 'H', x: 316, y: 134 },
  { letter: 'I', x: 436, y: 134 },
  { letter: 'J', x: 24, y: 226 },
  { letter: 'K', x: 94, y: 226 },
  { letter: 'L', x: 164, y: 226 },
  { letter: 'M', x: 436, y: 226 },
  { letter: 'N', x: 506, y: 226 },
  { letter: 'O', x: 576, y: 226 },
  { letter: 'P', x: 164, y: 286 },
  { letter: 'R', x: 316, y: 286 },
  { letter: 'S', x: 436, y: 286 },
  { letter: 'T', x: 94, y: 341 },
  { letter: 'U', x: 316, y: 341 },
  { letter: 'V', x: 506, y: 341 },
  { letter: 'X', x: 24, y: 396 },
  { letter: 'Y', x: 316, y: 396 },
  { letter: 'Z', x: 576, y: 396 },
];

export default function SpiderCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';

  return (
    <svg
      viewBox="0 0 600 420"
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 620 }}
      role="img"
      aria-label={isCzech ? 'Pavoučí síť' : 'Spider cipher web'}
    >
      <g fill="none" stroke="currentColor" strokeWidth={TOOL_STROKE}>
        <rect x={OUTER.x} y={OUTER.y} width={OUTER.w} height={OUTER.h} />
        <rect x={R2.x} y={R2.y} width={R2.w} height={R2.h} />
        <rect x={R3.x} y={R3.y} width={R3.w} height={R3.h} />
        <line x1={CX} y1={OUTER.y} x2={CX} y2={OUTER.y + OUTER.h} />
        <line x1={OUTER.x} y1={CY} x2={OUTER.x + OUTER.w} y2={CY} />
      </g>
      {LETTERS.map((point) => (
        <text
          key={point.letter}
          x={point.x}
          y={point.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={TOOL_FONT.md}
          fontWeight={700}
        >
          {point.letter}
        </text>
      ))}
    </svg>
  );
}
