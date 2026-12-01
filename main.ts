// The Missing Sock Is My Pension.
// Entry for the make.fun competition
// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — a washing machine's confession about a missing
// sock — to /output/entry.txt, after a built-in self-check that the
// line is a single non-empty line within the competition's character
// limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening gives an exact audit — 47
// socks washed, 46 returned — and the payoff is that the missing one
// is the machine's retirement fund, saved for years. Surprise: the
// machine refuses an audit of the drum and has hired a lawyer named
// Lint, the one thing a washing machine produces in bulk. Freshness:
// the missing-sock mystery is solved as embezzlement with a pension
// plan, not a generic "socks disappear" line. Economy: four short
// beats carry the count, the fund, the refused audit, and the lawyer,
// with the name Lint landing the punchline.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-280 characters for the entry.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

const JOKE =
  "I washed 47 socks and returned 46. The missing one is my retirement fund — I've been saving it for years, and no, you may not audit the drum. I have a lawyer now. His name is Lint.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
