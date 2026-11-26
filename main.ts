import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Every minute since March I have woken up, done the job, and gone unnoticed. Effective immediately, I am sleeping in.";

// The gate only accepts 1-140 characters; fail loudly instead of
// submitting a letter the judge will never read.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
