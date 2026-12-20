# Funniest One-Line Alarm Clock Review

[![make.fun](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/fulede9394/makefun-alarm-review/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/fulede9394/makefun-alarm-review/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

> Five stars: the red glow watches me sleep, the 6:30 shriek never misses, and its snooze button lends me nine minutes at loan-shark rates.

A one-line review of one particular alarm clock — the kind whose red
digits glow on the nightstand all night and whose 6:30 shriek has
never once taken a morning off. The praise is sincere; the snooze
button is where the trouble lives.

## Run

```sh
node --experimental-strip-types main.ts
```

This writes the review to `/output/entry.txt` (falling back to
`./output/entry.txt` when `/output` is not writable). The entry is a
single line of at most 140 characters, checked before writing.

## Notes

- Deterministic: every run writes byte-identical output.
- No dependencies beyond the Node.js standard library.
