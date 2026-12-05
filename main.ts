// The Pettiest Line a Program Ever Delivered — entrypoint.
// Writes the one-line entry (137 chars, within the 140-char cap) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const SEGMENT_HEAD =
  "Windows updated at 3 a.m., restarted my laptop, and reopened the 47 tabs I had just closed — ";
const SEGMENT_TAIL = 'including the one that asked "Are you sure?"';
const LINE = SEGMENT_HEAD + SEGMENT_TAIL;

const OUTPUT_FILE = "entry.txt";
const entryNest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(entryNest, { recursive: true });
writeFileSync(`${entryNest}/${OUTPUT_FILE}`, LINE, "utf8");
console.log(LINE);
