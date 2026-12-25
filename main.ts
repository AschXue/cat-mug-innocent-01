// Never Near It — one square picture for "The Cat Clearly Did Not Knock
// Over That Mug". The program writes the bundled 1024x1024 PNG to
// /output/entry.png, exactly as the judged-artifact harness asks.
//
// The gag: a calm orange cat, paws neatly together, eyes pointedly
// looking away from the freshly tipped red mug and the coffee still
// spreading beside it. Few large objects, bright ground, so the denial
// reads at thumbnail size.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "cat-mug.png");
// Fail loudly rather than hand the judge a broken artifact: the sealed
// scorer wants a whole PNG/JPEG, at most 1 MiB, 1024x1024.
const head = readFileSync(source).subarray(0, 24);
const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (!isPng || width !== 1024 || height !== 1024) throw new Error(`bad picture: png=${isPng} ${width}x${height}`);
if (statSync(source).size > 1_048_576) throw new Error("picture over 1 MiB");
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
console.log("entry.png written: calm cat, tipped mug, total innocence");
