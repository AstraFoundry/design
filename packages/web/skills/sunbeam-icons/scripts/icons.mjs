import process from "node:process";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { catalog, svg } from "./catalog.mjs";
import { inspect } from "./inspect.mjs";

const usage = `node scripts/icons.mjs list|check|preview|export|motion|demo [names...] [--source file.mjs]
  demo --out motion.html           Interactive motion and state examples
  motion --out sunbeam-motion.css   CSS for all built-in inline SVGs
  preview --out sheet.html        Light and dark specimens, normal and muted
  export  --out directory [--size 16] [--muted]
  Omit names to select all. Output paths are relative to the working directory.`;

function sheet(entries) {
  const specimens = entries
    .map(([name, entry]) => {
      const panels = ["light", "dark"]
        .map((theme) => {
          const rows = [false, true]
            .map((muted) => {
              const sizes = [16, 18, 20, 48]
                .map((size) => svg(entry, size, muted))
                .join("");
              return (
                '<div class="' + (muted ? "muted" : "normal") + '">' + sizes + "</div>"
              );
            })
            .join("");
          return (
            '<section class="' + theme + '">' + svg(entry, 160) + rows + "</section>"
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
 article{display:grid;grid-template-columns:1fr 1fr;margin:24px 0;break-inside:avoid}
 section{display:grid;grid-template-columns:auto 1fr;align-items:center;padding:12px;gap:4px;background:white}
 section>svg{grid-row:span 2}div{display:flex;align-items:center;justify-content:space-around}
 .muted{color:hsl(30 6% 40%)}.dark{background:hsl(22 18% 3%);color:hsl(40 30% 97%)}
 .dark .muted{color:hsl(34 12% 72%)}
 @media(max-width:840px){article{grid-template-columns:1fr}}
 @media(max-width:420px){section{grid-template-columns:1fr;justify-items:center}div{width:100%}}
 </style><body><h1>Sunbeam icons</h1>
 <p>160 px detail · 16 / 18 / 20 / 48 px &nbsp; · &nbsp; Foreground above, muted below</p>
 ${specimens}</body></html>`;
}

async function run() {
  const {
    values,
    positionals: [action, ...names],
  } = parseArgs({
    allowPositionals: true,
    options: {
      source: { type: "string" },
      out: { type: "string" },
      size: { type: "string" },
      muted: { type: "boolean" },
    },
  });
  if (action === "motion" || action === "demo") {
    if (!values.out || names.length || values.source || values.size || values.muted)
      throw Error(usage);
    if (action === "demo") {
      const { demo } = await import("./demo.mjs");
      return writeFile(values.out, demo());
    }
    const { motionCSS } = await import("./motion.mjs");
    return writeFile(values.out, motionCSS());
  }
  if (!["list", "check", "preview", "export"].includes(action)) throw Error(usage);
  const entries = new Map(Object.entries(catalog));
  if (values.source) {
    const extra = (await import(pathToFileURL(resolve(values.source)).href)).default;
    if (!extra || !Object.keys(extra).length)
      throw Error("Expected a nonempty default export");
    for (const [name, entry] of Object.entries(extra)) {
      if (entries.has(name)) throw Error("Duplicate icon " + name);
      if (typeof entry?.icon !== "function")
        throw Error("Missing icon function for " + name);
      entries.set(name, entry);
    }
  }
  for (const name of entries.keys())
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name))
      throw Error("Invalid name " + name);
  const selected = (names.length ? [...new Set(names)] : [...entries.keys()]).map(
    (name) => {
      if (!entries.has(name)) throw Error("Unknown icon " + name);
      return [name, entries.get(name)];
    },
  );
  if (action === "list")
    return process.stdout.write(selected.map(([name]) => name).join("\n") + "\n");
  const problems = [];
  for (const [name, entry] of selected) {
    try {
      for (const { rule, message } of inspect(entry))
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
    return writeFile(values.out, sheet(selected));
  }
  const size = Number(values.size ?? 16);
  if (!Number.isSafeInteger(size) || size <= 0)
    throw Error("Expected a positive integer size");
  await mkdir(values.out, { recursive: true });
  for (const [name, entry] of selected)
    await writeFile(join(values.out, name + ".svg"), svg(entry, size, values.muted));
}
run().catch((error) => {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
});
