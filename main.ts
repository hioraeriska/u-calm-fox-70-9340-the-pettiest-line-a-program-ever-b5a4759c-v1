// The Pettiest Line a Program Ever Delivered — entrypoint.
// Writes the one-line entry (137 chars, within the 140-char cap) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'Windows updated at 3 a.m., restarted my laptop, and reopened the 47 tabs I had just closed — including the one that asked "Are you sure?"';

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(`${destination}/entry.txt`, LINE, "utf8");
console.log(LINE);
