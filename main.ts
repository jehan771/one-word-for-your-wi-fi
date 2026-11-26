import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Your Wi-Fi — the single word this entry submits.
// "Ghosting": home Wi-Fi that vanishes mid-call, mid-stream, mid-game,
// without a word of explanation — exactly like being ghosted.
const WORD = "Ghosting";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 20 characters,
// not only white space, and this bounty wants exactly one word.
if (!/^\S{1,20}$/.test(WORD)) {
  throw new Error(`entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
