import { ALPHABET_EN_ARRAY } from '../../core/alphabet/MapEn';
import { CipherOptions } from '../../core/cipher-options/CipherOptions';
import { withDefaultCipherOptions } from '../../core/cipher-options/CipherOptionsDefault';
import { CipherConfigurationsRecord } from '../Cipher';
import SubstitutionCipher from './SubstitutionCipher';

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

/**
 * Affine cipher.
 *
 * Each letter at position `i` of the alphabet is replaced by the letter at
 * position `(a * i + b) mod n`. The multiplier `a` must be coprime with the
 * alphabet length so the mapping can be reversed.
 *
 * `ShiftCipher` (`a = 1`) and `AtbashCipher` (`a = -1`) are special cases.
 */
class AffineCipher extends SubstitutionCipher {
  constructor(a: number, b: number, alphabet: string[] = ALPHABET_EN_ARRAY) {
    const n = alphabet.length;

    if (!Number.isInteger(a) || !Number.isInteger(b)) {
      throw new Error(
        `Affine cipher requires integer keys a and b, got ${a} and ${b}`,
      );
    }

    if (gcd(a, n) !== 1) {
      throw new Error(
        `Affine cipher requires 'a' coprime with the alphabet length (${n}), got ${a}`,
      );
    }

    const encodeMap: Record<string, string> = {};
    for (let i = 0; i < n; i++) {
      const mappedIndex = (((a * i + b) % n) + n) % n;
      encodeMap[alphabet[i]] = alphabet[mappedIndex];
    }

    super(encodeMap);
  }

  encode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string {
    const mergedOpts = withDefaultCipherOptions(opts, {
      input: { caseSensitive: false, letterSeparator: '', wordSeparator: ' ' },
      output: { casing: 'original', letterSeparator: '', wordSeparator: ' ' },
    });

    return super.encode(input, configuration, mergedOpts);
  }

  decode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string {
    const mergedOpts = withDefaultCipherOptions(opts, {
      input: { caseSensitive: false, letterSeparator: '', wordSeparator: ' ' },
      output: { casing: 'original', letterSeparator: '', wordSeparator: ' ' },
    });

    return super.decode(input, configuration, mergedOpts);
  }
}

export default AffineCipher;
