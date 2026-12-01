import { TOOL_FONT, TOOL_STROKE, TOOL_SVG_STYLE } from './toolStyle';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const BODY = { w: 240, h: 496, rx: 18 };
const SCREEN = { x: 30, y: 30, w: 180, h: 96, rx: 4 };

const KEY_W = 54;
const KEY_H = 54;
const GAP_X = 15;
const GAP_Y = 16;
const PAD_X = 24;
const PAD_Y = 196;

// T9 keypad: key 1 is a space, 2-9 carry the letters, 0 / * / # are unused.
const KEYS: { digit: string; letters: string }[] = [
  { digit: '1', letters: 'space' },
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
  { digit: '*', letters: '' },
  { digit: '0', letters: '' },
  { digit: '#', letters: '' },
];

export default function MobileCipherTool() {
  const { i18n } = useDocusaurusContext();
  const isCzech = i18n.currentLocale === 'cs';

  return (
    <svg
      viewBox={`0 0 ${BODY.w} ${BODY.h}`}
      width="100%"
      style={{ ...TOOL_SVG_STYLE, maxWidth: 260 }}
      role="img"
      aria-label={
        isCzech
          ? 'Klávesnice tlačítkového telefonu'
          : 'Mobile (T9) feature phone keypad'
      }
    >
      {/* Phone body */}
      <rect
        x={1.5}
        y={1.5}
        width={BODY.w - 3}
        height={BODY.h - 3}
        rx={BODY.rx}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />

      {/* Earpiece */}
      <line
        x1={100}
        y1={16}
        x2={140}
        y2={16}
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
        strokeLinecap="round"
      />

      {/* Screen */}
      <rect
        x={SCREEN.x}
        y={SCREEN.y}
        width={SCREEN.w}
        height={SCREEN.h}
        rx={SCREEN.rx}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />

      {/* Soft keys + navigation */}
      <rect
        x={24}
        y={142}
        width={58}
        height={26}
        rx={6}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />
      <rect
        x={158}
        y={142}
        width={58}
        height={26}
        rx={6}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />
      <rect
        x={92}
        y={138}
        width={56}
        height={34}
        rx={8}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />
      <circle
        cx={120}
        cy={155}
        r={6}
        fill="none"
        stroke="currentColor"
        strokeWidth={TOOL_STROKE}
      />

      {/* Keypad */}
      {KEYS.map((key, index) => {
        const col = index % 3;
        const row = Math.floor(index / 3);
        const x = PAD_X + col * (KEY_W + GAP_X);
        const y = PAD_Y + row * (KEY_H + GAP_Y);
        const centerX = x + KEY_W / 2;

        return (
          <g key={key.digit}>
            <rect
              x={x}
              y={y}
              width={KEY_W}
              height={KEY_H}
              rx={9}
              fill="none"
              stroke="currentColor"
              strokeWidth={TOOL_STROKE}
            />
            <text
              x={centerX}
              y={y + KEY_H / 2 - 8}
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              fontFamily="inherit"
              fontSize={TOOL_FONT.md}
              fontWeight={700}
            >
              {key.digit}
            </text>
            {key.letters && (
              <text
                x={centerX}
                y={y + KEY_H / 2 + 12}
                textAnchor="middle"
                dominantBaseline="central"
                fill="currentColor"
                fontFamily="inherit"
                fontSize={key.letters === 'space' ? TOOL_FONT.xs : TOOL_FONT.sm}
              >
                {key.letters}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
