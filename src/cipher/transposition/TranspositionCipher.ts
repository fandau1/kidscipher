import { CipherOptions } from '../../core/cipher-options/CipherOptions';
import CipherTextFilter from '../../core/cipher-options/CipherTextFilter';
import Cipher, { CipherConfigurationsRecord } from '../Cipher';

/**
 * Base class for transposition ciphers.
 *
 * The whole text is permuted as a single sequence of letters: only letters take
 * part, spaces and punctuation are ignored. Subclasses only describe how to
 * permute (and restore) the letters.
 */
abstract class TranspositionCipher extends Cipher {
  protected abstract permute(letters: string[]): string[];
  protected abstract unpermute(letters: string[]): string[];

  private extractLetters(text: string): string[] {
    return Array.from(text).filter((char) => /\p{L}/u.test(char));
  }

  encode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string {
    return CipherTextFilter.process(
      input,
      opts,
      {
        input: {
          caseSensitive: false,
          normalizeDiacritics: true,
          letterSeparator: '',
          wordSeparator: ' ',
        },
        output: {
          casing: 'original',
          letterSeparator: '',
          wordSeparator: ' ',
        },
      },
      (word, mergedOptions) => {
        const outputLetterSeparator =
          mergedOptions.output?.letterSeparator ?? '';
        return this.permute(this.extractLetters(word)).join(
          outputLetterSeparator,
        );
      },
      false,
    );
  }

  decode(
    input: string,
    configuration?: CipherConfigurationsRecord,
    opts?: CipherOptions,
  ): string {
    return CipherTextFilter.process(
      input,
      opts,
      {
        input: {
          caseSensitive: false,
          normalizeDiacritics: false,
          letterSeparator: '',
          wordSeparator: ' ',
        },
        output: {
          casing: 'original',
          letterSeparator: '',
          wordSeparator: ' ',
        },
      },
      (word, mergedOptions) => {
        const outputLetterSeparator =
          mergedOptions.output?.letterSeparator ?? '';
        return this.unpermute(this.extractLetters(word)).join(
          outputLetterSeparator,
        );
      },
      false,
    );
  }
}

export default TranspositionCipher;
