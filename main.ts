// Friday Ship Lie-Off entry: one self-deceptive line about shipping on a Friday.
// Gate: /output/entry.txt must hold exactly one non-blank UTF-8 line of 1 to 140 characters.
// Determinism: the same fixed line is written on every run, with no input, network, clock, or randomness.
// The program writes no trailing newline, so the file's character count is the line's character count alone.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "I'll ship it at 4:59 — if it breaks over the weekend, it technically counts as Monday's problem, not mine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
