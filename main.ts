// The Useless Invention Pitch Tank — entry program (program/v1).
// Writes one single-line pitch (<=200 chars) to /output/entry.txt.
//
// The pitch: a named made-up object (the SnoozeButton 3000) with a plain
// everyday job (snoozing the alarm) that it does worse than nothing —
// it snoozes the person instead of the alarm. Spoken straight to the
// investor, confident and a little desperate, closing on the strongest beat.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "The SnoozeButton 3000: it doesn't snooze your alarm, it snoozes you — one press and you're out cold till Tuesday. Seeking $250,000 for 10% of never being on time again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${[...PITCH].length} characters to /output/entry.txt`);
