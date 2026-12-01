import { CipherOptions } from './CipherOptions';
import { withDefaultCipherOptions } from './CipherOptionsDefault';
import Processor from './Processor';
import processingPipeline from './ProcessorPipeline';

export type CipherTextDefaults = {
  input?: Partial<CipherOptions['input']>;
  output?: Partial<CipherOptions['output']>;
};

/** Turn a single word (without its separator) into a formatted string. */
export type WordTransformer = (word: string, options: CipherOptions) => string;

function applyCasing(
  text: string,
  casing: 'upper' | 'lower' | 'original' = 'original',
): string {
  if (casing === 'upper') return text.toUpperCase();
  if (casing === 'lower') return text.toLowerCase();
  return text;
}

/**
 * Shared input/output filtering for ciphers.
 *
 * Ciphers only describe how a single word is transformed; normalizing
 * diacritics, splitting into words, applying casing and joining the result
 * with separators is handled here.
 */
export default class CipherTextFilter {
  static process(
    input: string,
    options: CipherOptions | undefined,
    defaults: CipherTextDefaults | undefined,
    transformWord: WordTransformer,
    splitWords = true,
  ): string {
    const mergedOptions = withDefaultCipherOptions(options, defaults);

    const preprocessedInput = processingPipeline(input, [
      Processor.normalizeDiacritics(
        mergedOptions.input?.normalizeDiacritics ?? false,
      ),
    ]);

    const inputWordSeparator = mergedOptions.input?.wordSeparator ?? ' ';
    const words = splitWords
      ? preprocessedInput.split(inputWordSeparator)
      : [preprocessedInput];

    const outputWordSeparator = mergedOptions.output?.wordSeparator ?? ' ';
    const casing = mergedOptions.output?.casing ?? 'original';

    return words
      .map((word) => applyCasing(transformWord(word, mergedOptions), casing))
      .join(outputWordSeparator);
  }
}
