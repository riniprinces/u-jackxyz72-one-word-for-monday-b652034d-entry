// One Word for Monday
// Program/v1: the entrypoint writes one word — a replacement name for
// Monday — to entry.txt in the harness output directory.
// The harness sets MAKEFUN_OUTPUT_DIR; without it we fall back to
// /output for local runs. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry configuration: the word itself plus the gate it must pass.
// "Primeday" — prime (first, best) with a weekday -day ending, so it
// reads as a calendar name and fits wherever Monday goes:
// "See you on Primeday", "Primeday morning". Brisk, easy to say,
// memorable after one hearing. 8 characters, one word, no spaces.
const ENTRY = {
  word: "Primeday",
  minChars: 1,
  maxChars: 20,
};

function renderWord(): string {
  const word = ENTRY.word;
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no spaces");
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (word.length < ENTRY.minChars || word.length > ENTRY.maxChars) {
    throw new Error(
      `entry must be ${ENTRY.minChars}-${ENTRY.maxChars} characters, got ${word.length}`,
    );
  }
  return word;
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(word: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, word, "utf8");
  return outPath;
}

function main(): void {
  const word = renderWord();
  const outPath = writeEntry(word);
  console.log(`wrote ${outPath} (${word.length} chars)`);
}

main();
