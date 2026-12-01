import TranspositionCipher from './TranspositionCipher';

/**
 * Rail fence (zig-zag) transposition cipher.
 *
 * Letters are written along a zig-zag of `rails` rows and read row by row.
 */
class RailFenceCipher extends TranspositionCipher {
  private readonly rails: number;

  constructor(rails = 3) {
    super();

    if (!Number.isInteger(rails) || rails < 1) {
      throw new Error(
        `Rail fence requires a positive integer number of rails, got ${rails}`,
      );
    }

    this.rails = rails;
  }

  private buildPattern(length: number): number[] {
    const pattern: number[] = [];
    let rail = 0;
    let direction = 1;

    for (let i = 0; i < length; i++) {
      pattern.push(rail);

      if (this.rails > 1) {
        if (rail === 0) direction = 1;
        else if (rail === this.rails - 1) direction = -1;
        rail += direction;
      }
    }

    return pattern;
  }

  protected permute(letters: string[]): string[] {
    if (this.rails === 1 || letters.length === 0) return [...letters];

    const rows: string[][] = Array.from({ length: this.rails }, () => []);
    this.buildPattern(letters.length).forEach((rail, index) => {
      rows[rail].push(letters[index]);
    });

    return rows.flat();
  }

  protected unpermute(letters: string[]): string[] {
    if (this.rails === 1 || letters.length === 0) return [...letters];

    const pattern = this.buildPattern(letters.length);
    const counts = new Array(this.rails).fill(0);
    pattern.forEach((rail) => {
      counts[rail] += 1;
    });

    const rows: string[][] = [];
    let offset = 0;
    for (let rail = 0; rail < this.rails; rail++) {
      rows.push(letters.slice(offset, offset + counts[rail]));
      offset += counts[rail];
    }

    const positions = new Array(this.rails).fill(0);
    return pattern.map((rail) => {
      const letter = rows[rail][positions[rail]];
      positions[rail] += 1;
      return letter;
    });
  }
}

export default RailFenceCipher;
