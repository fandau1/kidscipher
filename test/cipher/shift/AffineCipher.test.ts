import { describe, it, expect } from 'vitest';
import { AffineCipher, AtbashCipher, ShiftAlphabetCipher } from '../../../src';

describe('AffineCipher', () => {
  it('should encode with the (a = 5, b = 8) key', () => {
    const cipher = new AffineCipher(5, 8);

    expect(cipher.encode('AFFINE CIPHER')).toBe('IHHWVC SWFRCP');
  });

  it('should decode back to the original text', () => {
    const cipher = new AffineCipher(5, 8);

    expect(cipher.decode('IHHWVC SWFRCP')).toBe('AFFINE CIPHER');
  });

  it('should reject an a that is not coprime with the alphabet length', () => {
    expect(() => new AffineCipher(2, 0)).toThrowError(/coprime/i);
  });

  it('should match the shift cipher when a = 1', () => {
    const affine = new AffineCipher(1, 3);

    expect(affine.encode('HELLO')).toBe(new ShiftAlphabetCipher(3).encode('HELLO'));
  });

  it('should match the atbash cipher when a = -1', () => {
    const affine = new AffineCipher(-1, 25);

    expect(affine.encode('HELLO')).toBe(new AtbashCipher().encode('HELLO'));
  });

  it('should support a custom alphabet', () => {
    const alphabet = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
    const cipher = new AffineCipher(3, 1, alphabet);

    expect(cipher.encode('ABCDE')).toBe('BEHAD');
    expect(cipher.decode('BEHAD')).toBe('ABCDE');
  });
});
