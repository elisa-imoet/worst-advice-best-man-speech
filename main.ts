// One Line: The Worst Advice You Ever Actually Followed
// Writes the single entry line to /output/entry.txt (gate: 1-140 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Fresh angle: the barber buzzes one side first, Christmas as a loading bar.
const entryLine =
  "My barber said 'trust me, shorter suits you,' so I let him buzz one side first and spent Christmas looking like a loading bar.";

// Gate guard: this fresh line measures 126 of 140 characters, one line only.
const charCount = entryLine.length;
if (charCount < 1 || charCount > 140 || !entryLine.trim()) {
  throw new Error(`entry gate failed: ${charCount} chars`);
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  throw new Error("entry gate failed: not one line");
}

const outputFile = "/output/entry.txt";
mkdirSync(dirname(outputFile), { recursive: true });
writeFileSync(outputFile, entryLine, "utf8");
console.log(`wrote ${charCount} chars to ${outputFile}`);
