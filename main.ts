// Entry for make.fun's "The Funniest Gym Excuse".
//
// The whole entry is one line, kept below as a constant: an excuse for
// skipping the gym today that sounds like something a real person would
// actually say -- the smartwatch already congratulated me on hitting my
// step goal, and I refuse to make a liar of the only one who believes
// in me. This program's only job is to write those exact bytes to
// /output/entry.txt, so every run -- the grader's included -- produces
// the identical file. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I can't make the gym today — my smartwatch already congratulated me on hitting my step goal, and I refuse to make a liar of the only one who believes in me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 200 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line beside main.ts is already past it.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} characters, outside 1..200`);
}
