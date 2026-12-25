#!/usr/bin/env node
// Pure-Node check run during `pnpm check`: ensures every route in zh and en
// has a 1200x630 JPEG Open Graph image under apps/docs/public/og/.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ogRoot = fileURLToPath(new URL("../public/og/", import.meta.url));
const contentRoot = fileURLToPath(new URL("../content/docs/", import.meta.url));

/** Read JPEG width/height directly from SOF0/SOF1/SOF2 marker bytes. */
function readJpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 8) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: buf.readUInt16BE(i + 5),
        width: buf.readUInt16BE(i + 7),
      };
    }
    i += 2 + len;
  }
  return null;
}

const slugsIn = (dir) =>
  readdirSync(`${contentRoot}${dir}`)
    .filter((f) => f.endsWith(".mdx") && !f.endsWith(".en.mdx"))
    .map((f) => f.slice(0, -4))
    .sort();

const expected = [];
for (const lang of ["zh", "en"]) {
  expected.push(`${lang}/home.jpg`, `${lang}/icons.jpg`, `${lang}/avatars.jpg`, `${lang}/docs/index.jpg`);
  for (const slug of slugsIn("foundations")) {
    expected.push(`${lang}/docs/foundations/${slug}.jpg`);
  }
  for (const slug of slugsIn("components")) {
    expected.push(`${lang}/docs/components/${slug}.jpg`);
  }
}

const problems = [];
for (const rel of expected) {
  const full = `${ogRoot}${rel}`;
  if (!existsSync(full)) {
    problems.push(`missing OG image: public/og/${rel}`);
    continue;
  }
  const size = readJpegSize(readFileSync(full));
  if (!size || size.width !== 1200 || size.height !== 630) {
    problems.push(
      `invalid OG image dimensions for public/og/${rel}: ${size ? `${size.width}x${size.height}` : "not a JPEG"}`,
    );
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${expected.length} OG images verified (1200x630 JPEG)`);
