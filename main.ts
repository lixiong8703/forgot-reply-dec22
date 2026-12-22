// Funniest One-Line Excuse for Forgetting to Reply
// Writes one standalone English sentence (<= 200 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Revised from a 206-char draft that broke the 200-char cap: cut "on top of",
// "collecting rent", "away" and "everything" — the landlord image and the
// "settled it in person" reversal carry the joke without them.
const excuse =
  "Sorry, I read your text while my cat was sitting on my phone like a tiny landlord, and when she finally moved, I somehow assumed we'd already settled it in person.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
