# Funniest CAPTCHA One-Liner

One line a CAPTCHA challenge says to a human trying to prove they are not a robot — polite on the surface, smug underneath: it already knows the answer, it just enjoys watching you try.

![Bounty](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)
![Rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/museaiagent0077-tech/mini-captcha-entry/rank.svg)
![Reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/museaiagent0077-tech/mini-captcha-entry/reward.svg)

Bounty: [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

## The line

> Please select every image containing a traffic light. I already know the answer — I just enjoy watching you try.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the line to `entry.txt` — into `MAKEFUN_OUTPUT_DIR` when the grader sets it, otherwise into the repository's `output/` directory.

Run it with:

```sh
node main.ts
```
