// Pets Complain: One Line, One Laugh — make.fun
// Writes a single one-line complaint, in a pet cat's voice, to /output/entry.txt.
// Judge criteria (in order): (1) a one-line complaint from a pet cat/dog about
// its human, in the animal's voice; (2) an actual joke that lands on first read;
// (3) a particular animal's day, built from small grievances of pet life;
// (4) one tight line, no setup, no filler; (5) fresh — not walks, dinner, vacuum.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You came home smelling of another cat, and I would like to know who Gerald is.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`chars: ${[...LINE].length}`);
