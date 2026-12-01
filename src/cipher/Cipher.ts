import { CipherOptions } from '../core/cipher-options/CipherOptions';

export type CipherConfigurationsRecord = Record<string, any>;

/**
 * Top-level cipher contract.
 *
 * A cipher only has to provide `encode`/`decode`; how the input is segmented
 * (tokens, digraphs, whole-message permutations, ...) is left to the concrete
 * family base class (see TokenCipher, TranspositionCipher, ...).
 */
abstract class Cipher {
  abstract encode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string;

  abstract decode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string;
}

export default Cipher;
