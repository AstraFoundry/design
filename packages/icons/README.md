# Sunbeam Icons

Install `@astrafoundry/icons` in a React 19 app with `npm install @astrafoundry/icons`. It works independently of the Sunbeam design system.

```tsx
import { Globe } from "@astrafoundry/icons/globe";
import { CircleCheck, IconProvider } from "@astrafoundry/icons";

<IconProvider size={20} strokeWidth={1.3}>
  <Globe title="Language" />
  <CircleCheck state="complete" />
</IconProvider>
```

Use individual paths for predictable loading. Set `animated={false}` to disable motion. The package includes source notices in `dist/LICENSE.txt`.

## Development

Edit the [portable skill](skills/sunbeam-icons/SKILL.md) here. Its drawings, optical limits, search terms and motion scores feed the web package, the bilingual Icons page and the native Go package.

### Optical alignment

The [corrections](skills/sunbeam-icons/scripts/data/alignment.json) are keyed by icon name. Each entry is `[scale, dx, dy]` in the 16-unit drawing grid. The renderer scales the complete drawing around (8, 8), then translates it. The stroke follows the drawing. An absent entry keeps the original geometry. Adjust a composite as a whole so the subject, clearance mask and badge stay together.

To audit a snapshot from the regeneration step, run `python3 packages/icons/audit_optics.py /tmp/sunbeam-icons.json > /tmp/ink.csv`. This uses the same Playwright setup as the native sampler. Compare snapshots with the same Chromium version. The script measures 48 icons per page in gallery order at 96 px, blurs the alpha channel with a 7.5 px Gaussian filter and reports ink area and centroid offsets in grid units. The summary averages the coefficient of variation of ink within each page and the distance of each centroid from the canvas center. Review outliers at actual size with their labels. Level indicators, for example, need to keep a shared baseline.

## Regenerate

Run `pnpm icons:build` from the repository root. Installation and packaging generate the per-icon modules, named exports and paged catalog in `packages/icons/dist`. These files are ignored by Git. Only the Icons route imports the metadata index. Its artwork loads in groups of 42. For application UI import individual modules directly.

When changing drawings or motion, also regenerate the checked-in native data from the repository root. Use Python 3.12, Playwright 1.62 and Chromium 156 on PATH. With no system Chromium, install the matching Playwright browser with `python -m playwright install chromium`.

```sh
node packages/icons/generate.mjs /tmp/sunbeam-icons.json
python packages/icons/generate_go.py /tmp/sunbeam-icons.json
gofmt -w packages/mygo/icons
pnpm check
pnpm docs:build
```

The sampler seeks CSS animations at 24 frames per second. It stores path shapes, transforms and presentation attributes as compressed SVG frames per glyph. Native apps need only the Go module. No registry references unselected drawings in production. Chromium versions can differ slightly in numeric interpolation. Review changes to generated files alongside the source changes. Keep the optical corrections in `icons.go` in sync with `scripts/lib/appearance.mjs`.

Run the [drawing checks](skills/sunbeam-icons/SKILL.md) and compare both platforms at 0.85, 1.25 and 1.5. Check clipped strokes, intersections, hover, completion, reduced motion and end poses. Preserve the [source notices](skills/sunbeam-icons/references/coverage.md) when distributing icons.
