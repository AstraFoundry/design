# Sunbeam Living-ASCII Backdrops

Seamless looping atmospheric background videos designed to replace external Unsplash backdrop dependencies in the next release of `@astrafoundry/design`.

Each asset is rendered from an original generated `16:9` nature plate (`source/*.jpg`) through the MIT-licensed [yusen-dev/living-ascii](https://github.com/yusen-dev/living-ascii) WebGL2 strand-and-glyph engine, then softened with an optical blur/bloom blend so the oriented `5×7` ASCII strokes remain visible while keeping foreground UI text readable.

## Assets

| ID | Title | Replaces | Format | Loop Guarantee |
| --- | --- | --- | --- | --- |
| `wildflower-meadow` | Wildflower Meadow / 风吹野花草甸 | `field`, `arion-meadow` | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |
| `pink-gladiolus` | Pink Gladiolus / 唐菖蒲花影 | `gladiolus` | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |
| `rose-drift` | Rose Drift / 玫红流云 | `pink-motion` | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |
| `sunlit-canopy` | Sunlit Canopy / 日光草浪 | `telo` | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |
| `night-pines` | Night Pines / 夜色松针 | `brand-hero` | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |
| `ocean-reed` | Ocean Reed / 海风芦苇 | — | `1280×720` H.264 MP4 + JPG poster | Exact frame 0 duplicated as final frame |

See `manifest.json` for exact durations, strand counts, wind directions, dominant hex colors, file sizes, loop-seam PSNR, and phone-size motion PSNR.

## Regenerate

Requires `ffmpeg`, Python `playwright` with Chromium/Chrome WebGL2 support, and a local checkout of `yusen-dev/living-ascii` with `three` installed.

```bash
python3 packages/web/scripts/build-ascii-backdrops.py --living-ascii /path/to/living-ascii
```
