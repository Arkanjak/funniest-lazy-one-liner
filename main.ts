import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I got a standing desk for my health, then sat on the floor next to it because raising it felt like a whole project.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 characters, got ${line.length}`);
}

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {
    const fallbackDir = join(import.meta.dirname, "output");
    mkdirSync(fallbackDir, { recursive: true });
    writeFileSync(join(fallbackDir, "entry.txt"), line + "\n", "utf8");
  }
}

writeEntry();
console.log(line);
