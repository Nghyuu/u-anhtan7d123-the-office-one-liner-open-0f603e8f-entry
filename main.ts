import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the script's own directory from its URL; never process.cwd().
const here = dirname(fileURLToPath(import.meta.url));

const line =
  "Our office printer jams on every document except my resignation letter, which printed perfectly on the first try — even the printer wanted me gone.";

if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);

void here;
