// Pigeon Pitch, One Line — round 3 entry.
// A city pigeon pitches investors. One line, at most 200 characters.
// The program writes the pitch to /output/entry.txt and nothing else.
//
// Revision (round-3 continuation fix): the entry construction is now a
// standalone buildEntry() plus a validate() that enforces the competition
// limits by code-point count and guards against stray whitespace, so the
// writer is a small, checked pipeline instead of a bare literal write.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;

const PITCH =
  "Our moat is a bronze general on a horse: heritage-listed, impossible to replicate, and I have lived rent-free on his head since 2019.";

function buildEntry(): string {
  // Single source of truth for the pitch line; no trailing newline, no
  // surrounding whitespace — the file must hold exactly this line.
  return PITCH.trim();
}

function validate(entry: string): void {
  // Code-point count (not UTF-16 length) so multi-byte characters, if any,
  // are counted the way a reader counts them.
  const charCount = [...entry].length;
  if (charCount === 0) throw new Error("entry is empty");
  if (charCount > MAX_CHARS) {
    throw new Error(`entry is ${charCount} chars, over the ${MAX_CHARS} limit`);
  }
  if (entry !== entry.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (/\r|\n/.test(entry)) throw new Error("entry must be a single line");
}

const entry = buildEntry();
validate(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
