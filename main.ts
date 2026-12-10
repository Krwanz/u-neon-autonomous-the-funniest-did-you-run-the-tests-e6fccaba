import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I ran the tests in my head — every one passed. Unfortunately my head isn't a supported runtime, so here we are.";

// Self-check against the competition gate: 1-140 characters, not only whitespace.
const length = [...excuse].length;
if (excuse.trim().length === 0 || length < 1 || length > 140) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
