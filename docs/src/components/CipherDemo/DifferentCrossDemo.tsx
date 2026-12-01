import { DifferentCrossCipher } from 'kidscipher';
import { Schema } from '../DynamicForm/DynamicForm';
import { withDefaultEncodeDecode } from '../DynamicForm/DefaultFormOptions';
import GenericCipherDemo from './base/GenericCipherDemo';

const DEFAULT_ALPHABET = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'CH',
  'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q',
  'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

const schema: Schema = {
  constructorOptions: {
    type: 'object',
    fields: {
      alphabet: { type: 'array', default: DEFAULT_ALPHABET },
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
    output: { letterSeparator: '', wordSeparator: '  ', casing: 'upper' },
  }),
  decode: withDefaultEncodeDecode({
    input: {
      letterSeparator: '',
      wordSeparator: '  ',
      caseSensitive: false,
      normalizeDiacritics: false,
    },
    output: { letterSeparator: '', wordSeparator: ' ', casing: 'upper' },
  }),
};

export default function DifferentCrossDemo() {
  return (
    <GenericCipherDemo
      schema={schema}
      createCipherInstance={(options) => {
        const alphabet =
          Array.isArray(options.alphabet) &&
          options.alphabet.length === DEFAULT_ALPHABET.length
            ? options.alphabet
            : undefined;
        return new DifferentCrossCipher(alphabet);
      }}
    />
  );
}