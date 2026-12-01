import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const CELL = 34;
const GAP = 34;
const GROUP_W = CELL * 5;

// Fraction cipher omits the letter W. Position (1-5) is the numerator and the
// group (1-5) is the denominator.
const GROUPS: string[][] = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'J'],
  ['K', 'L', 'M', 'N', 'O'],
  ['P', 'Q', 'R', 'S', 'T'],
  ['U', 'V', 'X', 'Y', 'Z'],
];

export default function FractionCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';
  const width = GROUPS.length * GROUP_W + (GROUPS.length - 1) * GAP;
  const height = 120;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 900 }}
      role="img"
      aria-label={isCzech ? 'Tabulka zlomků' : 'Fraction cipher table'}
    >
      {GROUPS.map((group, g) => {
        const x0 = g * (GROUP_W + GAP);
        const centerX = x0 + GROUP_W / 2;

        return (
          <g key={g}>
            {group.map((letter, i) => (
              <text
                key={`letter-${i}`}
                x={x0 + i * CELL + CELL / 2}
                y={22}
                textAnchor="middle"
                dominantBaseline="central"
                fill="currentColor"
                fontFamily="inherit"
                fontSize={TOOL_FONT.md}
                fontWeight={700}
              >
                {letter}
              </text>
            ))}
            {group.map((_, i) => (
              <text
                key={`pos-${i}`}
                x={x0 + i * CELL + CELL / 2}
                y={62}
                textAnchor="middle"
                dominantBaseline="central"
                fill="currentColor"
                fontFamily="inherit"
                fontSize={TOOL_FONT.sm}
              >
                {i + 1}
              </text>
            ))}
            <line
              x1={x0}
              y1={82}
              x2={x0 + GROUP_W}
              y2={82}
              stroke="currentColor"
              strokeWidth={TOOL_STROKE}
            />
            <text
              x={centerX}
              y={106}
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              fontFamily="inherit"
              fontSize={TOOL_FONT.md}
              fontWeight={700}
            >
              {g + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
