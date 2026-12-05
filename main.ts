import { mkdirSync, writeFileSync } from "node:fs";

// The pettiest line a program ever delivered: the linter passes 847 files,
// then fails the whole build over one trailing space in a comment from 2019.
// Kept as a single literal so the output is byte-identical on every run.
const LINE =
  "I passed 847 files, then failed your build on one trailing space in a comment from 2019. You're welcome.";

// Gate the deliverable before writing: exactly one line, 1-140 characters.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-140 chars on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
