import SvgTableTool from '@site/src/components/SvgRenderTool/SvgTableTool';

const CIPHER_MATRIX = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'Q'],
  ['P', 'R', 'S', 'T', 'U', 'V', 'W', 'X'],
  ['Y', 'Z', '0', '1', '2', '3', '4', '5'],
  ['6', '7', '8', '9', 'A', 'B', 'C', 'D'],
  ['E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
  ['M', 'N', 'O', 'Q', 'P', 'R', 'S', 'T'],
  ['U', 'V', 'W', 'X', 'Y', 'Z', '0', '1'],
];

const ChessCipherTool = () => {
  return (
    <SvgTableTool
      topHeaders={ ['1', '2', '3', '4', '5', '6', '7', '8']}
      leftHeaders={['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']}
      cells={CIPHER_MATRIX}
    />
  );
};

export default ChessCipherTool;
