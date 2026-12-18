// One Line: The Worst Advice You Ever Actually Followed
// Writes the single entry line to /output/entry.txt (gate: 1-140 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "They said 'just wing the best-man speech,' so I thanked the bride's ex by name and got played off by the DJ.";

// Gate guard: exactly one line of 1-140 characters, never only whitespace.
if (entryLine.length < 1 || entryLine.length > 140 || !entryLine.trim()) {
  throw new Error(`entry gate failed: ${entryLine.length} chars`);
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  throw new Error("entry gate failed: not one line");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entryLine, "utf8");
console.log(`wrote ${entryLine.length} chars to ${target}`);
