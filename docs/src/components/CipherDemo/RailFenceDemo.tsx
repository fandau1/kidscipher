import GenericCipherDemo from './base/GenericCipherDemo';
import { RailFenceCipher } from 'kidscipher';
import { Schema } from '../DynamicForm/DynamicForm';

const schema: Schema = {
  constructorOptions: {
    type: 'object',
    fields: {
      rails: { type: 'number', min: 1, default: 3 },
    },
    default: {},
  },
  // Transposition has no letter/word separators; only casing and diacritics
  // normalization make sense.
  encode: {
    type: 'object',
    fields: {
      input: {
        type: 'object',
        fields: {
          normalizeDiacritics: { type: 'boolean', default: true },
        },
      },
      output: {
        type: 'object',
        fields: {
          casing: {
            type: 'enum',
            options: ['upper', 'lower', 'original'],
            default: 'upper',
          },
        },
      },
    },
  },
  decode: {
    type: 'object',
    fields: {
      input: {
        type: 'object',
        fields: {
          normalizeDiacritics: { type: 'boolean', default: false },
        },
      },
      output: {
        type: 'object',
        fields: {
          casing: {
            type: 'enum',
            options: ['upper', 'lower', 'original'],
            default: 'lower',
          },
        },
      },
    },
  },
};

export default function RailFenceDemo() {
  return (
    <GenericCipherDemo
      schema={schema}
      createCipherInstance={(options) => {
        const rails = Number(options.rails);
        return new RailFenceCipher(
          Number.isInteger(rails) && rails >= 1 ? rails : 3,
        );
      }}
    />
  );
}
