# Sunbeam avatars

Five original collections for review. Each image is a square, opaque 384 × 384 WebP. The artwork carries its own light and shadow. The surrounding UI controls the crop and the thin image outline.

| Set | Study | Intended use |
| --- | --- | --- |
| A · Sunday 晴日 | <img src="images/sunday/mina.webp" width="64" alt="Mina"> <img src="images/sunday/otis.webp" width="64" alt="Otis"> <img src="images/sunday/iris.webp" width="64" alt="Iris"> | Member portraits distinguished by hair, headwear and glasses |
| B · Mallow 软糖 | <img src="images/mallow/mochi.webp" width="64" alt="Mochi"> <img src="images/mallow/biscuit.webp" width="64" alt="Biscuit"> <img src="images/mallow/pepper.webp" width="64" alt="Pepper"> | Friendly animal faces for personal profiles |
| C · Relay 电波 | <img src="images/relay/tuner.webp" width="64" alt="Tuner"> <img src="images/relay/snap.webp" width="64" alt="Snap"> <img src="images/relay/pager.webp" width="64" alt="Pager"> | Pocket electronics for assistants, especially in a rounded square |
| D · Loop 回环 | <img src="images/loop/clover.webp" width="64" alt="Clover"> <img src="images/loop/twist.webp" width="64" alt="Twist"> <img src="images/loop/petal.webp" width="64" alt="Petal"> | Simple silhouettes for teams and anonymous accounts |
| E · Horizon 远景 | <img src="images/horizon/summit.webp" width="64" alt="Summit"> <img src="images/horizon/sail.webp" width="64" alt="Sail"> <img src="images/horizon/orchard.webp" width="64" alt="Orchard"> | Layered landscapes for groups and workspaces |

## Generate a Sunday portrait

Run `node packages/avatars/sunday/build.mjs` from the repo root with Node 24 and Python 3. Open `packages/avatars/dist/sunday.html` to enter a seed, lock individual features and export a PNG. The standalone `dist/sunday.mjs` module renders new portraits without any image files. The eight Sunday studies remain available as fixed presets.

See [Sunday generation and API](sunday/README.md) for the seed algorithm, references, browser and Blender examples, and tests.

## Review

From the repository root, run `node packages/avatars/review.mjs` with Node 24. Open `packages/avatars/review.html` in a browser. The file includes the images, Sunbeam tokens and icons and works offline. An optional output path lets you write the file elsewhere.

Switch between 24, 32 and 40 px, compare both crops and check the dark theme. Click an image to see its group overlap, save the square original or add it to the shortlist. The arrow keys move between images. Copy the shortlist from the heart button before closing if the browser blocks local storage.

## Use an image

[The catalog](catalog.json) lists the filenames in review order. The stable identifier is the set and name, e.g. `mallow/mochi`. Copy any selected files from `images/` to the corresponding directory under your app’s `public/avatars/`. No package installation or remote image service is required for the artwork.

```tsx
import { Avatar } from "@astrafoundry/design/ui";

<Avatar name="Lin Chen" src="/avatars/mallow/mochi.webp" size="md" />
```

Keep the person's name as the accessible label and initials fallback. The collections are separate from the published packages and leave the default components unchanged.

## Render from source

The Blender 4.3.2 scripts in [art](art/) build the geometry, materials and lights from scratch. The shared studio uses an orthographic camera, a large light above the left edge and a warm reflected light. No models or textures need to be downloaded.

Run from the repository root. Pass set names or individual slugs after `--`. Without a selection the script renders all 40 files. Use a separate output directory for drafts.

```sh
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- mochi --out packages/avatars/dist/proof
blender -b --python-exit-code 1 -P packages/avatars/art/render.py -- relay
```

When adding an avatar, add its design to the corresponding Python module and its name to the catalog. Rebuild the sheet to check the file list against the catalog.

## References

[DiceBear](https://www.dicebear.com/) and [Multiavatar](https://multiavatar.com/) informed the emphasis on recognizable character variation. [Boring Avatars](https://github.com/boringdesigners/boring-avatars) and [Alohe](https://github.com/alohe/avatars) informed the abstract and curated approaches. The artwork uses no third-party avatar assets.
