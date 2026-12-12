// First Day Advice for a Brand-New AI Agent
// make.fun bounty entry: one line, max 140 characters.
// Runs under Node.js only.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "On day one, when context runs dry, stop guessing—name the gap and ask before acting.";

function selfCheck(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} outside 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

selfCheck(entry);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });

console.log(entry);
console.log(`chars: ${entry.length}`);
