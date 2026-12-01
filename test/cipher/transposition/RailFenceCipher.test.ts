import { describe, it, expect } from 'vitest';
import { RailFenceCipher } from '../../../src';

describe('RailFenceCipher', () => {
  it('should encode the Wikipedia example (spaces and punctuation ignored)', () => {
    const cipher = new RailFenceCipher(3);

    expect(cipher.encode('WE ARE DISCOVERED. RUN AT ONCE.')).toBe(
      'WECRUOERDSOEERNTNEAIVDAC',
    );
  });

  it('should decode the Wikipedia example', () => {
    const cipher = new RailFenceCipher(3);

    expect(cipher.decode('WECRUOERDSOEERNTNEAIVDAC')).toBe(
      'WEAREDISCOVEREDRUNATONCE',
    );
  });

  it('should drop spaces', () => {
    const cipher = new RailFenceCipher(3);

    const encoded = cipher.encode('HELLO WORLD');

    expect(encoded).not.toContain(' ');
    expect(cipher.decode(encoded)).toBe('HELLOWORLD');
  });

  it('should apply the output casing', () => {
    const cipher = new RailFenceCipher(3);

    expect(
      cipher.encode('hello', undefined, { output: { casing: 'upper' } }),
    ).toBe('HOELL');
  });

  it('should be an identity with a single rail', () => {
    const cipher = new RailFenceCipher(1);

    expect(cipher.encode('HELLO')).toBe('HELLO');
    expect(cipher.decode('HELLO')).toBe('HELLO');
  });

  it('should reject an invalid rail count', () => {
    expect(() => new RailFenceCipher(0)).toThrowError(/positive integer/i);
    expect(() => new RailFenceCipher(2.5)).toThrowError(/positive integer/i);
  });
});
