---
name: sunbeam-og
description: Design, audit, and build non-slop 1200x630 Open Graph images and OG Info (og:title, og:description, og:image:alt) backed by Mobbin patterns and Sunbeam design tokens. Use when creating OG images, refactoring OG generators or SEO metadata, reviewing social cards, or fixing generic AI-slop link previews.
---

# Sunbeam OG

A social link preview has two complementary halves: the **`1200x630` OG image** (read at `280-520px` wide, `0.23x-0.43x` scale) delivers **visual proof + one monumental anchor word** with zero counts, pills, or description prose; **OG Info** (`og:title`, `og:description`, `og:image:alt`) delivers the **subject name + one clear factual sentence + visual alt text**. Never shrink a web page, pad cards with metadata clutter, or duplicate copy between the image and HTML meta tags.

Reference gallery and verified anti-patterns: [Mobbin pattern catalog](references/mobbin-patterns.md).

## 1. Universal OG Image Workflow (Any Brand)

Follow Steps 1–4 in order before writing generator code or shipping assets.

### Step 1: Pick an archetype (`A1`–`A5`)

Match the page role to one of five archetypes. Never force every route on a site into one split template.

| ID | Archetype | Best for | Visual structure | Mobbin precedents |
| --- | --- | --- | --- | --- |
| `A1` | Photographic Backdrop + Raised Focus Surface | Home, campaign, launch | Natural or mood-lit photograph with one solid raised artifact and quiet title/mark zone; zero descriptions, counts, telemetry pills, tint washes, or glass blur | Oryzo, Save.design, Faire, Stripe |
| `A2` | Macro Component Specimen on Warm Canvas | Component docs, UI features | Calm warm/tinted canvas + title on one side + one true UI primitive enlarged `1.5x-2.5x`, cropped cleanly at the edge if needed; omit redundant `Components` kicker by default | Productboard, Figma, Framer, Grammarly, Vercel |
| `A3` | Two-Tone Editorial Specimen | Foundations, tokens, concepts | Quiet title + one concrete specimen (swatches, radii, type scale, or `3-6` line code block); omit category kicker by default unless a two-tone lockup genuinely disambiguates | Frontify, Anchor, Notion, Superhuman Docs |
| `A4` | Visual Catalog Motif | Icons, avatars, asset libraries | Calm flat ground + title framing one crisp geometric glyph, emblem, or tightly bounded micro-grid motif (`40-65%` calm field); **zero asset counts** | Linear, Wispr Flow, Bento, Dovetail, Jasper |
| `A5` | Quiet Editorial Typographic Card | Docs index, blog, changelog | Paper/stone ground, crisp 1–2 line display headline, and `50-65%` open vertical void; omit metadata by default (allow a plain-text date only on dated posts/changelogs) | Imprint, Cofounder, Cursor, ChatGPT |

### Step 2: Enforce numeric budgets

Every `1200x630` card must pass these hard bounds. Rules are numbers, not adjectives.

| Dimension | Hard rule | Rationale |
| --- | --- | --- |
| Canvas | `1200x630` (`1.91:1`) | Standard Open Graph / Twitter `summary_large_image` contract |
| 1:1 crop resilience | Safe focal core inside center `630x630` | Compact unfurls (Slack, iMessage, LinkedIn mobile, WeChat, Facebook) crop to square; never bisect a face, word, or lone component |
| Outer safe margin | `>= 64px` on all 4 sides | Clears feed padding and `8-16px` platform corner rounding (Slack, iMessage, Dropbox, Typefully) |
| Bottom-left hazard zone | Keep bottom `70px` height clear of critical text/marks | X overlays domain/title pills bottom-left and badges top-right |
| Display headline | `64-96px` Latin; `68-88px` CJK (`line-height: 1.15-1.25`) | Remains crisp (~`16-24px`) at `300px` feed preview width; cap at `<= 2-3` lines (`2-8` words) |
| Optional kicker / brand mark | `26-34px` (**kickers omitted by default**) | Only use plain-text kicker when title + specimen are ambiguous or on dated posts; renders ~`7-9px` at `300px` |
| Hard legibility floor | `22px` minimum (`<= 20px` banned anywhere) | Sub-`20px` text turns into gray noise in chat unfurls |
| Visual element budget | `2-3` units default (`<= 4` max with optional kicker) | Brand anchor + short headline + 1 focal specimen or backdrop |
| Banned in-image metadata | `0` counts/versions, `0` pill/category/telemetry tags, `0` description paragraphs | Ban `"60+ components"`, `"400 icons"`, `"9 foundations"`, `"136 pages"`, `v0.3.0`, `import` pills, `living-ascii · 16fps`, and baked subtitles |
| Calm-field / whitespace ratio | `40-65%` of total canvas area | Prevents crowding and lets the focal silhouette separate instantly |
| Macro UI specimen zoom | `1.5x-2.5x` real component scale | Keeps strokes, borders, and labels legible instead of shrinking full screens |
| Code snippet cap | `3-6` lines max | Only oversized, tightly cropped code reads at thumbnail width |
| Feed edge separation | Never full-bleed `#FFFFFF` or `#000000` | Use a warm/tinted/photo ground plus optional `1-2px` inset hairline (`rgba(20,17,15,0.08)` light / `rgba(255,255,255,0.12)` dark) |

### Step 3: Design the focal specimen

- **Show the real subject per route.** A `Dialog` card shows a dialog; a `DatePicker` card shows a calendar/date control; a `Progress` card shows a progress track. If two distinct component pages render identical artwork with swapped text, the specimen is fake—replace it.
- **Zero counts, pills, or baked descriptions.** Never put count stats (`60+ components`, `400 icons`, `9 foundations`, `136 pages`, `v0.3.0`), tag/category/telemetry pills, URLs, or `description` paragraphs inside the image. Descriptions belong in `og:description`.
- **Omit kickers and breadcrumbs by default.** When the title + visual specimen already make the subject obvious, show only the quiet top-left brand mark + display title. Never repeat category words or counts just to fill whitespace; if disambiguation is genuinely required, use one plain-text line (`26-34px`), never a pill badge.
- **Keep the brand signature subordinate.** Place a compact monochrome mark or wordmark at top-left on the safe margin (`>= 64px` inset), well clear of the bottom-left `70px` hazard zone.
- **Bleed intentionally or frame cleanly.** Enlarge one UI primitive and let one edge bleed cleanly off the right/bottom border, or seat it on a tinted/raised tray with generous quiet margin. For asymmetric cards (`A2`, `A3`), give copy `42-48%` on the left and dedicate `52-58%` on the right to the enlarged specimen.

### Step 4: Run the 300px light/dark feed review

1. Downscale outputs to `300px` wide (`25%` scale) and mount on both `#FFFFFF` (light feed) and `#0F0F10` (dark feed).
2. Verify crisp card edges on both grounds, sub-second legibility, zero fuzz/truncation (`...`), and zero banned metadata clutter.
3. Overlay a `630x630` center-crop frame and a `70px` bottom-left mask to verify nothing critical clips or gets occluded.

## 2. OG Info Anti-Slop Standard (`og:title`, `og:description`, `og:image:alt`)

Complementarity rule: **OG Image** = visual proof + single anchor word; **OG Info** = subject name + one clear factual sentence + visual alt text. Never duplicate between the two.

| Field | EN budget | ZH budget | Rule |
| --- | --- | --- | --- |
| `og:title` / `twitter:title` | `<= 48` chars (max `60`) | `<= 24` chars (max `30`) | Drop `· Brand` suffix on subpages when `og:site_name` is set; never bare brand on Home (`Sunbeam — Design System` / `Sunbeam — 设计系统`) or generic `Introduction` / `介绍` on docs index (`Documentation` / `设计系统文档`) |
| `og:description` / `twitter:description` | `55-110` chars (sweet spot `65-100`, max `120`) | `22-48` chars (max `55` with Latin proper nouns; `<= 42` CJK-em) | One present-tense factual sentence stating concrete function + constraint or output; no mobile clipping and no cryptic 10-char stubs |
| `og:image:alt` / `twitter:image:alt` | `40-125` chars | `18-60` chars | Describe what is visually depicted in the `1200x630` card (ground + focal specimen/controls), localized to the page language |

- **HTML `<title>` vs `og:title`:** Keep `%s · Sunbeam` in `<title>` for browser tabs/SERPs, keep `og:site_name: "Sunbeam"` once, and drop `· Sunbeam` from subpage `og:title` / `twitter:title` to stop double-branding. Keep canonical component symbols (`Dialog`, `Button`, `DatePicker`, `Empty`) in both EN and ZH `og:title` and deliver Chinese meaning immediately in `og:description`.
- **Zero counts, buzzwords, or self-restating openers:** Ban count bragging & middot telemetry (`5,964 icons · 26 categories · ...`, `60+ components`, `v0.3.0`), marketing fluff (`modern`, `beautiful`, `seamless`, `next-gen`, `blazing-fast`, `effortless`, `all-in-one`, `elevate`, `优雅`, `极致`, `一站式`, `全方位`), and openers that restate the title (`Switch` ≠ `A switch: ...`, `Sunbeam` ≠ `Sunbeam is...`).
- **Zero internal trivia or leaked English in ZH:** Keep pixel math (`14px - 4px = 10px`), spring scale numbers (`0.96`), and optional npm deps (`react-day-picker`) in body prose, not `og:description`. Ban untranslated English/translationese in ZH metadata (`vendored`, `sheet`, `spring`, `focus`); allow only proper nouns/identifiers (`Sunbeam`, `AstraFoundry`, `Base UI`, `React`, `Go`, `SVG`, `PNG`, `Fraunces`, `IBM Plex Sans`, `JetBrains Mono`).
- **Hard `og:image:alt` bans:** Never set `alt === og:title`, `alt === siteName`, or boilerplate prefixes (`Image of...`, `OG image for...`, `这是…的预览图`).

## 3. Anti-Slop Ban List

Reject and rework any OG image, generator, or metadata exhibiting any item below:

| Banned pattern | Why it fails | Required fix |
| --- | --- | --- |
| Count stats & version badges inside images (`60+ components`, `400 icons`, `9 foundations`, `136 pages`, `v0.3.0`) | Meaningless vanity clutter that ages fast and adds noise at `300px` | Remove all counts and version badges from both OG images and OG Info |
| Tag pills, category chips, telemetry pills & default-on kickers (`Components`, `import { ... }`, `living-ascii · 16fps`) | Competes with the title and turns thumbnails into generic SaaS templates | Ban all pills/chips; omit plain-text kickers by default when title + specimen are self-evident |
| Baked `og:description` / subtitle paragraphs, URLs, truncated `...` copy | Duplicates platform unfurl chrome and clips mid-word | Keep images to anchor title + specimen; put the single factual sentence in `og:description` |
| Group-cloned fake specimens | Showing one canned command palette or deploy panel across unrelated routes signals template slop | Build a dedicated `1.5x-2.5x` specimen for each component or route family |
| Neon purple/magenta glows, outer halos, mesh gradients, `backdrop-filter` glass | Generic AI SaaS aesthetic; muddies contrast at thumbnail size | Use flat warm/matte surfaces or natural photography with soft neutral shadows |
| Full-page shrunk screenshots or multi-tile collage walls | Sidebar lists, tables, and tiny buttons dissolve into unreadable dust at `300px` | Isolate one macro component, one `3-6` line code block, or one graphic motif |
| Decorative yellow dots, accent borders, or corner indicator dots | Misuses focal accent color as ornament (classic dark-card slop) | Reserve accent color for at most one real primary action or result |
| Broken concentric radii (`r_inner != r_outer - p`) | Nested corners pinch or look rounder than their outer frame | Compute `r_inner = r_outer - p` mathematically for every nested container |
| Untranslated English in `zh` cards or metadata | Breaks locale trust inside mock UI, labels, and social copy | Localize every visible string and meta tag (allow proper nouns/code identifiers only) |
| `.next` build-artifact font scraping (`.next/static/media/*.p.woff2`) | Silently drops fonts when `.next` is absent and risks faux-bold weights | Load pinned static `.woff2`/`.ttf` font files directly from versioned assets |
| Full-bleed `#FFFFFF` or `#000000` canvases; micro-text `<= 20px` | Edges vanish in light/dark feeds; sub-`20px` text blurs into gray noise | Use warm/tinted/photo grounds + `1-2px` inset hairline; enforce `22px` floor |
| OG Info slop (`alt === title/siteName`, `· Sunbeam` in `og:title`, count telemetry, buzzwords, self-restating leads) | Turns social cards into double-branded, truncated, or meaningless boilerplate | Follow Section 2 budgets, drop subpage brand suffix, write real visual alt text |

## 4. Sunbeam Binding

When designing or generating OG cards and metadata for Sunbeam (`@astrafoundry/design` / `apps/docs`), bind every color, radius, material, backdrop, and font strictly to `packages/web/tokens/sunbeam.json` and `packages/web/fonts/cjk.css`. Zero off-token hardcoded hexes.

### Tokens (`packages/web/tokens/sunbeam.json`)

| Role | Token | Value | OG usage |
| --- | --- | --- | --- |
| Page ground | `--background` (`--ink-50`) | `#faf8f5` (`hsl(40 30% 97%)`) | Light `A3` / `A5` paper ground (never `#FFFFFF` full-bleed) |
| Tinted canvas | `--canvas` / `--canvas-dot` | `#f5f3ef` / `#cec8c0` (`2px`) | `A2` / `A4` specimen stage; put `--canvas-dot` only on `--canvas`, never on `--background` |
| Solid card | `--card` | `#ffffff` (`hsl(0 0% 100%)`) | Crisp UI artifacts floating on `--canvas` or `--background` |
| Primary ink | `--foreground` (`--ink-900`) | `#14110f` (`hsl(22 14% 7%)`) | Headlines, primary specimen text |
| Dark neutral steps | `--ink-800` / `--ink-700` | `#221e1b` / `#38322e` | Secondary strong ink (`--secondary-foreground`) and dark card surfaces |
| Secondary / faint ink | `--muted-foreground` (`--ink-500`) / `--faint` (`--ink-400`) | `#6c6660` / `#988f86` | Optional plain-text kickers (omitted by default), quiet specimen labels |
| Borders & muted fills | `--border` (`--ink-200`) / `--muted` (`--ink-100`) / `--ink-300` | `#dfdad3` / `#efece6` / `#c0b9af` | `1px` hairlines (gap-over-border), wells, secondary fills, quiet data |
| Single yellow focal | `--primary` (`--yellow-500`) / `--primary-foreground` | `#ffcc00` / `#14110f` | **At most 1 primary action or result per card**; `0` yellow if none exists |
| Quiet yellow tint | `--accent` (`--yellow-100`) / `--accent-foreground` (`--yellow-700`) | `#fff3c2` / `#8a6700` | Subtle highlight paired with `--yellow-700` ink |
| Semantic status | `--success` / `--danger` / `--info` | `#1f9e5e` / `#e03f1f` / `#335ddb` | Status icons/dots inside real status specimens only; never running prose |
| Always-dark substrate | `--substrate` / `--substrate-surface` / `--substrate-raised` | `#0a0907` / `#161410` / `#1f1c16` | Mode-invariant dark stage (`--substrate-line: #2d2820`, `--substrate-edge: #3a342a`, `--substrate-hi: #faf8f5`, `--substrate-ink: #dfdad3`, `--substrate-muted: #988f86`) |
| Photo focus & tint | `--substrate-focus` / `--substrate-focus-ink` / `--substrate-tint` / `--substrate-tint-muted` | `#ffffff` / `#14110f` / `hsl(28 34% 78% / 0.46)` (`#dac6b475`) / `hsl(36 30% 94% / 0.72)` (`#f4f1ebb8`) | `A1` single solid focus card, neighbor tint chips (no blur), quiet translucent label if ever needed |
| Ink scrim | `--scrim` | `#14110f` (`<= 55%` opacity) | Linear fade to transparent strictly behind foreground text on photography |
| Inset edge hairline | `--image-outline` | `rgb(0 0 0 / 0.1)` (light) / `rgb(255 255 255 / 0.1)` (dark) | Optional `1px` perimeter hairline for dual-feed separation |

### Radii & Materials

- **Concentric corners:** Every nested box uses `r_inner = r_outer - p` from Sunbeam's scale (`xs 2`, `sm 4`, `md 6`, `lg 10`, `xl 14`, `2xl 18`, `chip 20`, `focus 22`, `3xl 24`, `tile 28`, `stage 40`, `full 9999` px). Example: a `tile` (`28px`) panel with `8px` padding holds `20px` controls; a `stage` (`40px`) card with `16px` inset holds `24px` elements.
- **One material per layer:** Keep **flat** chrome (`--flat-face: rgb(20 18 14 / 0.05)`, no border, gradient, or shadow) strictly separate from **raised** floating layers (`--panel-face-from: hsl(40 14% 96.4%)` to `--panel-face-to: hsl(40 10% 93%)`, `--panel-edge: rgb(20 18 14 / 0.07)`, `--panel-highlight: rgb(255 255 255 / 0.8)`, `--panel-shadow`). Raised controls use `--raised-face-from` (`hsl(0 0% 100%)`) to `--raised-face-to` (`hsl(40 12% 95%)`), `--raised-edge` (`rgb(20 18 14 / 0.08)`), `--raised-highlight` (`rgb(255 255 255 / 0.95)`), and `--raised-shadow`. Recessed tracks use `--well-face` (`rgb(20 18 14 / 0.055)`) + `--well-shadow` (`inset 0 1px 2px rgb(20 18 14 / 0.06)`). Never nest a raised card inside a flat card or mix materials inside one layer.
- **Warm shadows only:** Use `--shadow-1` through `--shadow-5` keyed off warm ink (`rgb(20 18 14 / α)`). Never pure black shadows, colored shadows, or outer glows.

### Living-ASCII Backdrop Anatomy (`A1`)

- Source frame-0 posters from `packages/web/assets/backdrops-ascii/posters/` (`night-pines`, `ocean-reed`, `pink-gladiolus`, `rose-drift`, `sunlit-canopy`, `wildflower-meadow`).
- Preserve wide `16:9` framing—never crop a Living-ASCII poster into a narrow portrait box, which magnifies the `5x7` glyph mesh into pixelated fabric noise. Pick darker plates (`night-pines`, `pink-gladiolus`, `rose-drift`) behind light text.
- Apply zero extra tint overlays, vignettes, or blurs; use `--scrim` (`#14110f`) at `<= 55%` opacity only behind text.
- Layout on one shared inset `p` (`>= 64px` on `1200x630`):
  1. **Mark:** top-left at `p` (`40-48px` `--substrate-focus` glyph tile + `--substrate-hi` wordmark).
  2. **Focus row:** vertical middle (`45-55%`), holding **one** solid surface (`--substrate-focus` `#ffffff`, `--substrate-focus-ink` `#14110f`, `20-24px` radius, `--shadow-5`) with optional `--substrate-tint` chips bleeding off the edges.
  3. **Bottom edge:** keep the bottom `70px` platform hazard zone clear and **omit captions/descriptions by default**—never bake `og:description`, count stats, or fake telemetry pills (`living-ascii · 16fps · loop`).

### Typography, CJK & Bilingual Zero-Leak

- **Latin:** `Fraunces` at weight `400` only (never bold, never italic) with `-0.02em` to `-0.03em` tracking for display titles; `IBM Plex Sans` (`400` / `500`) for specimen UI and optional kickers; `JetBrains Mono` (`400`) for `3-6` line code specimens; `tabular-nums` for aligned numbers.
- **CJK (`packages/web/fonts/cjk.css`):** Always emit `<html lang="zh">` (or `lang="ja"`) in HTML renderers. Use the CJK fallback stacks (`"Songti SC", "Noto Serif SC", "Source Han Serif SC", STSong, serif` display; `"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif` sans; Japanese uses `word-break: auto-phrase`) and set `letter-spacing: 0` on `:lang(zh)` / `:lang(ja)` headings. Compute title sizing from visual line width (`68-88px`, ~`1.85`× Latin width per CJK glyph), not raw `len(title)` against Latin character thresholds.
- **Bilingual zero-leak:** Every visible string in a `zh` card or meta tag—including mock UI controls, field labels, and `og:image:alt`—must be natural Chinese. Keep English only for proper brand/tech names (`Sunbeam`, `AstraFoundry`, `Base UI`, `React`, `Go`, `SVG`, `PNG`, `Fraunces`, `IBM Plex Sans`, `JetBrains Mono`) or literal code identifiers.

### Route-to-Archetype Map & `apps/docs` Output Contract

| `apps/docs` route family | Count (`zh` + `en`) | Archetype | Specimen focus |
| --- | --- | --- | --- |
| `home`, `docs/foundations/photographs` | `4` | `A1` | Full-bleed `16:9` Living-ASCII poster + single solid `--substrate-focus` Sunbeam surface (zero description, counts, or telemetry pills) |
| `docs/components/*` (`55` routes) | `110` | `A2` | Mark + title on left (**omit `Components` kicker by default**) + dedicated `1.5x-2.5x` real component specimen (`Dialog`, `DatePicker`, `Progress`, etc.) on `--canvas` |
| Remaining `8` `docs/foundations/*` (`language`, `color`, `typography`, `material`, `shape`, `motion`, `copy`, `agents`) | `16` | `A3` | Mark + display title (**omit `Foundations` kicker by default**) + authentic foundation specimen (swatches, concentric radii, flat-vs-raised layer, type scale, `3-6` line agent snippet) |
| `icons`, `avatars` | `4` | `A4` | Mark + title + calm `--canvas` / `--background` field framing crisp Sunbeam SVG icon strokes or avatar tiles (`40-65%` calm field; **zero asset counts**) |
| `docs/index` (plus future articles/changelogs) | `2` | `A5` | Quiet paper ground (`--background`), top-left mark, 1–2 line display headline, `50-65%` open void (**zero stats/tags/descriptions**; plain-text date only on dated posts) |

- **Image output contract:** `apps/docs/public/og/<lang>/<key>.jpg` (`zh` and `en`), `1200x630`, `image/jpeg` (`OG_WIDTH = 1200`, `OG_HEIGHT = 630`, `OG_TYPE = "image/jpeg"`), `136` files total. Render deterministically at `2x` (`2400x1260`) via Playwright Chromium and Lanczos-downsample to JPEG quality `88-90` (`15 KB–220 KB`). Load pinned static single-weight `@font-face` files (never `100 900` on a static file; never scrape `.next/static/media/*.p.woff2`) and fail fast if `document.fonts.check()` returns `false`.
- **OG Info contract (`apps/docs/lib/seo.ts`):** Extend `PageMetadataInput` with optional `ogTitle`, optional `ogDescription`, and required non-empty `ogImageAlt`; drop `· Sunbeam` from subpage `openGraph.title` / `twitter.title` (keep `%s · Sunbeam` only in HTML `<title>`); reuse one `buildHomeMetadata(lang)` across `app/page.tsx`, `app/[lang]/layout.tsx`, and `app/[lang]/(home)/page.tsx`; strip count concatenation from `/icons/` metadata; support optional `ogTitle` / `ogDescription` / `ogImageAlt` overrides in `apps/docs/lib/source.ts`.
- **CI hook:** Validated by `apps/docs/scripts/check-og.mjs` during `pnpm --filter docs check` and root `pnpm check`.

## 5. Pre-Delivery Audit Checklist

Run every visual, copy, and automated gate before shipping:

1. **300px dual-feed sheet:** Render a contact sheet at `300px` wide (`25%` scale) over `#FFFFFF` and `#0F0F10`. Verify crisp edges, instant legibility, and distinct per-route silhouettes.
2. **Crop & hazard masks:** Check `630x630` center-crop resilience, `>= 64px` margins, bottom-left `70px` hazard zone, and `8-16px` rounded corners. Zero clipped text or bisected focal subjects.
3. **Numeric budgets & zero image clutter:** Verify `2-3` default (`<= 4` max) units, `40-65%` calm field, `<= 2-3` headline lines, `64-96px` Latin / `68-88px` CJK display size, zero text `<= 20px`, `1.5x-2.5x` specimen zoom, `3-6` max code lines, and **zero counts, version badges, pill tags, telemetry bars, baked descriptions, or redundant kickers**.
4. **Specimen honesty:** Confirm every route renders its own authentic subject—zero group-cloned mockups.
5. **Sunbeam token & material fidelity:** Confirm zero off-token hexes, exact `r_inner = r_outer - p`, `<= 1` yellow `#ffcc00` primary action/result, `--scrim <= 55%`, strict flat vs raised layer separation, and no `backdrop-filter` blur or neon glows.
6. **OG Info anti-slop check:** Verify EN/ZH budgets (`og:title` `<= 48`/`<= 24`, `og:description` `55-110`/`22-48`, `og:image:alt` `40-125`/`18-60`), no `· Sunbeam` in subpage `og:title`, non-bare Home title, real visual `og:image:alt` (`alt !== title && alt !== siteName`), zero counts/buzzwords/self-restating leads, and clean image-vs-copy complementarity.
7. **Font & locale integrity:** Confirm pinned static font files load (no `.next` scraping, no fallback system serif), `<html lang="zh">` with `letter-spacing: 0` on CJK headings, and zero untranslated English leaks in `zh` cards or metadata.
8. **Automated validation:** Run `node apps/docs/scripts/check-og.mjs` (or `pnpm --filter docs check`) to confirm all `136` routes pass dimension, file-size, edge, specimen-uniqueness, zero-metadata, bilingual, and OG Info gates.
