import SvgTableTool from '@site/src/components/SvgRenderTool/SvgTableTool';

const CIPHER_MATRIX = [
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P'],
  ['Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X'],
  ['Y', 'Z', '0', '1', '2', '3', '4', '5'],
  ['6', '7', '8', '9', 'A', 'B', 'C', 'D'],
  ['E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'],
  ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],
  ['U', 'V', 'W', 'X', 'Y', 'Z', '0', '1'],
];

const ChessCipherTool = () => {
  return (
    <SvgTableTool
      topHeaders={ ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']}
      leftHeaders={['8', '7', '6', '5', '4', '3', '2', '1']}
      cells={CIPHER_MATRIX}
    />
  );
};

export default ChessCipherTool;
