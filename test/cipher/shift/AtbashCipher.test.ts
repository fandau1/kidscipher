import { describe, it, expect } from 'vitest';
import { AtbashCipher } from '../../../src';

describe('AtbashCipher', () => {
  it('should mirror each letter with its alphabet counterpart', () => {
    const cipher = new AtbashCipher();

    expect(cipher.encode('ABCXYZ')).toBe('ZYXCBA');
  });

  it('should decode back to the original text', () => {
    const cipher = new AtbashCipher();

    expect(cipher.decode('SVOOL DLIOW')).toBe('HELLO WORLD');
  });

  it('should be its own inverse', () => {
    const cipher = new AtbashCipher();

    expect(cipher.decode(cipher.encode('HELLO WORLD'))).toBe('HELLO WORLD');
  });

  it('should keep spaces and drop punctuation', () => {
    const cipher = new AtbashCipher();

    expect(cipher.encode('A B-C')).toBe('Z YX');
  });
});
