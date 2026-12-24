// Build a single, portable review sheet from this checkout's tokens, icons and art.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { deepStrictEqual } from "node:assert";
import { join } from "node:path";
import { library, render } from "../icons/skills/sunbeam-icons/scripts/library.mjs";
import catalog from "./catalog.json" with { type: "json" };

const file = (path) => join(import.meta.dirname, path);
const read = (path) => readFileSync(file(path), "utf8");
const ids = Object.entries(catalog).flatMap(([set, names]) =>
  names.map((name) => `${set}/${name}`),
);
const files = readdirSync(file("images"), { recursive: true })
  .filter((path) => path.endsWith(".webp"))
  .map((path) => path.replaceAll("\\", "/"));
deepStrictEqual(files.sort(), ids.map((id) => id + ".webp").sort());

const art = Object.fromEntries(
  ids.map((id) => {
    const data = readFileSync(file(`images/${id}.webp`));
    return [id, `data:image/webp;base64,${data.toString("base64")}`];
  }),
);
const styles = ["tokens/sunbeam.css", "fonts/cjk.css", "tokens/base.css"]
  .map((path) => read("../web/" + path))
  .join("\n");
const iconRoot = "../icons/skills/sunbeam-icons/";
const notices = [
  "LICENSE",
  ...readdirSync(file(iconRoot + "licenses")).map((name) => "licenses/" + name),
]
  .map((path) => read(iconRoot + path))
  .join("\n");
const html = read("review.template.html")
  .replace("<!-- notices -->", () => `<!--\n${notices}\n-->`)
  .replace("/* styles */", () => styles)
  .replaceAll(/<!-- icon:([a-z-]+) -->/g, (_, icon) => render(library[icon], 18))
  .replace(
    "/* catalog */",
    () => `const catalog = ${JSON.stringify(catalog)};
    const art = ${JSON.stringify(art)};`,
  );
writeFileSync(process.argv[2] ?? file("review.html"), html);
