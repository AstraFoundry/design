import { readFile } from "node:fs/promises";
import path from "node:path";
import { iconCatalog } from "@astrafoundry/design/icons/catalog";

export const findIcon = (name: string) => iconCatalog.find((icon) => icon.name === name);

/** The icon's static SVG, as the package ships it; read at build time. */
export async function readIconSvg(name: string) {
  const file = path.join(
    process.cwd(),
    "..",
    "..",
    "packages",
    "web",
    "icons",
    "svg",
    `${name}.svg`,
  );
  return (await readFile(file, "utf8")).trim();
}
