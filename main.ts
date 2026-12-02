// The Microwave's Best Excuse — entrypoint.
// Writes the one-line excuse to /output/entry.txt (UTF-8, 1-280 chars, one line).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The humidity sensor mistook vent steam for condensation, so the magnetron cycled off at 40 percent power and just coasted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and enforce the sealed gate: 1-280 chars, one line, not only whitespace.
const back = readFileSync(outPath, "utf8");
if (back.length < 1 || back.length > 280) {
  throw new Error(`gate violation: entry is ${back.length} chars (must be 1-280)`);
}
if (back.includes("\n") || back.trim().length === 0) {
  throw new Error("gate violation: entry must be a single non-blank line");
}
if (back !== LINE) {
  throw new Error("gate violation: read-back differs from the entry line");
}
