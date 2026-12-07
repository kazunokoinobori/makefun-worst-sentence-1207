// The worst sentence in a code review.
//
// A reviewer naming the exact variable: `data2` quietly proves a `data1`
// existed, and the horror is having to live with that knowledge.
// Specific, said in one breath, no stock complaint about compiling or tests.
// Writes the line to /output/entry.txt (the gate wants 1-280 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You named the variable `data2` and now I have to live with knowing there was a `data1`.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
