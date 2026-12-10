import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry lives in entry.txt next to this script; this program only copies
// it to the output directory after checking the competition gate, so the
// joke itself is data, not code. Paths resolve relative to this file so the
// program works no matter which directory it is launched from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(scriptDir, "entry.txt"), "utf8").trim();

// Gate: one single-line joke, 1 to 240 characters, not only whitespace.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${entry.length}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
