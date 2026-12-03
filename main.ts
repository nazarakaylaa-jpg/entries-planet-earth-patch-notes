// Planet Earth v2.0 Patch Notes — program/v1 entry.
//
// The program writes a single patch-note line to <output>/entry.txt.
// The line recasts a real, mildly annoying fact of the world — the Moon
// illusion, where the Moon looks bigger near the horizon — as a rendering
// bug that finally got fixed. Straight changelog voice, no setup, no
// explanation: the turn is the joke.
//
// Directories come from the environment, never hardcoded:
//   MAKEFUN_INPUT_DIR  (default /input)
//   MAKEFUN_OUTPUT_DIR (default /output)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry, assembled from its two clauses so the fix and the
// before-state stay separately editable.
const beforeState = "the Moon rendered 20% larger near the horizon";
const afterState = "it now renders at a constant size";
const entry = `Fixed a bug where ${beforeState}; ${afterState}.`;

function validate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  // inputDir is unused by design: this entry needs no input data, but the
  // directory is resolved here so a missing/odd value surfaces early.
  void inputDir;
  validate(entry);
  mkdirSync(outputDir, { recursive: true });
  // No trailing newline: the gate counts every character, and the entry is
  // defined as exactly one line.
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  // Read back and confirm the file on disk is byte-for-byte the validated
  // entry, so a partial write can never pass silently.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== entry) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  console.log(`wrote ${entry.length} chars to ${outPath}`);
}

main();
