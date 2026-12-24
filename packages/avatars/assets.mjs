import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const file = (path) => join(import.meta.dirname, path);
const read = (path) => readFileSync(file(path), "utf8");

export const styles = ["tokens/sunbeam.css", "fonts/cjk.css", "tokens/base.css"]
  .map((path) => read("../web/" + path))
  .join("\n");
const iconRoot = "../icons/skills/sunbeam-icons/";
export const notices = [
  "LICENSE",
  ...readdirSync(file(iconRoot + "licenses")).map((name) => "licenses/" + name),
]
  .map((path) => read(iconRoot + path))
  .join("\n");
