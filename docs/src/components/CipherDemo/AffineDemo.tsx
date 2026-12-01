import GenericCipherDemo from './base/GenericCipherDemo';
import { AffineCipher } from 'kidscipher';
import { withDefaultEncodeDecode } from '../DynamicForm/DefaultFormOptions';
import { Schema } from '../DynamicForm/DynamicForm';

// Only multipliers coprime with 26 produce a reversible mapping.
const VALID_A = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25];

const schema: Schema = {
  constructorOptions: {
    type: 'object',
    fields: {
      a: {
        type: 'enum',
        options: VALID_A.map(String),
        default: '5',
      },
      b: { type: 'number', min: 0, max: 25, default: 8 },
    },
    default: {},
  },
  encode: withDefaultEncodeDecode({
    input: {
      letterSeparator: '',
      wordSeparator: ' ',
      caseSensitive: false,
      normalizeDiacritics: true,
    },
    output: { letterSeparator: '', wordSeparator: ' ', casing: 'upper' },
  }),
  decode: withDefaultEncodeDecode({
    input: {
      letterSeparator: '',
      wordSeparator: ' ',
      caseSensitive: false,
      normalizeDiacritics: false,
    },
    output: { letterSeparator: '', wordSeparator: ' ', casing: 'upper' },
  }),
};

export default function AffineDemo() {
  return (
    <GenericCipherDemo
      schema={schema}
      createCipherInstance={(options) => {
        const a = Number(options.a);
        const b = Number(options.b);

        return new AffineCipher(
          VALID_A.includes(a) ? a : 5,
          Number.isInteger(b) ? b : 8,
        );
      }}
    />
  );
}
