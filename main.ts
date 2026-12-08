// The Office One-Liner Open — entry program (Node 22, stdlib only).
// Writes one short joke about office life to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this line: a real coworker voice, and the twist is earned — the
// meeting exists to discuss the work, yet attending it is what keeps the
// work undone, so the status lie is the only honest way to do the job.
// No stock lines, no Monday/coffee cliché, no throat clearing.
const LINE =
  "I set my status to 'in a meeting' so I could finally do the work the meeting was about.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Gate: UTF-8 text of 1 to 280 characters, not only whitespace, one line.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars; gate needs 1-280`);
}
if (!LINE.trim()) throw new Error("entry is only whitespace");
if (LINE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} characters)`);
