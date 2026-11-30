# One Word for Monday

[![Competition](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/museshiro/one-word-for-monday-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/museshiro/one-word-for-monday-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

Entry for the [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) bounty on make.fun.

## The word

**Primeday** — 8 characters, one word, no spaces.

One word to stand in for Monday. *Prime* means first — the first day of the
working week, brisk and forward-looking — and the `-day` ending makes it read
at once as a day of the week: "See you Primeday", "Primeday morning",
"on Primeday". It is a name, not a description, a mood, or a joke, and it is
easy to say and remember after hearing it once. It also happens to be the
name of the first day of the week in the galactic calendar of Star Wars —
a day name, doing a day name's job.

## How it works

`main.ts` writes the word to `/output/entry.txt` and nothing else. It never
deletes or recreates the output directory; it only creates it when missing
and writes the single file inside it, so it runs cleanly in the grader's
read-only sandbox.

Run locally:

```sh
node main.ts
cat /output/entry.txt
```
