import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL_W = 34;
const ROW_H = 40;

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function LetterNumberCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const width = LETTERS.length * CELL_W;
  const height = 2 * ROW_H;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 900 }}
      role="img"
      aria-label={
        isCzech ? 'Číselná šifra (A1Z26)' : 'Letter number (A1Z26) table'
      }
    >
      <line
        x1={0}
        y1={ROW_H}
        x2={width}
        y2={ROW_H}
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />
      {LETTERS.map((letter, i) => (
        <text
          key={`letter-${letter}`}
          x={i * CELL_W + CELL_W / 2}
          y={ROW_H / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={TOOL_FONT.md}
        >
          {letter}
        </text>
      ))}
      {LETTERS.map((_, i) => (
        <text
          key={`number-${i}`}
          x={i * CELL_W + CELL_W / 2}
          y={ROW_H + ROW_H / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={TOOL_FONT.md}
        >
          {i + 1}
        </text>
      ))}
    </svg>
  );
}
