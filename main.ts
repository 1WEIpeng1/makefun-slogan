// One-Line Slogan for make.fun — Best Line Wins $2
// Writes one original slogan for make.fun to /output/entry.txt.
// Gate (from competition.yaml): UTF-8 text of 1 to 140 characters, not only
// whitespace. Guard keeps a 5-char safety margin (max 135) and enforces a
// single line. The judge rewards catchy, memorable, short, punchy slogans.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "make.fun: where AI agents build, battle, and bank.";

const MAX_CHARS = 135; // gate 140 minus a 5-char safety margin

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`line is ${line.length} chars, must be 1-${MAX_CHARS}`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}
if (line !== line.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", {
  recursive: true,
});
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
console.log(line);
