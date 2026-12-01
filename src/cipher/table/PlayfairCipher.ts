import { CipherOptions } from '../../core/cipher-options/CipherOptions';
import CipherTextFilter from '../../core/cipher-options/CipherTextFilter';
import Cipher from '../Cipher';

export type PlayfairCipherOptions = {
  /** Alphabet used to build the 5x5 square. Must contain exactly 25 characters. */
  alphabet?: string[];
  /** Letter used to split doubled letters and to pad odd-length words. */
  filler?: string;
  /** Keep word boundaries (encode each word separately). Defaults to true. */
  preserveWords?: boolean;
  /**
   * Per-character replacements applied to the keyword and input before the
   * lookup, e.g. `{ J: 'I' }`. Map a character to an empty string to drop it.
   * Defaults to `{ J: 'I' }` for the built-in alphabet and to `{}` for a custom
   * alphabet.
   */
  characterMap?: Record<string, string>;
};

const DEFAULT_ALPHABET = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'.split('');
const DEFAULT_CHARACTER_MAP: Record<string, string> = { J: 'I' };
const DEFAULT_FILLER = 'X';
const GRID_SIZE = 5;
const GRID_CELLS = GRID_SIZE * GRID_SIZE;

/**
 * Playfair cipher - a digraph substitution over a 5x5 key square.
 *
 * The `characterMap` option controls how input characters are normalized before
 * the lookup (e.g. `{ J: 'I' }`); map a character to an empty string to drop it.
 */
class PlayfairCipher extends Cipher {
  private readonly alphabet: string[];
  private readonly alphabetSet: Set<string>;
  private readonly filler: string;
  private readonly characterMap: Record<string, string>;
  private readonly preserveWords: boolean;

  private square: string[][] = [];
  private charToCoord: Record<string, [number, number]> = {};
  private coordToChar: string[][] = [];

  constructor(keyword = '', options: PlayfairCipherOptions = {}) {
    super();

    this.alphabet = (options.alphabet ?? DEFAULT_ALPHABET).map((char) =>
      char.toUpperCase(),
    );

    if (this.alphabet.length !== GRID_CELLS) {
      throw new Error(
        `Playfair alphabet must contain exactly ${GRID_CELLS} characters, got ${this.alphabet.length}`,
      );
    }

    this.alphabetSet = new Set(this.alphabet);
    if (this.alphabetSet.size !== this.alphabet.length) {
      throw new Error(
        'Playfair alphabet must not contain duplicate characters',
      );
    }

    this.filler = (options.filler ?? DEFAULT_FILLER).toUpperCase();
    if (!this.alphabetSet.has(this.filler)) {
      throw new Error(
        `Playfair filler "${this.filler}" is not part of the alphabet`,
      );
    }

    const defaultCharacterMap =
      options.alphabet === undefined ? DEFAULT_CHARACTER_MAP : {};
    this.characterMap = this.buildCharacterMap(
      options.characterMap ?? defaultCharacterMap,
    );
    this.preserveWords = options.preserveWords ?? true;

    this.buildSquare(keyword);
  }

  /** Return a copy of the generated 5x5 key square. */
  getKeySquare(): string[][] {
    return this.square.map((row) => [...row]);
  }

  private buildSquare(keyword: string): void {
    const letters: string[] = [];
    const seen = new Set<string>();

    const add = (char: string) => {
      if (seen.has(char)) return;
      seen.add(char);
      letters.push(char);
    };

    for (const char of this.normalizeText(keyword)) add(char);
    for (const char of this.alphabet) add(char);

    this.square = [];
    this.charToCoord = {};
    this.coordToChar = [];

    for (let row = 0; row < GRID_SIZE; row++) {
      const rowChars = letters.slice(row * GRID_SIZE, (row + 1) * GRID_SIZE);
      this.square.push(rowChars);
      this.coordToChar.push(rowChars);

      rowChars.forEach((char, col) => {
        this.charToCoord[char] = [row, col];
      });
    }
  }

  private normalizeText(text: string): string[] {
    const letters: string[] = [];
    for (const char of text.toUpperCase()) {
      const mapped = this.characterMap[char] ?? char;
      for (const mappedChar of mapped) {
        if (this.alphabetSet.has(mappedChar)) letters.push(mappedChar);
      }
    }
    return letters;
  }

  private buildCharacterMap(
    map: Record<string, string>,
  ): Record<string, string> {
    const normalized: Record<string, string> = {};

    for (const [from, to] of Object.entries(map)) {
      const key = from.toUpperCase();
      if (key.length !== 1) {
        throw new Error(
          `Playfair character map keys must be single characters, got "${from}"`,
        );
      }

      const value = to.toUpperCase();
      for (const char of value) {
        if (!this.alphabetSet.has(char)) {
          throw new Error(
            `Playfair character map target "${char}" is not part of the alphabet`,
          );
        }
      }

      normalized[key] = value;
    }

    return normalized;
  }

  private pickFiller(letter: string): string {
    if (this.filler !== letter) return this.filler;
    return this.alphabet.find((char) => char !== letter) ?? this.filler;
  }

  private buildDigraphs(letters: string[]): string[] {
    const digraphs: string[] = [];
    let i = 0;

    while (i < letters.length) {
      const first = letters[i];
      const second = i + 1 < letters.length ? letters[i + 1] : undefined;

      if (second === undefined || first === second) {
        digraphs.push(first + this.pickFiller(first));
        i += 1;
      } else {
        digraphs.push(first + second);
        i += 2;
      }
    }

    return digraphs;
  }

  private transformDigraph(digraph: string, direction: 1 | -1): string {
    const [first, second] = digraph;
    const [row1, col1] = this.charToCoord[first];
    const [row2, col2] = this.charToCoord[second];

    if (row1 === row2) {
      const nextCol1 = (col1 + direction + GRID_SIZE) % GRID_SIZE;
      const nextCol2 = (col2 + direction + GRID_SIZE) % GRID_SIZE;
      return (
        this.coordToChar[row1][nextCol1] + this.coordToChar[row2][nextCol2]
      );
    }

    if (col1 === col2) {
      const nextRow1 = (row1 + direction + GRID_SIZE) % GRID_SIZE;
      const nextRow2 = (row2 + direction + GRID_SIZE) % GRID_SIZE;
      return (
        this.coordToChar[nextRow1][col1] + this.coordToChar[nextRow2][col2]
      );
    }

    return this.coordToChar[row1][col2] + this.coordToChar[row2][col1];
  }

  encode(
    input: string,
    configuration?: Record<string, any>,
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
        const letters = this.normalizeText(word);

        return this.buildDigraphs(letters)
          .map((digraph) => this.transformDigraph(digraph, 1))
          .join(outputLetterSeparator);
      },
      this.preserveWords,
    );
  }

  decode(
    input: string,
    configuration?: Record<string, any>,
    opts?: CipherOptions,
  ): string {
    return CipherTextFilter.process(
      input,
      opts,
      {
        input: {
          caseSensitive: true,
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
        const letters = this.normalizeText(word);

        const digraphs: string[] = [];
        for (let i = 0; i < letters.length; i += 2) {
          const first = letters[i];
          const second = letters[i + 1] ?? this.pickFiller(first);
          digraphs.push(first + second);
        }

        return digraphs
          .map((digraph) => this.transformDigraph(digraph, -1))
          .join(outputLetterSeparator);
      },
      this.preserveWords,
    );
  }
}

export default PlayfairCipher;
