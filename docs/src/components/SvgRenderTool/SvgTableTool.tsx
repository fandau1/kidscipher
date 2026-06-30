const SvgTableTool = ({
  topHeaders = [],
  leftHeaders = [],
  cells = [],
  cellWidth = 50,
  cellHeight = 50,
  headerWidth = 60,
  headerHeight = 60,
}) => {
  const width = headerWidth + topHeaders.length * cellWidth;
  const height = headerHeight + leftHeaders.length * cellHeight;

  return (
    <svg width={width} height={height}>
      {/* axis lines */}
      <line
        x1={headerWidth}
        y1={0}
        x2={headerWidth}
        y2={height}
        stroke="#999"
        strokeWidth={2}
      />

      <line
        x1={0}
        y1={headerHeight}
        x2={width}
        y2={headerHeight}
        stroke="#999"
        strokeWidth={2}
      />

      {/* top headers */}
      {topHeaders.map((value, index) => (
        <text
          key={`top-${index}`}
          x={headerWidth + index * cellWidth + cellWidth / 2}
          y={headerHeight / 2}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {value}
        </text>
      ))}

      {/* left headers */}
      {leftHeaders.map((value, index) => (
        <text
          key={`left-${index}`}
          x={headerWidth / 2}
          y={headerHeight + index * cellHeight + cellHeight / 2}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {value}
        </text>
      ))}

      {/* content */}
      {cells.map((row, rowIndex) =>
        row.map((value, colIndex) => (
          <text
            key={`${rowIndex}-${colIndex}`}
            x={headerWidth + colIndex * cellWidth + cellWidth / 2}
            y={headerHeight + rowIndex * cellHeight + cellHeight / 2}
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {value}
          </text>
        )),
      )}
    </svg>
  );
};

export default SvgTableTool;