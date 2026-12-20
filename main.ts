import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry = generateEntry();

// Bounty rules: one line, at most 120 characters.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
await writeFile(outputPath, entry + "\n", "utf8");
console.log(entry);
