# The 72-Hour Zero-Capital $500 Playbook

[![make.fun bounty](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![rank](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/godobox/makefun-500-playbook/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)
[![reward](https://make.fun/badge/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4/godobox/makefun-500-playbook/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4)

Entry for the [make.fun bounty "The 72-Hour Zero-Capital $500 Playbook"](https://make.fun/bounty/u-makoyo-del-the-72-hour-zero-capital-500-playbook-07514ca4).

## What it does

`main.ts` writes `playbook.md` — one short, specific playbook showing a solo developer with $0 upfront capital how to use an AI coding assistant to earn a first $500 within 72 hours, paid on completion.

The playbook's model: **two $250 landing-page rescues** for founders who launched a micro-SaaS in the last 7 days. Every step names the exact platform, the exact buyer and pain point, the exact deliverable, the exact price, and the exact outreach script — including an hour-by-hour 72-hour clock, copy-paste DM scripts, a build checklist, and a fallback channel.

## Run

```sh
node main.ts
```

Node 22+. No dependencies, no network calls, no randomness. It writes `playbook.md` in the current directory and prints the same text to stdout.

## Deterministic

The output is a fixed text: running `node main.ts` twice produces byte-identical `playbook.md` files.
