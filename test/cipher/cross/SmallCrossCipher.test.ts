import { describe, it, expect } from 'vitest';
import { SmallCrossCipher } from '../../../src';
import { KidscipherGlyphs } from '../../../src/font';

describe('SmallCrossCipher', () => {
  it('should support a custom 26-symbol alphabet', () => {
    const alphabet = Array.from({ length: 26 }, (_, i) => `Y${i + 1}`);
    const cipher = new SmallCrossCipher(alphabet);

    const encoded = cipher.encode('Y1Y2');
    expect(encoded).toBe(
      KidscipherGlyphs.SMALL_CROSS_A + KidscipherGlyphs.SMALL_CROSS_B,
    );
    expect(cipher.decode(encoded)).toBe('Y1Y2');
  });

  it('should reject a custom alphabet with the wrong length', () => {
    expect(() => new SmallCrossCipher(['A'])).toThrowError(/26 symbols/);
  });
});
