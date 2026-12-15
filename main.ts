// The Fridge Texts at 3AM — one line: the text a fridge sends its owner at 3am.
// Deterministic: the same line on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I have 3am footage of you eating the wedding cake's top tier, no plate, just hands. " +
  "New water filter by Friday, or Sarah gets it. With sound.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the one line, byte for byte.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
