import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The funniest thing my washing machine would say, round 3.
// One first-person line from inside the drum: the gym clothes confess,
// the machine rinses, and — unlike the old "rinse and repeat" — it never repeats.
const ENTRY =
  "Inside this drum, your gym clothes confessed everything. I rinse. I don't repeat.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

const charCount = [...ENTRY].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `entry is ${charCount} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
// The gate counts characters, but keep the UTF-8 bytes sane too: no
// multi-byte surprise should ever push the file past the gate.
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (byteCount > MAX_CHARS) {
  throw new Error(`entry is ${byteCount} bytes, over the ${MAX_CHARS} cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read it back: the file on disk must be byte-for-byte the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry line");
}
console.log(`wrote ${charCount} chars to /output/entry.txt`);
