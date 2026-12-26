import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { library, render } from "../icons/skills/sunbeam-icons/scripts/library.mjs";
import { faviconLink, mark } from "../icons/skills/sunbeam-icons/scripts/brand.mjs";
import { styles, notices } from "./assets.mjs";

const read = (name) => readFileSync(join(import.meta.dirname, "src", name), "utf8");
const out = join(import.meta.dirname, "dist");
mkdirSync(out, { recursive: true });
const parts = execFileSync("python3", [join(import.meta.dirname, "art/avatar.py")], {
  encoding: "utf8",
});
const moduleText = `/*! Avatars v5 · AstraFoundry · MIT */
${read("traits.mjs")}
${read("renderer.mjs")}
const renderPortrait=createRenderer(${parts.trim()});

export function avatarPixels(seed, {size=384, antialias, ...overrides}={}) {
  return renderPortrait(avatarScene(seed, overrides),size,antialias);
}

export function avatarURL(seed, {size=128, antialias, ...overrides}={}) {
  const pixels = avatarPixels(seed, {size,antialias,...overrides});
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.getContext("2d").putImageData(new ImageData(pixels,size,size),0,0);
  return canvas.toDataURL("image/png");
}
`;
writeFileSync(join(out, "avatar.mjs"), moduleText);
const html = read("studio.html")
  .replace("<!-- favicon -->", faviconLink)
  .replace("<!-- mark -->", mark)
  .replace("/* styles */", () => styles)
  .replace("<!-- notices -->", () => `<!--\n${notices}\n-->`)
  .replaceAll(/<!-- icon:([a-z-]+) -->/g, (_, name) => render(library[name], 18))
  .replace("/* avatar */", () => moduleText)
  .replace("/* controls */", () => read("controls.js"));
writeFileSync(join(out, "avatar.html"), html);
