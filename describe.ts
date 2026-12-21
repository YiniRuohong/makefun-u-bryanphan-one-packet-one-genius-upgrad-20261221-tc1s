import { validateSentence } from "./validate.ts";

const PUNCTUATION = /[.!?,;:]$/;

export function describeSentence(text: string): string[] {
  const sentence = validateSentence(text);
  const characters = [...sentence].length;
  const words = sentence.split(/\s+/).filter(Boolean).length;
  const ends = PUNCTUATION.test(sentence);

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${ends ? "yes" : "no"}`,
  ];
}
