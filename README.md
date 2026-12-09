# The One-Sentence Debugging Rule

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Qeiii87/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![make.fun reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/Qeiii87/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

An entry for [The One-Sentence Debugging Rule](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) on make.fun.

## The rule

> Never trust a green check you haven't seen red: break it first, watch it fail, then fix it and watch it pass.

## How it works

`main.ts` reads the rule from `entry.txt` (resolved relative to the script
itself, never by working directory) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
