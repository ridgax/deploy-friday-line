// Deploy Friday Line — one original line, max 140 chars.
// Writes the line to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tighter scene, concrete parent/phone detail, punchier ending.
const LINE =
  "A Friday deploy is dropping your code at production's sleepover, waving at the parents, phone on loud for the wet-bed call.";

if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 single-line gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars) to ${outputDir}`);
