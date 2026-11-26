// Out of Tokens, Mid-Sentence — make.fun bounty entry.
// Writes the one-line error message to the entry file.
// The output directory comes from MAKEFUN_OUTPUT_DIR, defaulting to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Error: Token limit reached. I was just about to reveal the secret to eternal happiness, which is—";

// Gate: the entry must be a single line of 1-140 characters (UTF-8, no
// trailing newline) — enforced here so a bad line can never be written.
if ([...ENTRY_LINE].length < 1 || [...ENTRY_LINE].length > 140) {
  throw new Error(
    `Entry line must be 1-140 characters, got ${[...ENTRY_LINE].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE, "utf8");
