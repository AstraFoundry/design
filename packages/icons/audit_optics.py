"""Compare resting ink and its centroid, in gallery order, from a generated snapshot."""
import csv
import json
from math import hypot
from pathlib import Path
import shutil
from statistics import fmean, pstdev
import sys

from playwright.sync_api import sync_playwright


# Each 16-unit drawing gets six samples per unit and enough transparent space
# to see clipped strokes. Blur the entire page with one kernel. No filter ships.
MEASURE = """async rows => {
  const unit = 6, pad = 35, cell = 16 * unit + 2 * pad;
  const width = 8 * cell, height = Math.ceil(rows.length / 8) * cell;
  const x = i => i % 8 * cell, y = i => Math.floor(i / 8) * cell;
  const tiles = rows.map(({svg}, i) => svg.replace('width="40" height="40"',
    `x="${x(i) + pad}" y="${y(i) + pad}" width="96" height="96" overflow="visible"`));
  const atlas = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    ${tiles.join("")}</svg>`;
  const img = new Image();
  img.src = URL.createObjectURL(new Blob([atlas], {type: "image/svg+xml"}));
  try { await img.decode(); } finally { URL.revokeObjectURL(img.src); }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", {willReadFrequently: true});
  ctx.drawImage(img, 0, 0);
  const raw = ctx.getImageData(0, 0, width, height).data;
  ctx.filter = "blur(7.5px)";
  ctx.globalCompositeOperation = "copy";
  ctx.drawImage(canvas, 0, 0);
  const soft = ctx.getImageData(0, 0, width, height).data;
  return rows.map(({name}, i) => {
    let ink = 0, dx = 0, dy = 0, margin = cell;
    for (let row = 0; row < cell; row++) {
      for (let col = 0; col < cell; col++) {
        const index = ((y(i) + row) * width + x(i) + col) * 4 + 3;
        if (raw[index] > 12)
          margin = Math.min(margin, row, col, cell - 1 - row, cell - 1 - col);
        const alpha = soft[index] / 255;
        ink += alpha;
        dx += alpha * (col + .5 - cell / 2);
        dy += alpha * (row + .5 - cell / 2);
      }
    }
    if (!ink || margin < pad) throw Error(name + ": empty or clipped drawing");
    return [name, ink / unit ** 2, dx / ink / unit, dy / ink / unit];
  });
}"""


def audit(snapshot):
    items = json.loads(snapshot.read_text())["native"]
    writer = csv.writer(sys.stdout)
    writer.writerow(["page", "name", "ink", "dx", "dy"])
    variation, offset = [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page()
        # Match IconGallery's page size, independent of the 42-item import chunks.
        for i in range(0, len(items), 48):
            batch = [{"name": v["name"], "svg": v["svg"]} for v in items[i:i + 48]]
            weights = []
            for name, mass, dx, dy in page.evaluate(MEASURE, batch):
                weights.append(mass)
                offset.append(hypot(dx, dy))
                writer.writerow([i // 48 + 1, name, f"{mass:.3f}", f"{dx:.3f}", f"{dy:.3f}"])
            variation.append(pstdev(weights) / fmean(weights))
        browser.close()
    print(f"{len(items)} icons, {len(variation)} pages, mean page ink CV "
          f"{fmean(variation):.2%}, mean center offset {fmean(offset):.3f}", file=sys.stderr)


if __name__ == "__main__":
    audit(Path(sys.argv[1]))
