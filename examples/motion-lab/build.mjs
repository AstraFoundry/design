import { demoCss } from "./styles.mjs";
import { resolve } from "node:path";
import { build } from "esbuild";
import { readFile, mkdir, writeFile } from "node:fs/promises";
const output = await build({
  entryPoints: ["app.tsx"],
  bundle: true,
  write: false,
  minify: true,
  loader: { ".jpg": "dataurl", ".webp": "dataurl" },
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
});
const css =
  (await demoCss([resolve("app.tsx"), resolve("widgets.tsx")])) +
  (await readFile("demo.css", "utf8"));
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sunbeam · Motion Lab</title><style>${css}</style><body><main id="root"></main><script>${output.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script></body></html>`;
await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);
