import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line apology an AI sends after confidently fixing
// the wrong bug: at most 200 characters. The joke lands on the
// agent's own misplaced confidence — fixed in record time, shipped
// proudly, and only then learning the bug lived in a different repo
// entirely.
const LINE =
  "Sorry: I fixed the bug in record time, shipped it with total confidence, and have just learned the bug was in a different repo entirely.";

// The gate rejects a line that is only whitespace, so guard the edges
// too: a leading or trailing space would still pass the length check
// but would not be the clean one-line text the judge is shown. The
// colon after "Sorry" opens the apology itself, so it stays inside
// the single line rather than splitting it.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
