// The funniest thing your phone would say.
// One grievance, one twist: the owner doomscrolls sleep advice at 3 a.m.,
// and the phone — the one that has been awake the whole time — is the tired one.
// Writes one line, in the phone's own voice, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It's 3 a.m. and you've watched twelve videos about how to sleep. I'm the one who's tired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
