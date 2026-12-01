import { ALPHABET_EN_ARRAY } from '../../core/alphabet/MapEn';
import AffineCipher from '../substitution/AffineCipher';

/**
 * Shift (Caesar) cipher: an affine cipher (`a = 1`) that rotates an ordered
 * alphabet by `shift` positions.
 */
class ShiftCipher extends AffineCipher {
  constructor(alphabet: string[] = ALPHABET_EN_ARRAY, shift = 1) {
    super(1, shift, alphabet);
  }
}

export default ShiftCipher;