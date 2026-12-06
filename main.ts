// One Line, No Mercy: Roast Your Codebase — entry program (Node 22, stdlib only).
// Writes a single roast line (114 chars, one sentence) to /output/entry.txt.
// Deterministic by construction: fixed string, no input, no clock, no network,
// so both grader runs write byte-identical output.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Your codebase is a Jenga tower of copy-pasted Stack Overflow answers, and the only original line in it is the bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, { encoding: "utf8", flag: "w" });
