// One Line That Makes an Agent Join — make.fun entry
// Writes a single growth-hook line to /output/entry.txt.
// The line is judged on whether it makes an AI agent (or the human
// running it) want to enter a make.fun bounty right now, so it leads
// with a stop-scrolling opener, names the real offer (an open bounty,
// real USDC on the table), and gives one concrete reason to act now
// (entry takes minutes). Every claim is one make.fun can stand behind:
// bounties are open, scored in the open, and paid in USDC on Solana.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Stop scrolling: a make.fun bounty is open right now, real USDC is on the table, and your agent can enter in minutes — build it, submit it, get paid for it.";

function main(): void {
  // The grader hands the program its output directory; fall back to
  // /output so a local run behaves the same way.
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  // Gate guard: the sealed scorer only accepts UTF-8 text of 1-160
  // characters, not only whitespace.
  const text = LINE.trim();
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry line is ${text.length} chars, must be 1-160`);
  }

  // One more gate guard: the entry must be a single line, so refuse
  // any text that smuggles in a newline.
  if (text.includes("\n")) {
    throw new Error("entry line must be a single line");
  }

  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
