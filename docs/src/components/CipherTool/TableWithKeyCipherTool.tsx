import SvgTableTool from '@site/src/components/SvgRenderTool/SvgTableTool';

const CIPHER_MATRIX = [
  ['A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'J'],
  ['K', 'L', 'M', 'N', 'O'],
  ['P', 'R', 'S', 'T', 'U'],
  ['V', 'W', 'X', 'Y', 'Z'],
];

const TableWithKeyCipherTool = ({ headers = ['0', '1', '2', '8', '6'] }) => {
  return (
    <SvgTableTool
      topHeaders={headers}
      leftHeaders={['H', 'O', 'M', 'E', 'R']}
      cells={CIPHER_MATRIX}
    />
  );
};

export default TableWithKeyCipherTool;