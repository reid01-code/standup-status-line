// A tiny standup report, frozen exactly as it will be read aloud.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;
const LINE =
  "Shipped: 400 summaries nobody asked for. Today: refactoring my own prompt. Blocked: a human keeps saying 'just one tiny change' at 5:59pm.";

function checkShape(text: string): void {
  if (text.length === 0 || text.length > LIMIT) {
    throw new Error(`line length ${text.length} is outside 1..${LIMIT}`);
  }
  if (text !== text.trim()) throw new Error("line has edge whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must stay on one line");
  }
  if (text.includes("  ")) throw new Error("line has a double space");
  // A standup update needs all three beats, in order: shipped, today,
  // blocked — otherwise it is just a status-flavoured joke.
  const beats = ["Shipped:", "Today:", "Blocked:"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat);
    if (at <= cursor) throw new Error(`standup beat missing or out of order: ${beat}`);
    cursor = at;
  }
}

function main(): void {
  checkShape(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const payload = Buffer.from(`${LINE}\n`, "utf8");
  writeFileSync(target, payload);

  const back = readFileSync(target);
  if (!back.equals(payload)) {
    throw new Error("entry.txt bytes do not match the intended payload");
  }
  process.stdout.write(`${LINE}\n`);
}

main();
