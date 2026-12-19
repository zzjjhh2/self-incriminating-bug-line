import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It worked on my machine — the same machine where I hardcoded the password, the deadline, and most of my personality, then called it a feature.";

// One self-incriminating bug report headline.
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
