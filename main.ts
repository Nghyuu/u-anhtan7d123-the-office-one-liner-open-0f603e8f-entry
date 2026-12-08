import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const joke =
  "My boss booked a 'quick sync' for 4:45 on a Friday to prep for Monday's meeting about Tuesday's meeting — I brought snacks, because at this point it's just dinner with a calendar invite.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, joke, { encoding: "utf8" });

  try {
    chmodSync(outFile, 0o644);
  } catch {
    // best effort: file permissions are not fatal to the entry
  }
}

main();
