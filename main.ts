import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "You flipped me 14 times, drooled on my cool side, then texted him 'I'm low maintenance' — adorable.";

if (line.length < 1 || line.length > 140) {
  throw new Error("entry line must be 1 to 140 characters");
}
if (!line.endsWith(".")) {
  throw new Error("entry line must end with a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== line) {
  throw new Error("entry.txt read-back mismatch");
}

console.log(written);
