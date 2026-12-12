import { writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { ICONS, DIRECTIONS, svg, paperDefs, resetIds } from "./engine.mjs";

const out = process.argv[2] ?? new URL("./preview.png", import.meta.url).pathname;
resetIds("p");

const rows = [
  ["现状 lucide 2", "lucide"],
  ["A 墨线 1.5", "A"],
  ["B 线面 1.75", "B"],
  ["B 选中", "Bsel"],
  ["C 纸片", "C"],
  ["D 双色实心", "D"],
];

const grid = `<svg class="kl" viewBox="0 0 24 24" width="64" height="64" fill="none"><g stroke="rgb(220 60 40 / .18)" stroke-width=".05">${Array.from({ length: 25 }, (_, i) => `<path d="M${i} 0V24M0 ${i}H24"/>`).join("")}</g><circle cx="12" cy="12" r="10" stroke="rgb(40 90 220 / .35)" stroke-width=".08"/><rect x="3" y="3" width="18" height="18" rx="1" stroke="rgb(40 90 220 / .35)" stroke-width=".08"/><rect x="2" y="2" width="20" height="20" stroke="rgb(220 60 40 / .3)" stroke-width=".08"/></svg>`;

function block(scheme) {
  let h = `<div class="blk ${scheme}"><svg width="0" height="0" style="position:absolute"><defs>${paperDefs(scheme)}</defs></svg>`;
  for (const [label, key] of rows) {
    h += `<div class="row"><div class="lab">${label}</div>`;
    for (const icon of ICONS) {
      const inner = DIRECTIONS[key](icon, { scheme });
      h += `<div class="cell big">${scheme === "light" ? grid : ""}${svg(inner, { size: 64 })}</div>`;
    }
    h += `<div class="sizes">`;
    for (const s of [24, 18, 16]) {
      h += `<div class="sz">`;
      for (const icon of ICONS) h += svg(DIRECTIONS[key](icon, { scheme }), { size: s });
      h += `</div>`;
    }
    h += `</div></div>`;
  }
  return h + `</div>`;
}

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body{margin:0;font:13px/1.4 system-ui;background:#faf8f5}
.blk{padding:20px 24px}.light{background:#faf8f5;color:hsl(22 14% 7%)}.dark{background:hsl(24 12% 12%);color:hsl(40 30% 97%)}
.row{display:flex;align-items:center;gap:10px;margin:6px 0}.lab{width:110px;font-weight:500}
.cell{position:relative;width:64px;height:64px}.cell svg{position:absolute;inset:0}
.sizes{display:flex;flex-direction:column;gap:6px;margin-left:16px}.sz{display:flex;gap:10px;align-items:center}
</style></head><body>${block("light")}${block("dark")}</body></html>`;

writeFileSync(new URL("./preview.html", import.meta.url), html);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 2 });
await page.setContent(html);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("wrote", out);
