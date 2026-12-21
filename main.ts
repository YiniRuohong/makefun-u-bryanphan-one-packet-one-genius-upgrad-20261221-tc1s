// Writes the validated sentence to the entry file at MAKFUN_OUTPUT,
// falling back to /output/entry.txt, after printing the describe
// stats and the written path with its character count.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";
import { describeSentence } from "./describe.ts";
import { formatCount, formatPath, tag } from "./format.ts";

const FALLBACK = "/output/entry.txt";

async function main(): Promise<number> {
  const out = resolve(process.env.MAKEFUN_OUTPUT ?? FALLBACK);
  const entry = validateSentence(SENTENCE);

  for (const line of describeSentence(entry)) {
    console.log(`${tag("describe")} ${line}`);
  }

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, `${entry}\n`, "utf8");
  console.log(`${tag("write")} ${formatCount([...entry].length)} -> ${formatPath(out)}`);
  return 0;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
