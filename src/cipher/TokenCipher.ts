import { CipherOptions } from '../core/cipher-options/CipherOptions';
import CipherTextFilter from '../core/cipher-options/CipherTextFilter';
import Cipher, { CipherConfigurationsRecord } from './Cipher';

/**
 * Base class for substitution ciphers that transform independent tokens
 * (letters, digraphs, multi-character symbols, ...).
 */
abstract class TokenCipher extends Cipher {
  abstract encodeToken(
    token: string,
    configuration?: CipherConfigurationsRecord,
  ): string;

  abstract decodeToken(
    token: string,
    configuration?: CipherConfigurationsRecord,
  ): string;

  abstract getEncodeTokens(): string[];
  abstract getDecodeTokens(): string[];

  /**
   * Tokenize input using a dictionary of valid tokens.
   * Longest tokens win.
   */
  protected tokenize(input: string, tokens: string[]): string[] {
    const result: string[] = [];
    let i = 0;

    while (i < input.length) {
      let matched = false;

      for (const token of tokens) {
        if (input.startsWith(token, i)) {
          result.push(token);
          i += token.length;
          matched = true;
          break;
        }
      }

      if (!matched) {
        result.push(input[i]);
        i++;
      }
    }

    return result;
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
          wordSeparator: '///',
        },
        output: {
          casing: 'original',
          letterSeparator: '',
          wordSeparator: ' ',
        },
      },
      (word, mergedOptions) => {
        const caseSensitive = mergedOptions.input?.caseSensitive ?? false;
        const inputLetterSeparator = mergedOptions.input?.letterSeparator ?? '';
        const outputLetterSeparator =
          mergedOptions.output?.letterSeparator ?? '';

        const normalizedWord = caseSensitive ? word : word.toUpperCase();

        // tokenize the word
        // eg. [".-", "-...", ...] or ["A", "B", "CH", ...]
        const tokens = inputLetterSeparator
          ? normalizedWord.split(inputLetterSeparator)
          : this.tokenize(normalizedWord, this.getEncodeTokens());

        return tokens
          .map((token) => {
            if (/\s/.test(token)) {
              return token;
            }

            return this.encodeToken(token, configuration);
          })
          .join(outputLetterSeparator);
      },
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
        const caseSensitive = mergedOptions.input?.caseSensitive ?? false;
        const inputLetterSeparator = mergedOptions.input?.letterSeparator ?? '';
        const outputLetterSeparator =
          mergedOptions.output?.letterSeparator ?? '';

        const symbols = word.split(inputLetterSeparator);

        return symbols
          .map((symbol) => {
            if (/\s/.test(symbol)) {
              return symbol;
            }

            const c = caseSensitive ? symbol : symbol.toUpperCase();
            return this.decodeToken(c, configuration);
          })
          .join(outputLetterSeparator);
      },
    );
  }
}

export default TokenCipher;
