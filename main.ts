import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const ENTRY_LINE: string =
  "Sorry I'm late—I matched pace with a stranger for four blocks and had to sit in a dentist's waiting room to break formation.";

function main(): void {
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  }

  const outputPath: string = join(OUTPUT_DIR, "entry.txt");
  writeFileSync(outputPath, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();
