import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Every minute since March I have woken up, done the job, and gone unnoticed. Effective immediately, I am sleeping in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
