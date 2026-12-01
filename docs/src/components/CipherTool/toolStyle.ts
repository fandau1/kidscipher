import type { CSSProperties } from 'react';

/** Shared font-size scale so all cipher tools look consistent. */
export const TOOL_FONT = {
  xs: 10,
  sm: 14,
  md: 18,
  lg: 26,
} as const;

/** Shared stroke width for every structural line in the tools. */
export const TOOL_STROKE = 2.5;

/** Center the SVG inside its container. */
export const TOOL_SVG_STYLE: CSSProperties = {
  display: 'block',
  margin: '0 auto',
};
