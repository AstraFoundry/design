import { appearance } from "./lib/appearance.mjs";
import { checkTone } from "./lib/tone.mjs";
import process from "node:process";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { URL, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { catalog, style, mutedStyle } from "./catalog.mjs";
import { categories, library, render, filterIcons, inspectAsset } from "./library.mjs";
import { inspect } from "./inspect.mjs";

const usage = `node scripts/icons.mjs categories|list|check|preview|export|motion|demo [names...] [--source file.mjs]
  categories                       Category IDs, counts and bilingual titles
  list|check|preview|export [--category ID] [--query TERM] [--family NAME] [--kind base|variants]
  list [--json]                    Names, categories, families and sources
  demo --out motion.html           Interactive motion and state examples
  motion --out sunbeam-motion.css   CSS for all built-in inline SVGs
  preview --out sheet.html        Light and dark specimens, normal and muted
  export  --out directory [--size 16] [--muted] [--weight 0.85..1.5] [--color "#2764af"]
  Omit names to select all. Output paths are relative to the working directory.`;

async function notices() {
  const files = [
    "LICENSE",
    "licenses/Kubai.txt",
    "licenses/Tabler.txt",
    "licenses/Lucide.txt",
    "licenses/Lucide-Lab.txt",
  ];
  return (
    await Promise.all(
      files.map((f) => readFile(new URL("../" + f, import.meta.url), "utf8")),
    )
  ).join("\n");
}

function sheet(entries, notice) {
  const specimens = entries
    .map(([name, entry]) => {
      const panels = ["light", "dark"]
        .map((theme) => {
          const rows = [false, true]
            .map((muted) => {
              const sizes = [16, 18, 20, 48]
                .map((size) =>
                  render(entry, size, muted, "-" + size + (muted ? "m" : "n") + theme),
                )
                .join("");
              return (
                '<div class="' + (muted ? "muted" : "normal") + '">' + sizes + "</div>"
              );
            })
            .join("");
          return (
            '<section class="' +
            theme +
            '">' +
            render(entry, 160, false, "-" + theme) +
            rows +
            "</section>"
          );
        })
        .join("");
      return "<article><h2>" + name + "</h2>" + panels + "</article>";
    })
    .join("");
  return `<!doctype html><html lang="en"><meta charset="utf-8">
 <meta name="viewport" content="width=device-width, initial-scale=1">
 <title>Sunbeam icons</title><style>
 body{margin:24px auto;padding:0 16px;max-width:980px;font:14px/1.5 system-ui;color:#15110f;background:#faf8f5}
 h1{font-size:24px}h2{font:15px monospace;grid-column:1/-1;margin:0 0 8px}
 article{content-visibility:auto;contain-intrinsic-size:auto 220px;display:grid;grid-template-columns:1fr 1fr;margin:24px 0;break-inside:avoid}
 section{display:grid;grid-template-columns:auto 1fr;align-items:center;padding:12px;gap:4px;background:white}
 section>svg{grid-row:span 2}div{display:flex;align-items:center;justify-content:space-around}
 .muted{color:hsl(30 6% 40%)}.dark{background:hsl(22 18% 3%);color:hsl(40 30% 97%)}
 .dark .muted{color:hsl(34 12% 72%)}
 @media(max-width:840px){article{grid-template-columns:1fr}}
 @media(max-width:420px){section{grid-template-columns:1fr;justify-items:center}div{width:100%}}
 </style><body><h1>Sunbeam icons</h1>
 <p>160 px detail · 16 / 18 / 20 / 48 px &nbsp; · &nbsp; Foreground above, muted below</p>
 ${specimens}<!--${notice.replaceAll("--", "==")}--></body></html>`;
}

async function run() {
  const {
    values,
    positionals: [action, ...names],
  } = parseArgs({
    allowPositionals: true,
    options: {
      source: { type: "string" },
      category: { type: "string" },
      query: { type: "string" },
      family: { type: "string" },
      kind: { type: "string" },
      json: { type: "boolean" },
      out: { type: "string" },
      weight: { type: "string" },
      color: { type: "string" },
      size: { type: "string" },
      muted: { type: "boolean" },
    },
  });
  if (action !== "export" && ("weight" in values || "color" in values))
    throw Error(usage);
  const filtered = ["category", "family", "kind", "query"].some((k) => k in values);
  if (values.json && !["categories", "list"].includes(action)) throw Error(usage);
  if (action === "categories") {
    if (names.length || Object.keys(values).some((k) => k !== "json")) throw Error(usage);
    const rows = categories.map((c) => ({
      ...c,
      count: Object.values(library).filter((e) => e.category === c.id).length,
    }));
    return process.stdout.write(
      (values.json
        ? JSON.stringify(rows)
        : rows.map((c) => [c.id, c.count, c.zh, c.en].join("\t")).join("\n")) + "\n",
    );
  }
  if (action === "motion" || action === "demo") {
    if (
      filtered ||
      !values.out ||
      names.length ||
      values.source ||
      values.size ||
      values.muted
    )
      throw Error(usage);
    if (action === "demo") {
      const { demo } = await import("./demo.mjs");
      return writeFile(values.out, demo(await notices()));
    }
    const { motionCSS } = await import("./motion.mjs");
    return writeFile(values.out, motionCSS());
  }
  if (!["list", "check", "preview", "export"].includes(action)) throw Error(usage);
  if (values.category && !categories.some((c) => c.id === values.category))
    throw Error("Unknown category " + values.category);
  if (values.family && !Object.hasOwn(library, values.family))
    throw Error("Unknown family " + values.family);
  if (values.kind && !["base", "variants"].includes(values.kind))
    throw Error("Expected --kind base or variants");
  if (values.family) values.family = library[values.family].base || values.family;
  const entries = new Map(Object.entries(library));
  if (values.source) {
    const extra = (await import(pathToFileURL(resolve(values.source)).href)).default;
    if (!extra || !Object.keys(extra).length)
      throw Error("Expected a nonempty default export");
    for (const [name, entry] of Object.entries(extra)) {
      if (entries.has(name)) throw Error("Duplicate icon " + name);
      if (typeof entry?.icon !== "function")
        throw Error("Missing icon function for " + name);
      entries.set(name, {
        ...entry,
        source: undefined,
        name,
        category: "custom",
        tags: name,
      });
    }
  }
  for (const name of entries.keys())
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name))
      throw Error("Invalid name " + name);
  const candidates = (names.length ? [...new Set(names)] : [...entries.keys()]).map(
    (name) => {
      if (!entries.has(name)) throw Error("Unknown icon " + name);
      return entries.get(name);
    },
  );
  const selected = filterIcons(candidates, values);
  if (action === "list") {
    if (values.json)
      return process.stdout.write(
        JSON.stringify(
          selected.map(({ name, zh, category, base, source }) => ({
            name,
            zh,
            category,
            base,
            source,
          })),
        ) + "\n",
      );
    return process.stdout.write(selected.map((e) => e.name + "\n").join(""));
  }
  if (!selected.length) throw Error("No icons matched the filters");
  const pairs = selected.map((e) => [e.name, e]);
  const problems = [];
  for (const [name, entry] of pairs) {
    try {
      checkTone(render(entry), style.duo);
      checkTone(render(entry, 16, true), mutedStyle.duo);
      for (const { rule, message } of entry.source === "core"
        ? inspect(catalog[name])
        : entry.source
          ? inspectAsset(entry)
          : inspect(entry))
        problems.push(name + " / " + rule + " / " + message);
    } catch (err) {
      problems.push(name + " / " + err.message);
    }
  }
  if (problems.length) throw Error(problems.join("\n"));
  process.stdout.write("Checked " + selected.length + " icons.\n");
  if (action === "check") return;
  if (!values.out) throw Error(usage);
  if (action === "preview") {
    return writeFile(values.out, sheet(pairs, await notices()));
  }
  const size = Number(values.size ?? 16);
  if (!Number.isSafeInteger(size) || size <= 0)
    throw Error("Expected a positive integer size");
  const weight = Number(values.weight ?? 1.25);
  appearance("", "", weight, values.color);
  await mkdir(values.out, { recursive: true });
  await writeFile(join(values.out, "LICENSE.txt"), await notices());
  for (const [name, entry] of pairs)
    await writeFile(
      join(values.out, name + ".svg"),
      appearance(render(entry, size, values.muted), name, weight, values.color),
    );
}
run().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
