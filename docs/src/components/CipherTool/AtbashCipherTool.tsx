import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL_W = 32;
const ROW_H = 40;

const PLAIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const CIPHER = [...PLAIN].reverse();

export default function AtbashCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const width = PLAIN.length * CELL_W;
  const height = 2 * ROW_H;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 860 }}
      role="img"
      aria-label={
        isCzech
          ? 'Převod podle obrácené abecedy'
          : 'Atbash cipher alphabet mapping'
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
      {PLAIN.map((letter, i) => (
        <text
          key={`plain-${letter}`}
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
      {CIPHER.map((letter, i) => (
        <text
          key={`cipher-${letter}`}
          x={i * CELL_W + CELL_W / 2}
          y={ROW_H + ROW_H / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fill="currentColor"
          fontFamily="inherit"
          fontSize={TOOL_FONT.md}
        >
          {letter}
        </text>
      ))}
    </svg>
  );
}
