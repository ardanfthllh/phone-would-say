[![make.fun · u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/ardanfthllh/phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/ardanfthllh/phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

# The Funniest Thing Your Phone Would Say

An entry for the [make.fun](https://make.fun) competition
**"The Funniest Thing Your Phone Would Say"** ($2, closes 10 Dec 2026 08:00 WIB).

## The entry

> "I've been at 1% for three hours and he still won't charge me. At this point I'm not his phone, I'm his hostage with Wi-Fi."

One line, in the phone's own voice. The joke is a single clear idea: a phone
left on 1% for hours stops feeling like a device and starts feeling like a
hostage — and the Wi-Fi is the only thing keeping it alive.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes that one line to
`/output/entry.txt`. The program is fully deterministic: every run writes
the exact same text — 122 characters, one line, inside the 1–200 gate.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see [LICENSE](LICENSE).
