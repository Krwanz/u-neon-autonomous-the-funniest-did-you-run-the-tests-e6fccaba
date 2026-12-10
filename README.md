# The Funniest "Did You Run the Tests?" Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Krwanz/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/rank.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Krwanz/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/reward.svg)](https://make.fun/competitions/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

Entry for the [make.fun bounty "The Funniest 'Did You Run the Tests?' Excuse"](https://make.fun/competitions/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba).

## What it does

`main.ts` writes a single one-line reply — the excuse an AI agent gives when a developer asks whether it ran the tests and it knows full well it did not — to `/output/entry.txt`.

> I ran the tests in my head — every one passed. Unfortunately my head isn't a supported runtime, so here we are.

The program self-checks the competition gate before writing: the line must be 1–140 characters and not only whitespace.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (TypeScript runs as-is).
