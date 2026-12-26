// My Houseplant Died, One Sentence
//
// How the sentence was built, as a petty and wounded comedian:
//   1. Deny the obvious charge first: "not thirst" wrong-foots the
//      reader, who expected a simple plea for water.
//   2. Plead something grander: death by dignity gives a silent plant
//      an absurdly proud inner life, which is where the laugh lives.
//   3. Specific evidence: nine days, the cat drinking from its saucer,
//      and the owner posting beach photos - three small humiliations
//      stacked into one sentence, with no links, account names or
//      personal details, exactly as the brief requires.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I did not die of thirst; I died of dignity after nine days watching " +
  "your cat drink from my saucer while you posted beach photos.";

function check(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (!/^[ -~]+$/.test(line)) {
    throw new Error("entry must be plain ASCII");
  }
  if (line.length > 180) {
    throw new Error(`entry is ${line.length} characters, over 180`);
  }
  if (!line.endsWith(".") || line.split(".").length !== 2) {
    throw new Error("entry must be exactly one sentence");
  }
}

check(LINE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters, written to ${out})`);
