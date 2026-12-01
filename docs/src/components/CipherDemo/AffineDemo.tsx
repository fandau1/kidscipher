import GenericCipherDemo from './base/GenericCipherDemo';
import { AffineCipher } from 'kidscipher';
import { withDefaultEncodeDecode } from '../DynamicForm/DefaultFormOptions';
import { Schema } from '../DynamicForm/DynamicForm';

const DEFAULT_ALPHABET = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

const schema: Schema = {
  constructorOptions: {
    type: 'object',
    fields: {
      a: { type: 'number', default: 5 },
      b: { type: 'number', default: 8 },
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
        const provided = Array.isArray(options.alphabet)
          ? options.alphabet
              .map((symbol: unknown) => String(symbol))
              .filter((symbol: string) => symbol.length > 0)
          : [];
        const alphabet = provided.length > 0 ? provided : DEFAULT_ALPHABET;
        const n = alphabet.length;

        let a = Number(options.a);
        if (!Number.isInteger(a)) a = 5;
        a = ((a % n) + n) % n;
        if (gcd(a, n) !== 1) a = 1;

        const b = Number.isInteger(Number(options.b)) ? Number(options.b) : 8;

        return new AffineCipher(a, b, alphabet);
      }}
    />
  );
}