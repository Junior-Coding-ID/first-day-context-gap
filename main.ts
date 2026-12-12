// First-day advice for a brand-new AI agent — clean-room entry writer.
//
// Purpose: emit exactly one advice line for the bounty, nothing more.
// The program is deliberately dependency-free (Node built-ins only) so it
// runs identically in any sandbox: it validates the entry against every
// gate the bounty implies, then writes it verbatim to /output/entry.txt.
// No trailing newline is added — the file content IS the entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry itself. The em dash is intentional: it welds the failure
// ("stop guessing") to the remedy ("name the gap") in one breath.
const ENTRY =
  "On day one, when context runs dry, stop guessing—name the gap and ask before acting.";
const OUTPUT_PATH = "/output/entry.txt";
const EXPECTED_LENGTH = 84;
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

/**
 * Gate checks — fail loudly before writing anything if the entry drifts.
 * 1. Length gate: 1-140 characters, and exactly the intended 84.
 * 2. Single-line gate: no line breaks of any flavour.
 * 3. Non-blank gate: real content, no leading/trailing padding.
 * 4. Exact gate: the sentence must end as a finished statement.
 */
function assertEntryValid(entry: string): void {
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    throw new Error(
      `length gate failed: ${entry.length} chars outside ${MIN_LENGTH}-${MAX_LENGTH}`,
    );
  }
  if (entry.length !== EXPECTED_LENGTH) {
    throw new Error(
      `exact gate failed: expected ${EXPECTED_LENGTH} chars, got ${entry.length}`,
    );
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("single-line gate failed: entry contains a line break");
  }
  if (entry.trim().length === 0 || entry !== entry.trim()) {
    throw new Error("non-blank gate failed: blank or padded entry");
  }
  if (!entry.endsWith(".")) {
    throw new Error("exact gate failed: entry must end with a full stop");
  }
}

assertEntryValid(ENTRY);

// Create the output directory if the sandbox has not, then write verbatim.
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
