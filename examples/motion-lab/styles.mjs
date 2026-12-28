import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const web = resolve(import.meta.dirname, "../../packages/web");
const fonts = resolve(import.meta.dirname, "../../apps/docs/scripts/og-fonts");

// Keep the standalone demos offline, using the same Latin cuts as the docs.
async function fontCss() {
  const license = await readFile(
    resolve(import.meta.dirname, "workbench/fonts.OFL.txt"),
    "utf8",
  );
  const faces = await Promise.all(
    [
      ["Fraunces", 400],
      ["IBM Plex Sans", 400],
      ["IBM Plex Sans", 500],
      ["JetBrains Mono", 400],
    ].map(async ([family, weight]) => {
      const filename =
        family.toLowerCase().replaceAll(" ", "-") + "-" + weight + ".woff2";
      const data = await readFile(resolve(fonts, filename), "base64");
      return `@font-face{font-family:"${family}";font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format("woff2")}`;
    }),
  );
  return `/*! ${license} */
    ${faces.join("\n")}
    :root {
      --font-latin-display: "Fraunces", "Fraunces Fallback";
      --font-latin-sans: "IBM Plex Sans", "IBM Plex Sans Fallback";
      --font-latin-mono: "JetBrains Mono", "JetBrains Mono Fallback";
    }`;
}

export async function demoCss(files) {
  const compiler = await compile(
    '@import "tailwindcss";\n@import "./styles.css";\n@import "./fonts/fallbacks.css";\n',
    { base: web, onDependency() {} },
  );
  const ui = resolve(web, "src/ui");
  const sources = (await readdir(ui)).filter((name) => /\.tsx?$/.test(name));
  const texts = await Promise.all(
    [...files, ...sources.map((name) => resolve(ui, name))].map((file) =>
      readFile(file, "utf8"),
    ),
  );
  const scanner = new Scanner({ sources: [] });
  const classes = scanner.scanFiles(
    texts.map((content) => ({ content, extension: "tsx" })),
  );
  return (await fontCss()) + compiler.build(classes);
}
