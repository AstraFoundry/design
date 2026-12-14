#!/usr/bin/env node
// Builds Sunbeam's icons from their sources in icons/src: each icon's parts
// are compiled to two outlines (icons/lib/compile.mjs) and written as
//   icons/svg/<name>.svg                static SVG files
//   icons/manifest.json                 names, kinds, tags and export names
//   src/icons/index.ts                  the React components (XxxIcon)
//   src/icons/catalog.ts                every icon with its names and tags
//   ../mygo/sunbeam/icons_gen.go        the MyGo icons (IconXxx)
//   skills/sunbeam-icons/SKILL.md       its spec and icon tables
//
//   node scripts/icons.mjs                     write them all
//   node scripts/icons.mjs --check             exit 1 when any is out of date or an icon has a lint error
//   node scripts/icons.mjs lint [names]        print every finding
//   node scripts/icons.mjs sheet [names] [--out file.png] [--scale 2]
//                                              draw a contact sheet to look at, with its findings beside it
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compile } from "../icons/lib/compile.mjs";
import { lint } from "../icons/lib/lint.mjs";
import { CATEGORIES, SIZES, SPEC } from "../icons/spec.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts) => path.join(root, ...parts);
const srcDir = at("icons/src");
const svgDir = at("icons/svg");
const manifestPath = at("icons/manifest.json");
const reactPath = at("src/icons/index.ts");
const catalogPath = at("src/icons/catalog.ts");
const goPath = at("../mygo/sunbeam/icons_gen.go");
const skillPath = at("skills/sunbeam-icons/SKILL.md");

/** kebab-case to PascalCase. */
export const pascal = (name) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

export const reactName = (name) => `${pascal(name)}Icon`;
export const goName = (name) => `Icon${pascal(name)}`;

/** Every icon source, sorted by name, with its compiled outlines. */
export async function loadIcons(only) {
  const files = readdirSync(srcDir)
    .filter((file) => file.endsWith(".mjs"))
    .sort();
  const icons = [];
  for (const file of files) {
    const name = file.slice(0, -4);
    if (only?.length && !only.includes(name)) continue;
    if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
      throw new Error(`Icon file names are kebab-case: ${file}`);
    }
    const url = pathToFileURL(path.join(srcDir, file));
    url.search = `?t=${Date.now()}`;
    const icon = { name, ...(await import(url.href)).default };
    icons.push({ ...icon, compiled: compile(icon) });
  }
  if (only?.length) {
    const missing = only.filter((name) => !icons.some((icon) => icon.name === name));
    if (missing.length) throw new Error(`No icon source for: ${missing.join(", ")}`);
  }
  return icons;
}

export function renderSvg({ compiled }) {
  const paths = [
    compiled.loPath && `<path fill-opacity="${SPEC.lo}" d="${compiled.loPath}"/>`,
    compiled.hiPath && `<path d="${compiled.hiPath}"/>`,
  ].filter(Boolean);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">${paths.join("")}</svg>\n`;
}

export function renderManifest(icons) {
  return `${JSON.stringify(
    {
      grid: SPEC.grid,
      lo: SPEC.lo,
      categories: CATEGORIES,
      icons: icons.map(({ name, kind, category, zh, tags }) => ({
        name,
        kind,
        category,
        zh,
        tags,
        react: reactName(name),
        go: goName(name),
      })),
    },
    null,
    2,
  )}\n`;
}

export function renderReact(icons) {
  const lines = [
    "// Generated from icons/src by `node scripts/icons.mjs`; do not edit.",
    "// Draw a new icon with the sunbeam-icons skill, then rebuild.",
    "",
    'import { createIcon } from "./create-icon.js";',
    "",
    'export { createIcon, ICON_LO, type IconProps } from "./create-icon.js";',
    "",
  ];
  for (const { name, zh, compiled } of icons) {
    lines.push(
      `/** ${zh} · ${name} */`,
      `export const ${reactName(name)} = /* @__PURE__ */ createIcon(`,
      `  ${JSON.stringify(name)},`,
      `  ${JSON.stringify(compiled.loPath)},`,
      `  ${JSON.stringify(compiled.hiPath)},`,
      ");",
      "",
    );
  }
  return lines.join("\n");
}

/** The catalog: every icon with its name, kind, Chinese name and tags, for pickers and galleries. */
export function renderCatalog(icons) {
  const lines = [
    "// Generated from icons/src by `node scripts/icons.mjs`; do not edit.",
    "// Importing the catalog brings in every icon; import single icons from ./index.js.",
    "",
    'import type { ComponentType } from "react";',
    'import * as icons from "./index.js";',
    'import type { IconProps } from "./index.js";',
    "",
    "export interface CatalogIcon {",
    "  /** The icon's name, as its file in icons/src and its static SVG. */",
    "  name: string;",
    '  /** "object": two tones; "symbol": a line in the high tone. */',
    '  kind: "object" | "symbol";',
    "  /** The category the icon browser files it under: a key of iconCategories. */",
    "  category: IconCategory;",
    "  /** Its Chinese name. */",
    "  zh: string;",
    "  /** Words to search it by. */",
    "  tags: readonly string[];",
    "  Icon: ComponentType<IconProps>;",
    "}",
    "",
    "/** The icon browser's categories, in order, with their Chinese and English names. */",
    `export const iconCategories = ${JSON.stringify(CATEGORIES, null, 2).replace(/"(\w+)":/g, "$1:")} as const;`,
    "",
    "export type IconCategory = keyof typeof iconCategories;",
    "",
    "export const iconCatalog: readonly CatalogIcon[] = [",
  ];
  for (const { name, kind, category, zh, tags } of icons) {
    lines.push(
      `  { name: ${JSON.stringify(name)}, kind: ${JSON.stringify(kind)}, category: ${JSON.stringify(category)}, zh: ${JSON.stringify(zh)}, tags: ${JSON.stringify(tags)}, Icon: icons.${reactName(name)} },`,
    );
  }
  lines.push("];", "");
  return lines.join("\n");
}

export function renderGo(icons) {
  const lines = [
    "// Code generated by packages/web/scripts/icons.mjs from packages/web/icons/src. DO NOT EDIT.",
    "",
    "package sunbeam",
    "",
    'import "github.com/egoist/mygo/ui"',
    "",
  ];
  for (const { name, zh, compiled } of icons) {
    lines.push(
      `// ${goName(name)} is Sunbeam's ${name} icon (${zh}).`,
      `var ${goName(name)} = newIcon(${JSON.stringify(compiled.loPath)}, ${JSON.stringify(compiled.hiPath)})`,
      "",
    );
  }
  lines.push(
    '// IconsByName holds every icon by its name in the manifest, such as "folder".',
    "var IconsByName = map[string]*ui.SVG{",
  );
  // gofmt aligns the values of a map literal one column past its longest key.
  const width = Math.max(...icons.map(({ name }) => JSON.stringify(name).length + 1));
  for (const { name } of icons) {
    lines.push(`\t${`${JSON.stringify(name)}:`.padEnd(width)} ${goName(name)},`);
  }
  lines.push("}", "");
  return lines.join("\n");
}

const SPEC_START = "<!-- icons:spec:start -->";
const SPEC_END = "<!-- icons:spec:end -->";
const LIST_START = "<!-- icons:list:start -->";
const LIST_END = "<!-- icons:list:end -->";

function between(text, start, end, body) {
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a < 0 || b < a) throw new Error(`The icons skill needs ${start} and ${end}`);
  return `${text.slice(0, a + start.length)}\n\n${body}\n\n${text.slice(b)}`;
}

export function renderSkill(skill, icons) {
  const rows = [
    ["Grid", `${SPEC.grid} × ${SPEC.grid} viewBox`],
    [
      "Inset",
      `nothing past ${SPEC.inset} from the edge (live area ${SPEC.inset}–${SPEC.grid - SPEC.inset})`,
    ],
    [
      "Body growth",
      `${SPEC.inflate} on every side (a body's path is a line icon's centerline)`,
    ],
    ["Gap", `${SPEC.gap} of background cut around each later part`],
    ["Low tone", `${SPEC.lo} opacity of currentColor; the high tone is opaque`],
    ["Strokes", `${SPEC.strokes.join(" or ")} wide, round caps and joins`],
    ["Marks", `${SPEC.marks.join(" or ")} wide, knocked out`],
    ["Smallest detail", `${SPEC.minDetail} across`],
    ["Object extent", `at least ${SPEC.minExtent} in the larger dimension`],
    ["Parts", `at most ${SPEC.maxParts}`],
    ["Sizes", `${SIZES.join(", ")} px`],
  ];
  // Columns are padded by display width, as Prettier pads them: a CJK character is two wide.
  const wide = /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/u;
  const width = (text) => [...text].reduce((n, ch) => n + (wide.test(ch) ? 2 : 1), 0);
  const table = (head, body) => {
    const all = [head, ...body];
    const widths = head.map((_, c) => Math.max(3, ...all.map((row) => width(row[c]))));
    const line = (row) =>
      `| ${row.map((cell, c) => cell + " ".repeat(widths[c] - width(cell))).join(" | ")} |`;
    return [
      line(head),
      `| ${widths.map((w) => "-".repeat(w)).join(" | ")} |`,
      ...body.map(line),
    ].join("\n");
  };
  const spec = table(["Rule", "Value"], rows);
  const list = table(
    ["Icon", "中文", "Kind", "Category", "React", "MyGo"],
    icons.map(({ name, zh, kind, category }) => [
      `\`${name}\``,
      zh,
      kind,
      category,
      `\`${reactName(name)}\``,
      `\`${goName(name)}\``,
    ]),
  );
  return between(between(skill, SPEC_START, SPEC_END, spec), LIST_START, LIST_END, list);
}

/** Every generated file as [path, contents]. */
export function renderAll(icons) {
  const out = [];
  for (const icon of icons)
    out.push([path.join(svgDir, `${icon.name}.svg`), renderSvg(icon)]);
  out.push([manifestPath, renderManifest(icons)]);
  out.push([reactPath, renderReact(icons)]);
  out.push([catalogPath, renderCatalog(icons)]);
  out.push([goPath, renderGo(icons)]);
  out.push([skillPath, renderSkill(readFileSync(skillPath, "utf8"), icons)]);
  return out;
}

function printFindings(icons) {
  let errors = 0;
  let warnings = 0;
  for (const icon of icons) {
    for (const finding of lint(icon, icon.compiled)) {
      if (finding.level === "error") errors++;
      else warnings++;
      console.log(
        `${finding.level === "error" ? "error" : "warn "} ${icon.name}: [${finding.rule}] ${finding.message}`,
      );
    }
  }
  return { errors, warnings };
}

function loadPlaywright() {
  for (const from of [
    import.meta.url,
    pathToFileURL(path.join(process.execPath, "../../lib/node_modules/")).href,
    "file:///opt/node22/lib/node_modules/",
    "file:///opt/node-tools/node_modules/",
  ]) {
    try {
      return createRequire(from)("playwright");
    } catch {
      // try the next place
    }
  }
  throw new Error(
    "The contact sheet needs Playwright with Chromium: npx playwright install chromium",
  );
}

/** The contact sheet's page: every icon large on its keylines, then at size in light, dark and on an ink surface. */
export function renderSheetHtml(icons) {
  const css = readFileSync(at("tokens/sunbeam.css"), "utf8");
  const svg = (icon, size) =>
    renderSvg(icon).replace('width="24" height="24"', `width="${size}" height="${size}"`);
  const keylines = `<svg class="keys" viewBox="0 0 24 24" width="120" height="120" fill="none">
    ${Array.from({ length: 25 }, (_, i) => `<path d="M${i} 0V24M0 ${i}H24" stroke="currentColor" stroke-width="${i % 12 === 0 ? 0.06 : 0.025}"/>`).join("")}
    <rect x="${SPEC.inset}" y="${SPEC.inset}" width="${SPEC.grid - 2 * SPEC.inset}" height="${SPEC.grid - 2 * SPEC.inset}" stroke="hsl(4 80% 55%)" stroke-width=".06"/>
    <rect x="2.25" y="2.25" width="19.5" height="19.5" rx="2.75" stroke="hsl(210 80% 55%)" stroke-width=".05"/>
    <circle cx="12" cy="12" r="9.75" stroke="hsl(210 80% 55%)" stroke-width=".05"/>
  </svg>`;
  const cells = icons
    .map((icon) => {
      const findings = lint(icon, icon.compiled);
      const flag = findings.some((f) => f.level === "error")
        ? "error"
        : findings.length
          ? "warn"
          : "";
      const sizes = (cls) =>
        `<div class="sizes ${cls}">${SIZES.slice()
          .reverse()
          .map((s) => svg(icon, s))
          .join("")}</div>`;
      return `<figure class="${flag}">
        <div class="big">${keylines}${svg(icon, 120)}</div>
        ${sizes("light")}${sizes("dark")}
        <div class="sizes ink">${svg(icon, 16)}<span>${icon.zh}</span></div>
        <figcaption>${icon.name}${findings.length ? ` · ${findings.length}` : ""}</figcaption>
      </figure>`;
    })
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}
    body { margin: 0; padding: 16px; background: var(--background); color: var(--foreground); font: 12px/1.3 ui-sans-serif, system-ui, sans-serif; }
    main { display: grid; grid-template-columns: repeat(6, 152px); gap: 12px; }
    figure { margin: 0; padding: 8px; border-radius: 12px; background: var(--card); box-shadow: 0 0 0 1px var(--border); display: grid; gap: 6px; justify-items: center; }
    figure.warn { box-shadow: 0 0 0 1.5px hsl(38 90% 50%); }
    figure.error { box-shadow: 0 0 0 2px hsl(4 80% 55%); }
    .big { position: relative; width: 120px; height: 120px; }
    .big svg { position: absolute; inset: 0; }
    .keys { color: var(--border); opacity: .9; }
    .sizes { display: flex; align-items: center; gap: 10px; padding: 6px 10px; border-radius: 8px; width: 116px; justify-content: center; }
    .sizes.light, .sizes.dark { background: var(--background); color: var(--foreground); }
    .ink { background: var(--foreground); color: var(--background); justify-content: flex-start; gap: 8px; }
    .ink span { font-size: 12px; }
    figcaption { color: var(--muted-foreground); font-family: ui-monospace, monospace; font-size: 11px; }
  </style></head><body><main>${cells}</main>
  </body></html>`;
}

async function sheet(icons, out, scale) {
  const { chromium } = loadPlaywright();
  mkdirSync(path.dirname(out), { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1000, height: 600 },
      deviceScaleFactor: scale,
    });
    await page.setContent(renderSheetHtml(icons));
    await page.screenshot({ path: out, fullPage: true });
  } finally {
    await browser.close();
  }
  const findings = icons.flatMap((icon) =>
    lint(icon, icon.compiled).map(
      (f) => `- **${icon.name}** ${f.level} [${f.rule}] ${f.message}`,
    ),
  );
  const notes = out.replace(/\.png$/, "") + ".findings.md";
  writeFileSync(
    notes,
    `# Icon findings\n\n${findings.length ? findings.join("\n") : "No findings."}\n\nSheet: ${out}\nEach cell: the icon at 120px on its keylines (grid, the inset in red, the square and circle keyshapes in blue), then ${SIZES.slice().reverse().join("/")}px in light and dark, then 16px on an ink surface.\n`,
  );
  console.log(`Sheet: ${out}\nFindings: ${notes}`);
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (name) => {
    const i = args.indexOf(name);
    if (i < 0) return undefined;
    const value = args[i + 1];
    args.splice(i, 2);
    return value;
  };
  const check = args.includes("--check");
  const command = ["lint", "sheet"].includes(args[0]) ? args.shift() : "build";
  const out = flag("--out");
  const scale = Number(flag("--scale") ?? 1);
  const names = args.filter((a) => !a.startsWith("--")).flatMap((a) => a.split(","));

  if (command === "lint") {
    const { errors, warnings } = printFindings(await loadIcons(names));
    console.log(`${errors} errors, ${warnings} warnings`);
    process.exit(errors ? 1 : 0);
  }
  if (command === "sheet") {
    const icons = await loadIcons(names);
    await sheet(
      icons,
      path.resolve(out ?? path.join(tmpdir(), "sunbeam-icons", "sheet.png")),
      scale,
    );
    return;
  }

  const icons = await loadIcons();
  const files = renderAll(icons);
  const expected = new Set(files.map(([file]) => file));
  const strays = existsSync(svgDir)
    ? readdirSync(svgDir)
        .map((file) => path.join(svgDir, file))
        .filter((file) => !expected.has(file))
    : [];
  if (check) {
    const stale = files.filter(
      ([file, contents]) => !existsSync(file) || readFileSync(file, "utf8") !== contents,
    );
    let failed = false;
    for (const [file] of stale)
      console.error(`Out of date: ${path.relative(process.cwd(), file)}`);
    for (const file of strays)
      console.error(`No source for: ${path.relative(process.cwd(), file)}`);
    if (stale.length || strays.length) {
      console.error("Run `pnpm icons:build` and commit the result.");
      failed = true;
    }
    const errors = icons.flatMap((icon) =>
      lint(icon, icon.compiled)
        .filter((f) => f.level === "error")
        .map((f) => `${icon.name}: [${f.rule}] ${f.message}`),
    );
    for (const error of errors) console.error(`Icon error: ${error}`);
    process.exit(failed || errors.length ? 1 : 0);
  }
  mkdirSync(svgDir, { recursive: true });
  mkdirSync(path.dirname(reactPath), { recursive: true });
  for (const file of strays) rmSync(file);
  for (const [file, contents] of files) writeFileSync(file, contents);
  const { errors, warnings } = printFindings(icons);
  console.log(`${icons.length} icons; ${errors} errors, ${warnings} warnings`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
