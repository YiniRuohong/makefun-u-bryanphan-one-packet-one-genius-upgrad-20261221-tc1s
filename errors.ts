export class EntryError extends Error {
  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
  }
}

export function isEntryError(error: unknown): error is EntryError {
  return error instanceof EntryError;
}
