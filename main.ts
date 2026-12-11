import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, max 120 characters: the funniest excuse for being late.
// The confession runs on two clock times — early at 8:50, caught at 9:20 —
// and the narrator causes every beat himself: he arrived early, hid in his
// car so he would not be first in, fell asleep, and woke to the boss knocking.
const entry =
  "I arrived at 8:50, waited in my car so I wouldn't be first, fell asleep, and woke to my boss knocking at 9:20.";

// Gate guard: the scorer accepts 1-120 characters on exactly one line.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-120 characters, got ${entry.length}`);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local runs outside the grader sandbox may not own /output.
  writeEntry("output/entry.txt");
}
