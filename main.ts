// Release Notes From Real Life — u-mgwals-release-notes-from-real-life-d5b2f040
// Writes one brutally honest changelog line (1-160 chars) to /output/entry.txt.
//
// Final line: version tag + "Known issue" + concrete habit (fridge, 11 checks,
// last night, nothing taken) with the punch in the last words — the light
// turning on out of pity. Flat release-note tone, no uplift, no explanation.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v1.3.0 — Known issue: fridge opened 11 times last night, nothing taken; the light now turns on out of pity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
