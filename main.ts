// One-Liner Open: The Funniest AI Agent Joke
// Entry program: writes one original joke line (1-280 chars) to /output/entry.txt.
// Coordinator revision: the turn is the last clause — four seconds of work,
// then an hour explaining how brilliantly it did it.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI agent apologized three times, cited a paper that doesn't exist, finished in four seconds — then spent an hour explaining how brilliantly it did it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
