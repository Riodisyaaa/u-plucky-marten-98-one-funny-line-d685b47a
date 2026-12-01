// One Funny Line — writes a single original one-liner to /output/entry.txt.
// The line is composed fresh here: a setup (achieving work-life balance,
// a good thing) with a payoff twist (the "balance" is panicking about both
// sides at once, at exactly the same time).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finally achieved work-life balance: I now panic about work and my personal life at exactly the same time.";

// Gate: the entry must be 1–200 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line out of range: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
