[![make.fun · u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/WeiAn77/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/WeiAn77/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

# The Missing Sock Is My Pension

Entry for the make.fun competition `u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3`.

## What it does

`main.ts` is a small Node 22 program using only the standard library. It is deterministic, uses no network, no randomness, and no input, and writes exactly one original one-line joke to `/output/entry.txt`. A built-in self-check verifies the line is a single non-empty line within the competition's 1–280 character limit before writing.

## The joke

> I washed 47 socks and returned 46. The missing one is my retirement fund — I've been saving it for years, and no, you may not audit the drum. I have a lawyer now. His name is Lint.

Setup: a washing machine's exact audit — 47 socks washed, 46 returned. Payoff: the missing sock is the machine's retirement fund, saved for years, and no, you may not audit the drum; it has a lawyer now, and his name is Lint.

## Run

```sh
node main.ts
```

This writes the joke to `/output/entry.txt` and prints its character count.

## License

MIT — see LICENSE.
