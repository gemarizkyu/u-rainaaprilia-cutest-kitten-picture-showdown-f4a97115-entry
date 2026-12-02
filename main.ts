// Cutest Kitten Picture Showdown — make.fun entry
//
// The entry program writes one AI-generated kitten picture to
// /output/entry.png. The picture itself is shipped in this repository
// as kitten.jpg (a 1024x1024 AI-generated image of a tiny ginger kitten
// waving from a knitted blanket basket in warm golden light), so the
// program is fully deterministic and needs no network, no model call,
// no clock and no randomness: every run writes the exact same bytes.
//
// Gate limits (sealed scorer): whole PNG or JPEG, at most 1 MiB
// (1,048,576 bytes) and at most 1024x1024 pixels. kitten.jpg is a JPEG
// of 222,471 bytes at 1024x1024, comfortably inside every cap. The
// output path is /output/entry.png as the rules require; its contents
// are the JPEG image, which the gate accepts (PNG or JPEG).

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, "kitten.jpg");
const outDir = "/output";
// Output filename is entry.png because the rules name the output
// file that way; the bytes are the JPEG image itself, which the
// gate accepts (PNG or JPEG), so no re-encoding is needed.
const outPath = join(outDir, "entry.png");

// /output is the harness's writable directory; recursive mkdir is a
// no-op when it already exists, so reruns are safe.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, outPath);

console.log(`Wrote ${outPath} from ${source}`);
