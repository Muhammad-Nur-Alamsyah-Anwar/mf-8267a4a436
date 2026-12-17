import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, `${text}\n`, "utf8");
}

const umbrellaExcuse =
  "I didn't run off, I snitched on the wind and entered witness protection. Your grip cracked two of my ribs, and the puddle on 5th actually appreciates me. Don't wait up.";

writeEntry(umbrellaExcuse);
