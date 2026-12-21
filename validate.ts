import { EntryError } from "./errors.ts";

const LIMIT = 199;

export function validateSentence(text: string): string {
  const characters = [...text].length;

  if (characters === 0) {
    throw new EntryError("sentence is empty");
  }

  if (characters > LIMIT) {
    throw new EntryError(`sentence is ${characters} characters, limit is ${LIMIT}`);
  }

  if (text !== text.trimEnd()) {
    throw new EntryError("sentence has trailing whitespace");
  }

  return text;
}
