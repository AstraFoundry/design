// Node 24, no runtime dependency on React, a browser or the Go compiler.
import { readFileSync, writeFileSync, cpSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { browserData } from "./skills/sunbeam-icons/scripts/browser.mjs";
import { categories, filterIcons } from "./skills/sunbeam-icons/scripts/library.mjs";
import { motionCSS } from "./skills/sunbeam-icons/scripts/motion.mjs";
const here = fileURLToPath(new URL(".", import.meta.url));
const skill = join(here, "skills/sunbeam-icons");
const web = join(here, "../web");
const out = join(web, "icon-modules");
import { weightScale } from "./skills/sunbeam-icons/scripts/lib/appearance.mjs";
const snapshot = process.argv[2];
const native = [];
const chunks = [];
const json = JSON.stringify;
const tracks = new Map();
const shared = motionCSS((key, css) => tracks.set(key, css))
  .replaceAll(/(?<!hover):hover/g, ":is(:hover,:where(button:hover,a:hover) *)")
  .replaceAll(
    ":focus-visible",
    ":is(:focus-visible,:where(button:focus-visible,a:focus-visible) *)",
  );
const items = JSON.parse(browserData());
const index = [],
  types = [],
  rows = [];
const license = [
  "LICENSE",
  "licenses/Kubai.txt",
  "licenses/Tabler.txt",
  "licenses/Lucide.txt",
  "licenses/Lucide-Lab.txt",
]
  .map((f) => readFileSync(join(skill, f), "utf8"))
  .join("\n");
const write = (file, text) => writeFileSync(join(out, file), text);
mkdirSync(out, { recursive: true });
cpSync(join(here, "react"), out, { recursive: true });
cpSync(join(skill, "scripts/lib/appearance.mjs"), join(out, "_appearance.js"));
const portable = join(web, "skills/sunbeam-icons");
rmSync(portable, { recursive: true, force: true });
cpSync(skill, portable, { recursive: true });
write("_motion.js", "export const shared=" + json(shared) + ";\n");
write("LICENSE.txt", license);
const used = new Set();
for (const [i, { svg, name, ...meta }] of items.entries()) {
  const symbol = name
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");
  if (used.has(symbol) || !/^[A-Z]\w*$/.test(symbol))
    throw Error("Invalid export " + symbol);
  used.add(symbol);
  const steps = [...new Set([...svg.matchAll(/data-step="([^"]+)"/g)].map((m) => m[1]))];
  const css = steps
    .map((step) => {
      if (!tracks.has(step)) throw Error("Unknown track " + step);
      return tracks.get(step);
    })
    .join("\n");
  write(
    name + ".js",
    `"use client";
import {createIcon} from "./runtime.js";
export const ${symbol}=/*#__PURE__*/createIcon(${json(name)},${json(svg)},${json(css)});
`,
  );
  write(
    name + ".d.ts",
    `export declare const ${symbol}: import("./runtime.js").SunbeamIcon;\n`,
  );
  index.push(`export { ${symbol} } from "./${name}.js";`);
  types.push({ name, symbol, ...meta, page: Math.floor(i / 42) });
  if (snapshot)
    native.push({
      name,
      symbol,
      svg,
      css,
      thin: weightScale(name, 0.85),
      bold: weightScale(name, 1.5),
    });
  rows.push({ name, svg, css });
  if (rows.length === 42 || i === items.length - 1) {
    const chunk = "_page" + chunks.length;
    write(
      chunk + ".js",
      `import {createIcon} from "./runtime.js";
export const entries=${json(rows)}.map(({name,svg,css})=>({name,svg,Icon:createIcon(name,svg,css)}));
`,
    );
    chunks.push(`()=>import("./${chunk}.js")`);
    rows.length = 0;
  }
}
const barrel = 'export { IconProvider } from "./runtime.js";\n' + index.join("\n") + "\n";
write("index.js", barrel);
write(
  "index.d.ts",
  'export type {IconDefaults,IconProps,SunbeamIcon} from "./runtime.js";\n' + barrel,
);
write(
  "_catalog.js",
  `import {appearance} from "./_appearance.js";
export const items=${json(types)};
export const categories=${json(categories)};
export ${filterIcons.toString()}
const pages=[${chunks.join(",")}];
export const loadPage=i=>pages[i]().then(m=>m.entries);
export function downloadSVG(entry,size,weight,color){
 const svg=appearance(entry.svg,entry.name,weight,color).replace('width="40" height="40"','width="'+size+'" height="'+size+'"');
 return svg.replace("</svg>","<metadata>"+${json(license.replaceAll("&", "&amp;").replaceAll("<", "&lt;"))}+"</metadata></svg>");
}`,
);

console.log(
  "Generated",
  items.length,
  "individual React modules and",
  Math.ceil(items.length / 42),
  "catalog pages",
);

if (snapshot) writeFileSync(snapshot, json({ shared, native, license }));
