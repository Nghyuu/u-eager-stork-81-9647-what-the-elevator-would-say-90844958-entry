import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a weary elevator answering the passengers who mash its button.
const line = "You keep mashing the button like it makes me faster. I have one speed, and it is this one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Best effort only: /output may be root-owned and the grader another user.
  }
}

mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
safeChmod(file, 0o644);
