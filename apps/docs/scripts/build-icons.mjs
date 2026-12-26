// Regenerate the docs favicon and opaque home-screen artwork from the same mark.
import { writeFile } from "node:fs/promises";
import sharp from "sharp";
import { favicon, slice } from "../../../packages/icons/skills/sunbeam-icons/scripts/brand.mjs";

await writeFile(new URL("../app/icon.svg", import.meta.url), favicon + "\n");

for (const [file, size] of [
  ["app/apple-icon", 180],
  ["public/icon-192", 192],
  ["public/icon-512", 512],
]) {
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-20 -20 140 140">
    <rect x="-20" y="-20" width="140" height="140" fill="#faf8f5"/>
    <g fill="#14110f">
      <path d="${slice}"/>
      <path d="${slice}" transform="rotate(180 50 50)"/>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(artwork)).removeAlpha().png().toBuffer();
  await writeFile(new URL(`../${file}.png`, import.meta.url), png);
}
