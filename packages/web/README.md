# @astrafoundry/design

The shared visual layer of AstraFoundry sites: Sunbeam tokens for Tailwind v4, vendored beUI motion components, presentation primitives, and the floating mock UI stage (product demos on soft, motion-blurred photographs).

This is the web package of the [Sunbeam monorepo](../../README.md); its twin for native apps drawn by MyGo is [`packages/mygo`](../mygo/README.md), built from the same tokens. `@astrafoundry/design` is the versioned package sites install. Product sites must not copy these files.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/AstraFoundry/design/main/docs/images/components-dark.png" />
    <img src="https://raw.githubusercontent.com/AstraFoundry/design/main/docs/images/components-light.png" alt="Sunbeam's web components: buttons in three sizes and variants, round icon buttons, a segmented control, and a raised panel." width="960" />
  </picture>
</p>

The package contains no user-facing copy. Every label, title and accessible name comes in through props from the site's dictionary. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Contents

| Path                   | What                                                                                                                                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tokens/sunbeam.json`  | Token values, the single source for both platforms. `tokens/sunbeam.css`, the skill's token tables, the DESIGN.md front matter and the MyGo package's `tokens_gen.go` are generated from it (`pnpm tokens:build`; tests fail on drift).          |
| `DESIGN.md`            | Sunbeam in the open DESIGN.md format (published at `/design.md`); see [DESIGN.md](#designmd).                                                                                                                                                    |
| `skills/sunbeam/`      | `SKILL.md`, the Sunbeam specification as an Agent Skill (published at `/design` and `/design/skill.md`).                                                                                                                                         |
| `tokens/sunbeam.css`   | `:root` / `.dark` semantic tokens, ink and yellow scales, the always-dark substrate, warm two-layer shadows.                                                                                                                                     |
| `tokens/theme.css`     | Tailwind v4 `@theme inline` mapping, `@custom-variant dark`, keyframes and utilities; `@source` for the package itself.                                                                                                                          |
| `tokens/material.css`  | The flat and raised materials: layer toggles, `material-*` utilities and `rounded-continuous-*` corners; see [Materials](#materials).                                                                                                            |
| `tokens/base.css`      | Document defaults: body colors and font, selection, focus ring, reduced motion.                                                                                                                                                                  |
| `fonts/cjk.css`        | Font stacks with Chinese (`:lang(zh)`) and Japanese (`:lang(ja)`) fallbacks.                                                                                                                                                                     |
| `styles.css`           | All of the above, in order.                                                                                                                                                                                                                      |
| `src/ui`               | Over 60 components on Base UI (forms, overlays, navigation, display; see the [docs site](../../apps/docs)), plus `Container`, `Reveal`, `Brand`, `BrandMark`, `ChatMessage`, `SiteHeaderShell`, `SiteFooterShell`, `LocaleSwitch`, `LocaleList`. |
| `src/mock`             | `Backdrop`, `BackdropCard`, `FloatingStage`, `AppWindow`, `DesktopWindow`, `MockFrame`, `useStepTimeline`, `useInViewOnce`.                                                                                                                      |
| `src/beui`             | Vendored beUI. See [`docs/beui.md`](docs/beui.md).                                                                                                                                                                                               |
| `assets/`              | Backdrop manifest, originals and the image build script.                                                                                                                                                                                         |
| `../../examples/taste` | A consumer of this package. Add further taste examples beside it; they are not published.                                                                                                                                                        |

## Sunbeam Icons

Design imports individual components from `@astrafoundry/icons`. If your app imports icons directly, add `npm install @astrafoundry/icons` to your setup.

```tsx
import { IconProvider } from "@astrafoundry/icons";
import { Globe } from "@astrafoundry/icons/globe";
import { CircleCheck } from "@astrafoundry/icons/circle-check";

<IconProvider size={20} strokeWidth={1.3} color="currentColor">
  <Globe title="Language" />
  <CircleCheck state={saved ? "complete" : "pending"} />
</IconProvider>
```

Use individual paths for predictable loading. Bundlers with tree shaking can also import named icons from `@astrafoundry/icons`. React 19 installs the styles for mounted icons. Hover or focus the parent button or link to play a preview. Set `active` to play it programmatically, `animated={false}` to opt out, and `open` on Folder to hold its open pose. Check and X families trace strokes on `complete` and `error` respectively. CircleCheck and CircleX also accept `pending`. Motion respects the system preference.

The nominal stroke range is 0.85–1.5 with a default of 1.25. Color inherits from text by default. Decorative icons are hidden from assistive technology. Give an icon-only button an accessible name.

## Use in a Next.js site

Install the published package:

```sh
npm install @astrafoundry/design
```

```json
{ "dependencies": { "@astrafoundry/design": "0.3.0" } }
```

Both packages are public on npmjs. Remove any old `@astrafoundry:registry=https://npm.pkg.github.com` mapping before installation.

Peer dependencies: `react`, `react-dom` 19, `motion` 13, `tailwindcss` 4; optionally `next-themes` (theme toggle), `shiki` (code blocks) and `sharp` (backdrop build).

**Transpile.** Workspace installs resolve TypeScript sources. The npm tarball's `publishConfig` points `exports` at compiled ESM in `dist/`. Add the package to `transpilePackages` either way:

```ts
// next.config.ts
const config = { transpilePackages: ["@astrafoundry/design"] };
export default config;
```

**Styles.** Import Tailwind, then the package, in the global stylesheet. `theme.css` registers the package's own sources with `@source`, so its classes are generated without extra configuration.

```css
@import "tailwindcss";
@import "@astrafoundry/design/styles.css";
```

**Fonts.** Load the Latin faces with `next/font` and expose them as CSS variables; the CJK fallbacks apply by `<html lang>`.

```tsx
const display = Fraunces({ subsets: ["latin"], variable: "--font-latin-display" });
const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-latin-sans",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-latin-mono" });
// <html lang={tag} className={`${display.variable} ${sans.variable} ${mono.variable}`}>
```

**Theme.** Dark mode is the `.dark` class on `<html>` (for example `next-themes` with `attribute="class"`). Components use semantic utilities only and never write `dark:`. A part of the page can take the other scheme with `.dark` or `.light` on its root, as a dark panel over a light page.

## Materials

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/AstraFoundry/design/main/docs/images/materials-dark.png" />
    <img src="https://raw.githubusercontent.com/AstraFoundry/design/main/docs/images/materials-light.png" alt="The same controls flat on the page and raised in a panel." width="960" />
  </picture>
</p>

A layer has one material, and every control in it takes that material. The page and its chrome are **flat**: a control is a translucent fill with no edge, gradient or shadow. A layer floating above them is **raised**: its controls get a faint top-to-bottom gradient, a translucent 1px edge, a 1px highlight inside the top edge and layered warm shadows. In dark mode a raised face is a lighter gray than the panel under it, with half-black shadows. The [skill](skills/sunbeam/SKILL.md#4-materials) has the full rules.

```tsx
import { Button, IconButton, Panel, Segmented } from "@astrafoundry/design/ui";

<header className="flex gap-2">
  <Button variant="secondary">{copy.chat}</Button> {/* flat */}
</header>
<Panel scheme="dark" className="w-96">
  <div className="flex gap-2">
    <IconButton label={copy.fullScreen}><Expand /></IconButton> {/* raised */}
    <Button variant="secondary" className="grow">{copy.capture}</Button>
  </div>
  <Segmented label={copy.background} value={mode} onValueChange={setMode} iconOnly options={modes} />
</Panel>
```

- `Button`, `LinkButton` and `IconButton` (`primary` and `secondary`) and `Segmented` follow their layer. `Panel` opens a raised layer (`material="flat"` for a card that stays on the page); `data-material="raised"` or `"flat"` on any element does the same for markup of your own.
- `material-face`, `material-face-primary`, `material-thumb` (the chosen segment) and `material-well` (a track of choices) style your own controls by their layer; `material-panel` is the surface of a raised layer.
- `rounded-continuous-tile` (or any radius, as `rounded-continuous-3xl`) curves corners continuously where the browser supports `corner-shape: squircle`, growing the radius by 1.5 to keep the corner as soft, and falls back to a circular corner elsewhere. Use it on panels and cards; pills stay `rounded-full`.
- A `.dark` or `.light` part inside a layer keeps that layer's material: the layer toggles carry no colors, which resolve at each control.
- The `dark:` variant keys off `.dark` ancestors only, so vendored beUI under a `.light` part inside a dark page still takes its dark styles.

## Interaction sounds

Import `@astrafoundry/design/sounds` separately to opt in. The same 32 actions have a short flat sound and a more resonant raised sound. The player starts muted and loads no remote assets.

```ts
import { createSoundPlayer } from "@astrafoundry/design/sounds";

const audio = createSoundPlayer();
function onSoundPreferenceChange(enabled: boolean) {
  audio.setEnabled(enabled);
  if (enabled) audio.play("toggleOn", "raised");
}
```

See [control bindings](docs/sound-bindings.md) for automatic feedback, materials and teardown. The [Chinese sound guide](docs/sounds.md) lists all actions and their timings. Use `encodeWav(name, material)` for a single file. After building from the repository root, run `node packages/web/scripts/export-sounds.mjs ./dist/sunbeam-sounds` to write all 64 WAVs and a JSON manifest.

## Components

```tsx
import { Brand, Container, LinkButton, SiteHeaderShell } from "@astrafoundry/design/ui";
import {
  AppWindow,
  FloatingStage,
  useInViewOnce,
  useStepTimeline,
} from "@astrafoundry/design/mock";
import { TextReveal } from "@astrafoundry/design/beui/motion/text-reveal";
```

- `LinkButton` renders a plain anchor; pass the site's locale-aware link as `as={AppLink}`. `SiteFooterShell` takes the same through `linkAs`.
- `SiteHeaderShell` takes `brand`, `nav`, `actions` and a `mobileMenu(close)` render function; `menuLabels` is required with a mobile menu.
- `LocaleSwitch` and `LocaleList` take the label and the list of `{ locale, tag, name, href, current }` links; switching locale is a full page load.

### Mock demos

A demo is a mock window on a `FloatingStage`, driven by a scripted timeline that starts when the reader scrolls to it:

```tsx
"use client";

const DELAYS = [900, 1400, 1100] as const;

export function ProductDemo({ label }: { label: string }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>(0.2);
  const { step } = useStepTimeline(DELAYS, inView);
  return (
    <FloatingStage backdrop="field" priority>
      <div ref={ref}>
        <AppWindow label={label} className="h-[520px]">
          {/* product-specific mock content keyed off `step` */}
        </AppWindow>
      </div>
    </FloatingStage>
  );
}
```

Rules the primitives enforce or expect:

- Mock surfaces are solid (`bg-card`, hairline border, `shadow-5`) with real hierarchy. No glass, glow or colored gradients. Text set over the photo gets the ink scrim only (`FloatingStage scrim="top" | "bottom"`).
- `AppWindow`, `DesktopWindow` and `MockFrame` announce the demo as one image (`role="img"` with the required `label`) and make its contents `inert`. Interactive controls such as a replay button go outside the window.
- `useStepTimeline` waits for `running` (pair it with `useInViewOnce`) and, under `prefers-reduced-motion`, reports the final step immediately and schedules nothing. `Reveal` renders in place under reduced motion.
- Product-specific mocks (Arion's dictation pill, Telo's chat layout, Lyra's workspace) live in the consuming site's widgets, not here.

### Backdrop cards

`BackdropCard` is Sunbeam's signature surface: a photograph, the mark and wordmark top-left, one solid focus surface (`bg-substrate-focus`, white in both modes) flanked by tint chips that bleed off the edges, a status line under it and a muted caption bottom-left on the same inset as the mark. The wordmark (`wordmarkAs`) and caption are real text; the focus row is `inert` and hidden from assistive technology. Pass `played={inView}` to play the focus row's entrance once, and `guides` to draw the inset, the focus axis and the numbered zones.

```tsx
const [ref, inView] = useInViewOnce<HTMLDivElement>(0.4);
<div ref={ref}>
  <BackdropCard
    backdrop="gladiolus"
    wordmark={copy.name}
    mark={<BrandMark />}
    before={{ title: copy.token, detail: "--yellow-500" }}
    focus={copy.message}
    after={{ title: copy.export }}
    status={copy.status}
    caption={copy.caption}
    played={inView}
  />
</div>;
```

## Agent skill

`skills/sunbeam/SKILL.md` is the Sunbeam specification for people and coding agents: principles, tokens, type, materials, backdrop cards, feature tiles, 3D demonstration figures, motion, copy and a review checklist. Its token tables are generated; edit the prose, then run `pnpm tokens:build`. Install it with the skills CLI (`npx skills add https://github.com/AstraFoundry/design/tree/main/packages/web/skills/sunbeam`), download it from `https://astrafoundry.si/design/skill.md`, or read `skills/sunbeam/SKILL.md` from the installed package.

For icon work, install the entire [sunbeam-icons](../icons/skills/sunbeam-icons/SKILL.md) directory. It includes 5,964 icons across 26 [categories](../icons/skills/sunbeam-icons/references/coverage.md), SVG export, geometry checks for new drawings and optional motion CSS. Run `node skills/sunbeam-icons/scripts/icons.mjs demo --out motion.html` with Node 24 for an interactive preview in both themes. See the [motion guide](../icons/skills/sunbeam-icons/references/motion.md) for hover, toggles and task feedback. Run `node skills/sunbeam-icons/scripts/icons.mjs categories` to list category IDs. The original candidate sheets still use their own data. Product components import the React modules from `@astrafoundry/icons`.

## DESIGN.md

`DESIGN.md` is Sunbeam in the open [DESIGN.md](https://github.com/google-labs-code/design.md) format, for any agent or design tool that reads it. `pnpm tokens:build` writes its front matter from `tokens/sunbeam.json`: colors as hex with `{colors.x}` aliases, a `dark-` twin of every semantic color, the `typography`, `rounded`, `spacing` and `components` groups, and a derived `-dark` variant of every component that uses a mode-dependent color. The body is written by hand in the format's section order. `pnpm test` runs the official linter (`@google/design.md`) and fails on any error or warning, including a component pair below WCAG AA contrast. Fetch it with `curl -fsSL https://astrafoundry.si/design.md -o DESIGN.md`, or import `@astrafoundry/design/DESIGN.md`.

## Backdrops

`assets/backdrops.json` lists every backdrop: `id`, `status`, `source` (frame-0 JPG poster under `assets/backdrops-ascii/posters/`), `video` (seamless MP4 loop under `assets/backdrops-ascii/videos/`), `sourceUrl`, `author`, `license`, `focalPoint`, `dominantColor`, `usage`, `notes`. All assets are committed locally; nothing is hotlinked at runtime, and no Unsplash assets remain.

Render a site's backdrops into its public directory:

```sh
# in this repository (paths are relative to where you run the command)
pnpm assets:build <outDir>

# in another repository, with sharp installed
pnpm exec astrafoundry-backdrops public/backdrops
```

For each `ready` entry it writes `<id>/wide-1200`, `wide-2400` (1.62:1) and `tall-900` (2:3) as AVIF and WebP, plus `desktop.jpg` (800 × 1000, under 200 KB) for native apps, and copies each referenced MP4 once into `<outDir>/videos/`. In this repository the script also regenerates `src/mock/backdrops.generated.ts` (blur placeholder, average color, object position, video path) and the manifest's `dominantColor`.

`<Backdrop id="field" />` renders a decorative `<picture>` (portrait crop on narrow portrait screens, AVIF before WebP) over the placeholder, layered beneath a muted looping `<video>` (`motion-reduce:hidden`, `playsInline`, `preload` tied to `priority`), served from `/backdrops/` (`basePath` to change). Only ready ids type-check.

| id             | Status | Use          | ASCII Asset (`assets/backdrops-ascii/`) |
| -------------- | ------ | ------------ | --------------------------------------- |
| `field`        | ready  | Lyra         | `wildflower-meadow`                     |
| `arion-meadow` | ready  | Arion        | `wildflower-meadow`                     |
| `telo`         | ready  | Telo         | `sunlit-canopy`                         |
| `brand-hero`   | ready  | astrafoundry | `night-pines`                           |
| `gladiolus`    | ready  | design       | `pink-gladiolus`                        |
| `pink-motion`  | ready  | design       | `rose-drift`                            |
| `ocean-reed`   | ready  | design       | `ocean-reed`                            |

Regenerate the ASCII loops with `python3 packages/web/scripts/build-ascii-backdrops.py --living-ascii /path/to/living-ascii` (see section 5 of `skills/sunbeam/SKILL.md` for the generation standard).

## Scripts

```sh
pnpm build         # tsc to dist/
pnpm typecheck
pnpm lint
pnpm test          # token, skill, DESIGN.md and Go drift check + vitest
pnpm tokens:build  # regenerate tokens/sunbeam.css, the skill's token tables, DESIGN.md and ../mygo/sunbeam/tokens_gen.go
pnpm assets:build <outDir>
pnpm check
```

## Publishing

Follow the [monorepo release guide](../../README.md#release). The pnpm tarball points JavaScript and type exports at `dist/` and includes the sources for Tailwind. Icons ship separately.
