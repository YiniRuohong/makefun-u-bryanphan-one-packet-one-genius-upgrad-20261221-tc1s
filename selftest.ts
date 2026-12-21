import { EntryError } from "./errors.ts";
import { validateSentence } from "./validate.ts";

type Case = { name: string; input: string; shouldThrow: boolean };

const cases: Case[] = [
  { name: "empty", input: "", shouldThrow: true },
  { name: "too long", input: "a".repeat(200), shouldThrow: true },
  { name: "trailing space", input: "hello ", shouldThrow: true },
  { name: "valid", input: "hello world.", shouldThrow: false },
  { name: "exact 199", input: "a".repeat(199), shouldThrow: false },
];

let failed = 0;

for (const test of cases) {
  let threw = false;
  try {
    validateSentence(test.input);
  } catch (error) {
    threw = error instanceof EntryError;
  }
  const ok = threw === test.shouldThrow;
  if (!ok) failed += 1;
  console.log(`${ok ? "ok" : "FAIL"} ${test.name}`);
}

console.log(failed === 0 ? "PASS" : `FAIL ${failed} of ${cases.length}`);
process.exit(failed === 0 ? 0 : 1);
