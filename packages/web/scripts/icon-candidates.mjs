#!/usr/bin/env node
// Renders the icon style candidates, in real Sunbeam components, in Chromium:
//   pnpm --filter @astrafoundry/design build
//   node scripts/icon-candidates.mjs [outDir]   (default: a folder in the temp dir)
// It writes
//   styles-{light,dark}.png    every candidate on one sheet, beside today's Lucide
//   context-{light,dark}.png   every candidate in the same small product scene
//   set-<style>.png            the whole set in one candidate
//   weights.png                stroke weights beside Sunbeam's label type
//   pixels.png                 16px at 1x, enlarged: Lucide and the Sunbeam grid
// It needs Playwright (or playwright-core with CHROME_PATH set to a Chromium
// binary) and network access for Google Fonts.
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compile } from "@tailwindcss/node";
import * as lucide from "lucide-react";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { draw, render } from "../icons/kit.mjs";
import { ICONS, NAMES } from "../icons/set.mjs";
import { STYLES, styleById } from "../icons/styles.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = path.resolve(
  process.argv[2] ?? path.join(tmpdir(), "sunbeam-icon-candidates"),
);
const { Button, IconButton, Panel, Segmented, itemClasses } = await import(
  pathToFileURL(path.join(root, "dist/ui/index.js")).href
);
const noop = () => {};

// ---------------------------------------------------------------------------
// Icon sources

/** The Lucide icon that stands where each Sunbeam icon will. */
const LUCIDE = {
  check: "Check",
  x: "X",
  plus: "Plus",
  minus: "Minus",
  "chevron-down": "ChevronDown",
  "chevron-right": "ChevronRight",
  "chevrons-up-down": "ChevronsUpDown",
  "arrow-right": "ArrowRight",
  "arrow-up": "ArrowUp",
  menu: "Menu",
  more: "Ellipsis",
  search: "Search",
  home: "House",
  inbox: "Inbox",
  folder: "Folder",
  "file-text": "FileText",
  image: "Image",
  camera: "Camera",
  calendar: "Calendar",
  clock: "Clock",
  settings: "Settings",
  trash: "Trash2",
  copy: "Copy",
  download: "Download",
  share: "Share",
  "external-link": "ExternalLink",
  link: "Link2",
  pencil: "Pencil",
  message: "MessageCircle",
  users: "Users",
  bot: "Bot",
  megaphone: "Megaphone",
  workflow: "Workflow",
  globe: "Globe",
  sun: "Sun",
  moon: "Moon",
  monitor: "Monitor",
  layers: "Layers",
  scan: "Scan",
  maximize: "Maximize2",
  sparkles: "Sparkles",
  lock: "Lock",
  bell: "Bell",
  contrast: "Contrast",
  code: "Code",
  terminal: "SquareTerminal",
  rotate: "RotateCcw",
  "circle-check": "CircleCheck",
};

/** An icon source: a name, a line about it, and `icon(name, size)`. */
const candidate = (style, stroke) => ({
  id: style.id,
  name: style.name,
  note: style.note,
  icon: (name, size = 16) =>
    h("span", {
      className: "contents",
      dangerouslySetInnerHTML: {
        __html: render(draw(ICONS[name], style), style, { size, stroke }),
      },
    }),
});

const today = {
  id: "lucide",
  name: "Lucide",
  note: "today · 24 grid, 1.75 stroke",
  icon: (name, size = 16) =>
    h(lucide[LUCIDE[name]], { size, strokeWidth: 1.75, "aria-hidden": true }),
};

const candidates = STYLES.map((style) => candidate(style));

// ---------------------------------------------------------------------------
// Scenes

const SAMPLE = [
  "search",
  "home",
  "inbox",
  "folder",
  "image",
  "calendar",
  "clock",
  "settings",
  "trash",
  "users",
  "bot",
  "workflow",
  "layers",
  "sparkles",
  "lock",
  "bell",
  "contrast",
  "download",
  "check",
  "chevron-down",
];

function Sheet({ children, className = "" }) {
  return h(
    "div",
    { className: `w-[1200px] bg-canvas bg-dot-grid p-10 text-foreground ${className}` },
    children,
  );
}

function Heading({ source }) {
  return h(
    "div",
    { className: "flex items-baseline gap-3" },
    h("div", { className: "font-display text-2xl tracking-[-0.01em]" }, source.name),
    h("div", { className: "font-mono text-xs text-muted-foreground" }, source.note),
  );
}

/** Every candidate as a row: the sample at 16px, the size it is drawn for. */
function Styles() {
  return h(
    Sheet,
    { className: "flex flex-col gap-4" },
    [today, ...candidates].map((source) =>
      h(
        "div",
        {
          key: source.id,
          className: "rounded-tile border border-border bg-background px-8 py-6",
        },
        h(Heading, { source }),
        h(
          "div",
          { className: "mt-5 flex items-center justify-between" },
          SAMPLE.map((name) => h("span", { key: name }, source.icon(name, 32))),
        ),
        h(
          "div",
          {
            className:
              "mt-5 flex items-center justify-between px-2 text-muted-foreground",
          },
          SAMPLE.map((name) => h("span", { key: name }, source.icon(name, 16))),
        ),
      ),
    ),
  );
}

/** A small product window that uses icons everywhere Sunbeam does. */
function Scene({ source }) {
  const { icon } = source;
  const nav = [
    ["inbox", "Inbox"],
    ["bot", "Agents"],
    ["megaphone", "Campaigns", true],
    ["users", "Audiences"],
    ["workflow", "Workflows"],
    ["folder", "Assets"],
  ];
  const menu = [
    ["pencil", "Rename", "R"],
    ["copy", "Duplicate", "D"],
    ["external-link", "Open in new tab", "O"],
    ["trash", "Delete", "⌫"],
  ];
  return h(
    "div",
    { className: "flex flex-col gap-3" },
    h(Heading, { source }),
    h(
      "div",
      {
        className:
          "flex h-[330px] overflow-hidden rounded-3xl border border-border bg-background",
      },
      // Sidebar: 16px icons beside 14px labels, on the flat material.
      h(
        "nav",
        {
          className:
            "flex w-44 shrink-0 flex-col gap-0.5 border-r border-border p-3 text-sm",
        },
        h(
          "div",
          {
            className:
              "mb-2 flex h-9 items-center gap-2 rounded-full bg-flat-face px-3 text-muted-foreground",
          },
          icon("search", 16),
          "Search",
        ),
        nav.map(([name, label, current]) =>
          h(
            "div",
            {
              key: label,
              className: `flex h-9 items-center gap-2.5 rounded-full px-3 ${
                current
                  ? "bg-flat-face font-medium text-foreground"
                  : "text-muted-foreground"
              }`,
            },
            icon(name, 16),
            label,
          ),
        ),
      ),
      h(
        "div",
        { className: "flex min-w-0 grow flex-col gap-4 p-4" },
        // Flat chrome: icon buttons and the one primary action.
        h(
          "div",
          { "data-material": "flat", className: "flex items-center gap-1.5" },
          h(IconButton, { label: "Menu", size: "sm" }, icon("menu", 16)),
          h(IconButton, { label: "Calendar", size: "sm" }, icon("calendar", 16)),
          h(IconButton, { label: "Notifications", size: "sm" }, icon("bell", 16)),
          h(IconButton, { label: "Settings", size: "sm" }, icon("settings", 16)),
          h("span", { className: "grow" }),
          h(Button, { variant: "secondary", size: "sm" }, icon("share", 16), "Share"),
          h(Button, { size: "sm" }, icon("plus", 16), "New"),
        ),
        // A raised panel: 18px icons in raised controls.
        h(
          Panel,
          { className: "flex w-fit items-center gap-2" },
          h(IconButton, { label: "Full screen" }, icon("maximize", 18)),
          h(IconButton, { label: "Capture" }, icon("scan", 18)),
          h(Segmented, {
            label: "Background",
            value: "image",
            onValueChange: noop,
            iconOnly: true,
            options: [
              { value: "theme", label: "Theme", icon: icon("contrast", 16) },
              { value: "image", label: "Image", icon: icon("image", 16) },
            ],
          }),
          h(Button, { variant: "secondary" }, icon("download", 16), "Export"),
        ),
        h(
          "div",
          { className: "flex min-h-0 grow gap-4" },
          // A raised menu: 16px icons in muted ink.
          h(
            "div",
            {
              className:
                "material-panel h-fit w-[184px] shrink-0 rounded-continuous-xl p-1 text-sm",
            },
            menu.map(([name, label, key], i) =>
              h(
                "div",
                {
                  key: label,
                  className: `${itemClasses} ${i === 1 ? "bg-flat-face-hover" : ""}`,
                },
                icon(name, 16),
                h("span", { className: "grow" }, label),
                h("span", { className: "font-mono text-xs text-faint" }, key),
              ),
            ),
          ),
          // A feature tile's chips, a status line and two inline labels.
          h(
            "div",
            { className: "flex grow flex-col items-start gap-3 pt-1" },
            h(
              "div",
              { className: "flex items-center gap-2" },
              ["layers", "sparkles", "clock"].map((name) =>
                h(
                  "span",
                  {
                    key: name,
                    className:
                      "flex size-8 items-center justify-center rounded-[10px] border border-border bg-card text-(--art-glyph) shadow-1",
                  },
                  icon(name, 16),
                ),
              ),
            ),
            h(
              "span",
              { className: "flex items-center gap-1.5 text-xs text-muted-foreground" },
              icon("circle-check", 16),
              "Synced 2 min ago",
            ),
            h(
              "span",
              { className: "flex items-center gap-2 text-sm text-muted-foreground" },
              icon("lock", 16),
              "Private",
            ),
            h(
              "span",
              { className: "flex items-center gap-2 text-sm text-muted-foreground" },
              icon("globe", 16),
              "astra.dev",
            ),
          ),
        ),
      ),
    ),
  );
}

function Context() {
  return h(
    Sheet,
    { className: "grid grid-cols-2 gap-x-6 gap-y-8" },
    [today, ...candidates].map((source) => h(Scene, { key: source.id, source })),
  );
}

/** The whole set in one candidate. */
function Whole({ source }) {
  return h(
    Sheet,
    null,
    h(
      "div",
      { className: "rounded-tile border border-border bg-background p-8" },
      h(Heading, { source }),
      h(
        "div",
        { className: "mt-6 grid grid-cols-12 gap-y-6" },
        NAMES.map((name) =>
          h(
            "div",
            { key: name, className: "flex flex-col items-center gap-2" },
            source.icon(name, 32),
            h("span", { className: "text-muted-foreground" }, source.icon(name, 16)),
            h("span", { className: "font-mono text-[10px] text-faint" }, name),
          ),
        ),
      ),
    ),
  );
}

/** One candidate at several stroke weights, beside label type. */
function Weights() {
  const line = styleById("line");
  const rows = [
    ["Inbox", "inbox"],
    ["Campaigns", "megaphone"],
    ["Settings", "settings"],
  ];
  const column = (source) =>
    h(
      "div",
      { key: source.name, className: "flex flex-col gap-3" },
      h(Heading, { source }),
      rows.map(([label, name], i) =>
        h(
          "div",
          {
            key: label,
            className: `flex h-9 items-center gap-2.5 rounded-full px-3 text-sm ${
              i === 1
                ? "bg-flat-face font-medium text-foreground"
                : "text-muted-foreground"
            }`,
          },
          source.icon(name, 16),
          label,
        ),
      ),
      h(
        "div",
        { "data-material": "flat", className: "flex items-center gap-2" },
        h(IconButton, { label: "Search" }, source.icon("search", 18)),
        h(Button, { variant: "secondary" }, source.icon("download", 16), "Export"),
      ),
    );
  return h(
    Sheet,
    null,
    h(
      "div",
      {
        className:
          "grid grid-cols-5 gap-6 rounded-tile border border-border bg-background p-8",
      },
      column(today),
      [1, 1.125, 1.25, 1.5].map((stroke) =>
        column({
          ...candidate(line, stroke),
          name: `${stroke}`,
          note: `${stroke}px at 16`,
        }),
      ),
    ),
  );
}

/** A strip of icons at 16px, for the 1x capture. */
function Strip({ source }) {
  return h(
    "div",
    { className: "flex gap-2 bg-background p-2 text-foreground" },
    ["plus", "menu", "inbox", "calendar", "trash", "download", "folder", "image"].map(
      (name) => h("span", { key: name, className: "flex" }, source.icon(name, 16)),
    ),
  );
}

// ---------------------------------------------------------------------------
// Render

let playwright;
for (const from of [
  import.meta.url,
  pathToFileURL(path.join(process.execPath, "../../lib/node_modules/")).href,
  ...(process.env.PLAYWRIGHT_FROM
    ? [pathToFileURL(process.env.PLAYWRIGHT_FROM).href]
    : []),
]) {
  for (const name of ["playwright", "playwright-core"]) {
    try {
      playwright ??= createRequire(from)(name);
    } catch {
      // try the next place
    }
  }
}
if (!playwright) {
  throw new Error(
    "icon-candidates needs Playwright with Chromium: npx playwright install chromium",
  );
}

const compiler = await compile('@import "tailwindcss";\n@import "./styles.css";\n', {
  base: root,
  onDependency: () => {},
});
const fonts =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz@9..144&family=IBM+Plex+Sans:wght@400;500&family=JetBrains+Mono&display=block";

mkdirSync(outDir, { recursive: true });
const browser = await playwright.chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});

/** Renders an element in a mode and returns the page, loaded. */
async function open(element, mode, scale = 2) {
  const body = renderToStaticMarkup(element);
  const classes = [...body.matchAll(/class="([^"]+)"/g)].flatMap((m) =>
    m[1].split(/\s+/),
  );
  const css = compiler.build(classes);
  const html = `<!doctype html><html lang="en" class="${mode}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${fonts}"><style>${css}
body{margin:0;min-height:0;display:inline-block}</style></head><body>${body}</body></html>`;
  const file = path.join(tmpdir(), `sunbeam-icons-${process.pid}.html`);
  writeFileSync(file, html);
  const page = await browser.newPage({
    viewport: { width: 1200, height: 400 },
    deviceScaleFactor: scale,
  });
  await page.goto(pathToFileURL(file).href, { waitUntil: "networkidle" });
  await page.evaluate("document.fonts.ready");
  return page;
}

async function shoot(name, element, mode = "light") {
  const page = await open(element, mode);
  const out = path.join(outDir, `${name}.png`);
  await (await page.$("body > *")).screenshot({ path: out });
  await page.close();
  console.log(out);
}

/** Captures strips at 1x and shows them enlarged, pixel for pixel. */
async function pixels() {
  const rows = [];
  for (const source of [today, candidate(styleById("line"))]) {
    const page = await open(h(Strip, { source }), "light", 1);
    const shot = await (await page.$("body > *")).screenshot();
    await page.close();
    rows.push([source, `data:image/png;base64,${shot.toString("base64")}`]);
  }
  const element = h(
    Sheet,
    { className: "flex flex-col gap-4" },
    rows.map(([source, src]) =>
      h(
        "div",
        {
          key: source.id,
          className: "rounded-tile border border-border bg-background px-8 py-6",
        },
        h(Heading, {
          source: {
            name:
              source.id === "lucide" ? "Lucide at 16px, 1x" : "Sunbeam grid at 16px, 1x",
            note:
              source.id === "lucide"
                ? "a 24 grid scaled by two thirds: every edge is blurred"
                : "one unit is one pixel: straight strokes are whole pixels",
          },
        }),
        h("img", {
          src,
          className: "mt-4 w-full rounded-lg",
          style: { imageRendering: "pixelated" },
        }),
      ),
    ),
  );
  await shoot("pixels", element);
}

try {
  for (const mode of ["light", "dark"]) {
    await shoot(`styles-${mode}`, h(Styles), mode);
    await shoot(`context-${mode}`, h(Context), mode);
  }
  for (const source of candidates) {
    await shoot(`set-${source.id}`, h(Whole, { source }));
  }
  await shoot("weights", h(Weights));
  await pixels();
} finally {
  await browser.close();
}
