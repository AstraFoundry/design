# Sunbeam Avatars

Enter a name or account ID to generate a portrait. Within the same generator version, the same seed and manual overrides always select the same parts. Randomize picks a new seed while keeping locked traits. Reset clears manual overrides. Copy recipe includes the seed and locked traits; paste it back into the seed field to restore the portrait.

<p>
  <img src="images/mina.webp" width="72" alt="Mina" />
  <img src="images/otis.webp" width="72" alt="Otis" />
  <img src="images/iris.webp" width="72" alt="Iris" />
  <img src="images/ren.webp" width="72" alt="Ren" />
  <img src="images/lou.webp" width="72" alt="Lou" />
  <img src="images/sol.webp" width="72" alt="Sol" />
  <img src="images/jun.webp" width="72" alt="Jun" />
  <img src="images/aya.webp" width="72" alt="Aya" />
</p>

## Quick start

From the repository root, build the generator and run the tests with Node 24 and Python 3.

```sh
node packages/avatars/build.mjs
node --test packages/avatars/src/avatar.test.mjs
```

Open `packages/avatars/dist/avatar.html` to try the editor offline. The default seed is `初夏`. The browser runtime does not require Python, Blender, or any external service. The [sample images](images/) can be used directly as avatars; each is a 384 × 384 WebP. Masking and crop shape are handled by the UI.

## Customizing portraits

| Tab | Option | Values |
| --- | ------ | ------ |
| Style | Blunt bob fringe `fringe` | `swept`, `airy`, `straight`, `parted` |
| Color | Blunt bob dye `dye` | `streaks`, `inner`, `both` (select a highlight color first) |
| Face | Eye color `eyeColor` | `dark`, `ocean`, `hazel`, `jade`, `honey`, `lilac`, `rose`, `slate` (hidden when eyes are `happy`) |
| Outfit | Frame `frame` | `classic`, `fine` (available on both `round` and `square` glasses) |

Hair includes `frost` and `sakura`, skin includes `ivory`, and all four outfits include `snow` and `ink`.

## Hats and hat colors

Choose hair style, hat, and hat color independently under Style. Try `知禾` for a wine beret, mint highlights, and gold round glasses, or `薄茶` for a cream beret with a knit turtleneck. Picking a hat color while no hat is worn puts on a beret; selecting `none` removes the hat while preserving hair and highlights. Head pose is also adjusted under Style.

| Option | Values |
| ------ | ------ |
| `hat` | `none`, `beret`, `cap`, `beanie` |
| `hatColor` | `poppy`, `sun`, `jade`, `sky`, `iris`, `navy`, `cream`, `pink`, `ink`, `midnight`, `coral`, `wine`, `camel`, `sage` |
| `hatColor: "match"` | Follows the outfit color. Caps keep the cream button and badge; beanies keep the yellow pom-pom. |

[Hat models](art/hats.py) share head coordinates with [hair styles](art/avatar.py). The beret drapes to one side with a brim and stem. Caps and beanies each have two crown sizes chosen automatically for the active hairstyle, and putting on a hat adjusts bangs and buns accordingly. All ten hairstyles pair with all three hats.

## Blunt bob, highlights, and glasses

Try seed `蓝山` for a frost blunt bob with pearl inner dye and gold round glasses, or `青希` for ink hair with cherry streaks.

- Select `bobCut` under Style for a jaw-length blunt cut with independent fringe choices. The original `bob` remains available.
- Select `highlights` under Color. Highlights follow each hairstyle's strand flow: `none` for solid hair, plus `honey`, `pearl`, `rose`, `cherry`, `lilac`, `sky`, and `mint`.
- Select `round` or `square` under Outfit, then pick `glassesColor`: `black`, `amber`, `gold`, `silver`, `rose`, `wine`, `jade`, and `navy`. `gold` and `silver` render with metallic reflections. Picking a lens frame color while no glasses are worn selects `round`.

## Legacy recipes

New recipes start with `avatar:5?`. Older recipes can be pasted directly into the seed field and are upgraded when copied. Legacy `style: "cap"` and `style: "beanie"` map to `style: "base"` with the corresponding hat and `hatColor: "match"`. Legacy `glasses: "amber"` maps to `glasses: "round"` with `glassesColor: "amber"`.

## How other avatar libraries map seeds to traits

| Library & source | Mapping approach | Design takeaway |
| ---------------- | ---------------- | --------------- |
| [DiceBear 11.x · Prng.ts](https://github.com/dicebear/dicebear/blob/11.x/src/js/core/src/Prng.ts) | Hashes `seed:key` with FNV-1a and feeds Mulberry32. Deduplicates and sorts options before weighted or uniform selection. | Give every trait an independent key so option order never shifts results. |
| [Boring Avatars · Beam](https://github.com/boringdesigners/boring-avatars/blob/master/src/lib/components/avatar-beam.tsx) & [utilities](https://github.com/boringdesigners/boring-avatars/blob/master/src/lib/utilities.ts) | Reduces the name to a 32-bit integer, reading modulo, decimal digits, and parity for colors, rotation, offset, and expression. | A tiny pure function reproduces abstract graphics, though digits shared across traits couple them. |
| [Multiavatar · multiavatar.js](https://github.com/multiavatar/Multiavatar/blob/main/multiavatar.js#L691-L771) | Takes the first 12 hex digits of SHA-256 in pairs to pick background, clothing, head, mouth, eyes, and top, then selects a theme. | Keep geometry and material slots separate inside one shared coordinate frame. |
| [Jdenticon · hashUtils](https://github.com/dmester/jdenticon/blob/master/src/common/hashUtils.js) & [iconGenerator](https://github.com/dmester/jdenticon/blob/master/src/renderer/iconGenerator.js) | Accepts an existing hash or hashes the input, reading shape, rotation, hue, and palette slices while rejecting low-contrast pairings. | Even after deterministic selection, verify occlusion, foreground contrast, and small-size legibility. |

## Seeds and part selection

1. **Independent per-trait draw.** `traits.mjs` normalizes `seed` to Unicode NFC while preserving case and whitespace. For each tuple of version, trait ID, option ID, and seed, it hashes with FNV-1a and mixes bits to produce a uniform `U` in `(0, 1)`. Each candidate scores `-ln(U) / weight`, and the lowest score wins (ties break lexicographically by option ID). Reordering, renaming labels, or inserting unrelated traits leaves existing selections unchanged; adding an option only affects seeds that draw it.
2. **Draw first, coordinate second.** Twenty traits are split into Style, Face, Outfit, and Color. Explicit overrides win first, followed by built-in seed presets, then weighted random draws (so neutral eyes and smiles appear more often). Both bobs, braids, and headphones hide earrings; switching back restores the prior choice. Deeper skin tones adjust lip and blush colors. Hat color follows the outfit only when `hatColor` is `"match"`.
3. **Real-time 3D part composition.** Python authoring sources export local coordinates, material slots, and pose vectors. The browser computes surfaces, depth, occlusion, lighting, and shadows locally with zero dependency on sample images. Blender reads the same part manifest and pose under Cycles, so lighting differs slightly from the browser preview.
4. **Determinism is not uniqueness.** Across `user-0` through `user-9999` in v5, all 10,000 seeds produce distinct trait combinations and every option appears at least once. That measures config space rather than guaranteeing every thumbnail looks distinct at small sizes. Prefer stable internal IDs in products so display-name edits do not swap portraits. Recipes are human-readable; do not place emails or other personal data inside public recipes.
5. **Long-term persistence.** Within a pinned generator version, storing the seed and overrides is enough. To preserve appearance across versions, store all resolved traits and pin that version of the generator. For pixel-exact output, store the exported image.

## Integration

Copy the built `dist/avatar.mjs` into your site and import it directly. The snippet below runs in the browser.

```js
import { avatarURL, avatarCode, parseAvatarCode } from "./avatar.mjs";

const src = avatarURL("member-42", { size: 96 });
const code = avatarCode("知禾", { eyes: "open", outfit: "knit" });
const { seed, overrides } = parseAvatarCode(code);
const edited = avatarURL(seed, { ...overrides, size: 96 });
```

Pass `src` or `edited` into Sunbeam's `Avatar` with the person's real accessible name. Generation is synchronous, so cache rendered outputs by seed, overrides, and size for lists. For large batches, call `avatarPixels` inside a Worker.

| Export | Purpose |
| ------ | ------- |
| `randomSeed()` | Generates a new storable seed |
| `options`, `palettes` | Allowed trait values and hex color maps |
| `avatarTraits(seed, overrides?)` | Resolves all 20 deterministic trait values |
| `avatarScene(seed, overrides?)` | Returns part list, materials, and pose |
| `avatarPixels(seed, { size, antialias, ...overrides })` | Returns an RGBA `Uint8ClampedArray` for Node or Workers (default 384 px) |
| `avatarURL(seed, { size, antialias, ...overrides })` | Returns a PNG data URL in the browser (default 128 px) |

Sizes accept integers from 16 to 1024. Sizes at or below 128 px enable 2× supersampling by default. The studio downloads a 768 × 768 square PNG; circular cropping is left to the UI.

## Blender renders

Run with Blender 4.3.2 and Node 24 from the repository root. Replace `知禾` with any seed or copied recipe string (quote recipes containing special characters). Output writes to `portrait.webp` inside the target directory, overwriting any prior file there.

```sh
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- --seed '知禾' --size 512 --out packages/avatars/dist/example
```

Replace `--seed '知禾'` with a sample name such as `mina` to re-render an example. Omitting both seed and sample name renders all eight examples; pass a separate `--out` directory if you want to keep originals.

## Wardrobe and materials

Click the circular main portrait in the studio to inspect the square image at larger size.

| Outfit ID | Details |
| --------- | ------- |
| `knit` | V-stitch knit pattern and folded ribbed turtleneck |
| `hoodie` | Double-layer hood trim, fleece texture, braided drawstrings, and metal eyelets |
| `crew` | Fine cotton jersey, contrast collar trim, and raglan seams |
| `polo` | Piqué weave, separate collar, placket, and two-hole buttons |

[Wardrobe modeling](art/wardrobe.py) defines body and collar surfaces with closed control-point rings subdivided identically in both the browser and Blender. In material names, the prefix before `/` picks the color slot and the suffix picks the weave (for example, `milk/cord` renders a cream braided drawstring). The body uses `top/body`, switching weave per outfit automatically. Hats rotate with the head. The browser attenuates fine weave amplitude at smaller output sizes to avoid moiré; [Cycles materials](art/textiles.py) drive color, bump, and sheen procedurally.

Pass `--wardrobe` to export both `portrait.webp` and `wardrobe.blend` for editing meshes and materials. The model is framed as a front bust cut cleanly below the lower frame edge.

```sh
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- --seed '知禾' --wardrobe --size 704 --samples 80 --out packages/avatars/dist/example
```

In Blender's Outliner, keep `Head` enabled and show only one of the four `Wear · …` collections at a time. Toggle both viewport and render icons together (enable them via the Outliner filter popover if hidden). Each outfit shares the same pose and palette so geometry and materials can be edited offline.

## Hair strands and highlights

[Hair modeling](art/avatar.py) specifies independent direction, bend, twist, and origin per strand. Short cuts hug the hairline, parted bangs sweep outward from the part line, and braids step cleanly down each segment. `hair` sets the base tone and `highlights` sets the streak color. Each strand's `streaks` list defines highlight centers and half-widths in radians; every main ribbon carries a companion fine strand curving with it.

The blunt bob keeps a straight back hem while cheek-framing strands vary subtly in length. `curl` controls horizontal tip tuck along the lower half via a quadratic curve shared between the browser and Blender, steering streaks, fibers, and specular bands along the curl. Inner dye stays tucked behind the jaw without altering the face sphere.

The [browser renderer](src/renderer.mjs) computes strand fibers and anisotropic highlight bands in each strand's local frame so they rotate with the pose, fading fine strands gently as spacing approaches pixel scale.

[Blender strands](art/strands.py) emit separate meshes. Open the `Head` collection in `wardrobe.blend` and select objects containing `hair`. The `Flow` UV drives fiber and highlight direction, `Strands` vertex attributes shade per-strand contrast, and `Highlights` vertex attributes control dye blend ratios. Tune anisotropy, base color, and bump in the Shader Editor.
