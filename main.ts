import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE: string =
  "At 1% my phone died mid-goodbye and left her with 'I sti', the most romantic thing a battery has ever done for me.";

const target: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE + "\n", "utf8");

console.log(LINE.length);