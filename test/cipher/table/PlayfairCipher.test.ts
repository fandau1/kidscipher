import { describe, it, expect } from 'vitest';
import { PlayfairCipher } from '../../../src';

describe('PlayfairCipher', () => {
  it('should encode the canonical Wikipedia example', () => {
    const cipher = new PlayfairCipher('PLAYFAIR EXAMPLE', {
      preserveWords: false,
    });

    expect(cipher.encode('Hide the gold in the tree stump')).toBe(
      'BMODZBXDNABEKUDMUIXMMOUVIF',
    );
  });

  it('should decode the canonical Wikipedia example', () => {
    const cipher = new PlayfairCipher('PLAYFAIR EXAMPLE', {
      preserveWords: false,
    });

    expect(cipher.decode('BMODZBXDNABEKUDMUIXMMOUVIF')).toBe(
      'HIDETHEGOLDINTHETREXESTUMP',
    );
  });

  it('should build the expected key square from MONARCHY', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    expect(cipher.getKeySquare()).toEqual([
      ['M', 'O', 'N', 'A', 'R'],
      ['C', 'H', 'Y', 'B', 'D'],
      ['E', 'F', 'G', 'I', 'K'],
      ['L', 'P', 'Q', 'S', 'T'],
      ['U', 'V', 'W', 'X', 'Z'],
    ]);
  });

  it('should merge J into I', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    const square = cipher.getKeySquare().flat();
    expect(square).toContain('I');
    expect(square).not.toContain('J');

    // "J" becomes "I", a single letter is padded with the filler X.
    expect(cipher.encode('J')).toBe('SA');
    expect(cipher.decode('SA')).toBe('IX');
  });

  it('should insert the filler between doubled letters', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    // BALLOON -> BA LX LO ON (the doubled L is split with the filler)
    expect(cipher.encode('BALLOON')).toBe('IBSUPMNA');
    expect(cipher.decode('IBSUPMNA')).toBe('BALXLOON');
  });

  it('should pad odd-length words with the filler', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    expect(cipher.encode('WORLD')).toBe('VNMTBZ');
    expect(cipher.decode('VNMTBZ')).toBe('WORLDX');
  });

  it('should preserve word boundaries by default', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    const encoded = cipher.encode('HELLO WORLD');
    expect(encoded).toBe('CFSUPM VNMTBZ');
    expect(cipher.decode(encoded)).toBe('HELXLO WORLDX');
  });

  it('should strip word boundaries when preserveWords is false', () => {
    const cipher = new PlayfairCipher('MONARCHY', { preserveWords: false });

    expect(cipher.encode('HELLO WORLD')).toBe('CFSUPMVNMTBZ');
  });

  it('should support a custom alphabet', () => {
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'.split('').reverse();
    const cipher = new PlayfairCipher('', { alphabet });

    expect(cipher.getKeySquare().flat()).toEqual(alphabet);
  });

  it('should keep J distinct when a custom alphabet contains it', () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXY'.split(''); // A-Y, includes I and J
    const cipher = new PlayfairCipher('', { alphabet });

    expect(cipher.getKeySquare().flat()).toContain('J');
    // J is not merged into I; a single J is padded with the filler X.
    expect(cipher.encode('J')).toBe('IY');
  });

  it('should map characters with characterMap', () => {
    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'.split(''); // no J
    const cipher = new PlayfairCipher('', {
      alphabet,
      characterMap: { J: 'I' },
    });

    expect(cipher.encode('J')).toBe(cipher.encode('I'));
  });

  it('should drop characters mapped to an empty string', () => {
    const cipher = new PlayfairCipher('MONARCHY', { characterMap: { Q: '' } });

    expect(cipher.encode('Q')).toBe('');
    expect(cipher.getKeySquare().flat()).toContain('Q');
  });

  it('should throw when a characterMap target is outside the alphabet', () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWYZ'.split(''); // no X
    expect(
      () => new PlayfairCipher('', { alphabet, characterMap: { J: 'X' } }),
    ).toThrowError(/not part of the alphabet/i);
  });

  it('should support upper and lower output casing', () => {
    const cipher = new PlayfairCipher('MONARCHY');

    expect(
      cipher.encode('HELLO', undefined, { output: { casing: 'lower' } }),
    ).toBe('cfsupm');
    expect(
      cipher.encode('hello', undefined, { output: { casing: 'upper' } }),
    ).toBe('CFSUPM');
  });

  it('should throw for an invalid alphabet length', () => {
    expect(
      () => new PlayfairCipher('', { alphabet: ['A', 'B', 'C'] }),
    ).toThrowError(/exactly 25 characters/i);
  });

  it('should throw when the filler is not part of the alphabet', () => {
    expect(() => new PlayfairCipher('', { filler: 'J' })).toThrowError(
      /not part of the alphabet/i,
    );
  });
});
