import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry lives next to this script; resolve it from the module URL so the
// program works no matter which directory it is started from.
const entryUrl = new URL("./entry.txt", import.meta.url);
const rule = readFileSync(entryUrl, "utf8");

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output if it is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Write the rule exactly as stored, byte for byte, with no added newline.
writeFileSync(join(outDir, "entry.txt"), rule);
