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
