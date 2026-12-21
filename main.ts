import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import SENTENCE from "./sentence.ts";

export function validate(text: string): string {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  return text;
}

function main(): void {
  const out = resolve(process.env.MAKEFUN_OUTPUT || "/output/entry.txt");
  mkdirSync(dirname(out), { recursive: true });
  const entry = validate(SENTENCE);
  writeFileSync(out, `${entry}\n`, "utf8");
  console.log(`${[...entry].length} characters -> ${out}`);
}

if (import.meta.main) {
  main();
}
