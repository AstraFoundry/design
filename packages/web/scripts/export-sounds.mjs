#!/usr/bin/env node
// After the package build, run node scripts/export-sounds.mjs <output-directory>.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { encodeWav, soundCatalog, soundNames } from "../dist/sounds/index.js";

const dir = process.argv[2];
if (!dir) throw new Error("Provide an output directory for the WAV files");

const entries = [];
for (const material of ["flat", "raised"]) {
  await mkdir(join(dir, material), { recursive: true });
  for (const name of soundNames) {
    const path = `${material}/${name}.wav`;
    const wav = encodeWav(name, material);
    await writeFile(join(dir, path), wav);
    entries.push({
      name,
      material,
      ...soundCatalog[name],
      path,
      durationMs: Math.round((wav.byteLength - 44) / 96),
    });
  }
}
const catalog = { sampleRate: 48000, channels: 1, bitsPerSample: 16, entries };
await writeFile(join(dir, "manifest.json"), JSON.stringify(catalog, null, 2) + "\n");
console.log(`Exported ${entries.length} WAV files to ${dir}`);
