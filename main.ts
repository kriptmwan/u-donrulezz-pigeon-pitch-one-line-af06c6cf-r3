// Pigeon Pitch, One Line — round 3 entry.
// A city pigeon pitches investors. One line, at most 200 characters.
// The program writes the pitch to /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Our moat is a bronze general on a horse: heritage-listed, impossible to replicate, and I have lived rent-free on his head since 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
