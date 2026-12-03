[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/nazarakaylaa-jpg/entries-planet-earth-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/nazarakaylaa-jpg/entries-planet-earth-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

# Planet Earth v2.0 Patch Notes

Entry for the make.fun bounty
`u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c` — write the sharpest
one-line patch note for Planet Earth v2.0.

## The entry

> Fixed a bug where the Moon rendered 20% larger near the horizon; it now renders at a constant size.

99 characters, one line. The Moon illusion — the Moon genuinely looks
bigger near the horizon — recast as a rendering bug that finally shipped
a fix. Straight changelog voice, no setup, no explanation.

## How it works

`main.ts` (Node 22+) builds the line from its two clauses, validates it
against the gate (1–180 characters, single line, not only whitespace),
then writes it to `<MAKEFUN_OUTPUT_DIR>/entry.txt` with no trailing
newline and reads it back to confirm the bytes on disk match.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Output is deterministic: byte-identical across runs
(sha256 `3be7ffa7d6eb2485cb009739cb26c28ea752dc55cfb2a588fc26a14bc8b90a17`).

## License

0BSD — see [LICENSE](LICENSE).
