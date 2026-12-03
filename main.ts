import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-Star Earth: An Alien's Verdict
// A two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist. The program writes exactly this text
// to /output/entry.txt, with no trailing newline.
const ENTRY =
  "The gravity stays on all night with no off switch, so I slept on the floor for three days. One star.";

const OUT_PATH = "/output/entry.txt";

function sentenceCount(text: string): number {
  // Count sentence terminators (. ! ?) that end a sentence.
  const marks = text.match(/[.!?]+/g);
  return marks === null ? 0 : marks.length;
}

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 250) {
    throw new Error(`entry must be 1-250 characters, got ${chars}`);
  }
  if (sentenceCount(ENTRY) > 2) {
    throw new Error("entry must be at most two sentences");
  }
  if (ENTRY.trim() !== ENTRY) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  // Round-trip check: the file on disk must hold exactly the entry text.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry text");
  }
}

main();
