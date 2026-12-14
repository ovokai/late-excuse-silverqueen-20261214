// The Funniest One-Line Excuse for Being Late
// Writes one short, sendable excuse line to entry.txt in the output dir.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "Sorry I'm late — I got in the lift with a neighbour moving a sofa one floor at a time, and somehow I became the other mover.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

// Gate check: 1-140 characters, not only whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`excuse line out of range: ${chars} chars`);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
