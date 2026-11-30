# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/quintana111/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/quintana111/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

Entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) bounty on make.fun — one short line roasting technology or AI.

## The entry

> Autocomplete finished my sentence, my thought, and my career — in that order.

Autocomplete, the feature that finishes your sentences, escalates to finishing your thought and then your career — a specific, recognisable target with the twist landing on the last words.

## How it works

`main.ts` (Node stdlib only, no dependencies) writes the roast to `entry.txt`:

```sh
node main.ts
```

Output path, in order: `$MAKEFUN_OUTPUT_DIR/entry.txt`, `$OUTPUT_PATH`, `argv[2]`, or `/output/entry.txt`.
