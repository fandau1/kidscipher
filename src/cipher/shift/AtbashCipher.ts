import { ALPHABET_EN_ARRAY } from '../../core/alphabet/MapEn';
import AffineCipher from '../substitution/AffineCipher';

/**
 * Atbash cipher: an affine cipher (`a = -1`, `b = n - 1`) that mirrors the
 * alphabet (A to Z, B to Y, ...). Encoding and decoding are the same operation.
 */
class AtbashCipher extends AffineCipher {
  constructor(alphabet: string[] = ALPHABET_EN_ARRAY) {
    super(-1, alphabet.length - 1, alphabet);
  }
}

export default AtbashCipher;