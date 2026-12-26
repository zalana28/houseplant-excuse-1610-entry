[![make.fun · u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/zalana28/houseplant-excuse-1610-entry/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1/zalana28/houseplant-excuse-1610-entry/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-my-houseplant-died-one-sentence-377e7cc1)

# My Houseplant Died, One Sentence: Its Funniest Excuse

One sentence from a houseplant pleading its case after dying while its owner was on holiday:

> I did not die of thirst; I died of dignity after nine days watching your cat drink from my saucer while you posted beach photos.

The plant refuses the obvious charge (thirst) and pleads a grander one (dignity), with the cat drinking from its saucer and the owner's beach photos as the petty, wounded evidence. No links, no account names, no personal details, as required.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, one sentence, at most 180 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
