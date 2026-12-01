import { describe, it, expect } from 'vitest';
import CipherTextFilter from '../../src/core/cipher-options/CipherTextFilter';

const identity = (word: string) => word;
const upper = (word: string) => word.toUpperCase();

describe('CipherTextFilter', () => {
  it('normalizes diacritics before transforming', () => {
    const result = CipherTextFilter.process(
      'Příliš žluťoučký',
      undefined,
      { input: { normalizeDiacritics: true, wordSeparator: ' ' } },
      upper,
    );

    expect(result).toBe('PRILIS ZLUTOUCKY');
  });

  it('splits words and joins them with the output separator', () => {
    const result = CipherTextFilter.process(
      'HELLO WORLD',
      undefined,
      undefined,
      identity,
    );

    expect(result).toBe('HELLO WORLD');
  });

  it('applies the output casing', () => {
    const result = CipherTextFilter.process(
      'hello world',
      { output: { casing: 'upper' } },
      undefined,
      identity,
    );

    expect(result).toBe('HELLO WORLD');
  });

  it('uses the configured input word separator', () => {
    const result = CipherTextFilter.process(
      'A///B',
      undefined,
      { input: { wordSeparator: '///' } },
      identity,
    );

    expect(result).toBe('A B');
  });

  it('passes the whole text as one word when splitWords is false', () => {
    const result = CipherTextFilter.process(
      'A B',
      undefined,
      undefined,
      (word) => `[${word}]`,
      false,
    );

    expect(result).toBe('[A B]');
  });
});
