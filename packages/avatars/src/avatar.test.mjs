import { test } from "node:test";
import { faviconLink, mark } from "../../icons/skills/sunbeam-icons/scripts/brand.mjs";
import { createRenderer } from "./renderer.mjs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  avatarTraits,
  avatarScene,
  avatarCode,
  parseAvatarCode,
  options,
  randomSeed,
} from "./traits.mjs";

execFileSync(process.execPath, [join(import.meta.dirname, "../build.mjs")]);
const { avatarPixels } = await import("../dist/avatar.mjs");

test("v5 seed, Unicode normalization, and one-field edits", () => {
  const original = {
    style: "twins",
    fringe: "airy",
    dye: "streaks",
    frame: "fine",
    eyeColor: "dark",
    hat: "none",
    outfit: "hoodie",
    pose: "left",
    eyes: "open",
    mouth: "smile",
    cheeks: "none",
    glasses: "round",
    earrings: "drops",
    skin: "peach",
    hair: "chestnut",
    highlights: "none",
    glassesColor: "black",
    top: "iris",
    hatColor: "match",
    background: "lime",
  };
  assert.deepEqual(avatarTraits("初夏"), original);
  assert.deepEqual(avatarTraits("café"), avatarTraits("cafe\u0301"));
  for (const [key, choices] of Object.entries(options)) {
    for (const value of choices) {
      assert.deepEqual(avatarTraits("初夏", { [key]: value }), {
        ...original,
        [key]: value,
      });
    }
  }
  assert.deepEqual(avatarTraits("初夏"), original);
});

test("recipe round trip preserves edits, raw seeds, spaces, emoji and reserved characters", () => {
  const seed = "avatar ? + & = / 雪 ☀️";
  const overrides = { hair: "chestnut", style: "phones", mouth: "smile" };
  const code = avatarCode(seed, overrides);
  assert.deepEqual(parseAvatarCode(code), { seed, overrides });
  assert.deepEqual(parseAvatarCode(code.replace(/^avatar:/, "sunday:")), {
    seed,
    overrides,
  });
  assert.deepEqual(parseAvatarCode(seed), { seed, overrides: {} });
  assert.deepEqual(avatarTraits(randomSeed(), { style: "phones" }).style, "phones");
  assert.throws(() => avatarTraits(""), TypeError);
  assert.throws(() => parseAvatarCode("avatar:1?style=bob"), TypeError);
  assert.throws(() => parseAvatarCode("avatar:1?seed=x&hair=missing"), RangeError);
  assert.throws(() => avatarTraits("ok", { constructor: "invalid" }), RangeError);
  assert.throws(() => avatarPixels("x", { size: Infinity }), RangeError);
});

test("excluded ear accessories stay in the recipe and return with compatible hair", () => {
  for (const style of ["phones", "braids", "bob", "bobCut"]) {
    const overrides = { style, earrings: "drops" };
    assert.ok(!avatarScene("demo", overrides).head.includes("drops"));
    assert.ok(avatarScene("demo", { ...overrides, style: "bun" }).head.includes("drops"));
  }
});

test("seeded portraits are procedural, reproducible, and resize without changing the scene", () => {
  const first = avatarPixels("初夏", { size: 80 });
  assert.equal(first.length, 80 * 80 * 4);
  assert.ok(first.every((value, i) => i % 4 !== 3 || value === 255));
  assert.notDeepEqual(first, avatarPixels("初夏", { size: 80, style: "cap" }));
  assert.notDeepEqual(first, avatarPixels("日向", { size: 80 }));
  assert.deepEqual(first, avatarPixels("初夏", { size: 80 }));
  for (const [key, values] of Object.entries(options)) {
    for (const value of values) {
      const pixels = avatarPixels("demo", { [key]: value, size: 24 });
      assert.equal(pixels.length, 24 * 24 * 4);
    }
  }
  const html = readFileSync(new URL("../dist/avatar.html", import.meta.url), "utf8");
  const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
  execFileSync(process.execPath, ["--input-type=module", "--check"], { input: script });
  assert.ok(html.includes(mark));
  assert.ok(html.includes(faviconLink));
  // Only the fixed Sunbeam favicon may be embedded. Portraits must stay procedural.
  assert.doesNotMatch(html.replace(faviconLink, ""), /\.webp|data:image\/|<script[^>]+src=/);
});

test("ten thousand sequential user IDs cover all choices with few repeated combinations", () => {
  const seen = new Set();
  const values = new Set();
  for (let i = 0; i < 10000; i++) {
    const traits = avatarTraits("user-" + i);
    seen.add(JSON.stringify(traits));
    for (const [key, value] of Object.entries(traits)) values.add(key + "=" + value);
  }
  for (const [key, list] of Object.entries(options))
    for (const value of list) assert.ok(values.has(key + "=" + value));
  assert.ok(seen.size >= 9900);
  console.log(seen.size + " unique avatar trait combinations");
});

test("all four garments can be changed without recoloring the head or leaving gaps", () => {
  const size = 152;
  // The raised hood can change ambient occlusion below the eyes.
  const upper = size * 4 * (size / 2);
  const opts = { size, style: "twins", top: "jade", background: "butter" };
  for (const pose of options.pose) {
    const portraits = options.outfit.map((outfit) =>
      avatarPixels("初夏", { ...opts, pose, outfit }),
    );
    for (const [i, pixels] of portraits.entries()) {
      assert.deepEqual(pixels.subarray(0, upper), portraits[0].subarray(0, upper));
      for (let j = 0; j < i; j++) assert.notDeepEqual(pixels, portraits[j]);
      // A continuous bust should cover the central half of the bottom row.
      for (let x = size / 4; x < (3 * size) / 4; x++) {
        const k = 4 * ((size - 1) * size + x);
        assert.ok(
          pixels[k + 2] > 50 && pixels[k + 1] > pixels[k],
          "missing torso: " + options.outfit[i] + " / " + pose,
        );
      }
    }
  }
});

test("knit stitches are reproducible and more pronounced than fine jersey", () => {
  const size = 384;
  const render = (outfit) =>
    avatarPixels("初夏", { size, outfit, style: "beanie", pose: "center", top: "sky" });
  const knit = render("knit");
  const crew = render("crew");
  assert.deepEqual(render("knit"), knit);
  // Measure the yarn in the centre of the chest, away from seams and collars.
  function contrast(data) {
    let change = 0;
    for (let y = 344; y < 380; y++)
      for (let x = 161; x < 223; x++) {
        const i = (size * y + x) * 4 + 1;
        change += Math.abs(data[i] - data[i + 4]);
      }
    return change;
  }
  assert.ok(contrast(knit) > contrast(crew) * 1.25);
  const top = size * size * 2;
  assert.deepEqual(crew.subarray(0, top), knit.subarray(0, top));
});

test("strand detail follows each lock's local direction and rotates with it", () => {
  // A sphere keeps the outline and lighting fixed when the flow is rotated.
  // The largest intensity changes should run across the strands in each pose.
  const size = 320;
  function contrast(axis, turn) {
    const flow = { axis, bend: 0, twist: 0, offset: 0, count: 20 };
    const lock = ["lock", "hair", [0, 0, 0], [[1, 1, 1], flow], { turn }];
    const pixels = createRenderer({ swatch: [lock] })(
      {
        colors: { hair: "823e2c" },
        head: ["swatch"],
        body: [],
        background: "cbe892",
        pose: [0, 0],
      },
      size,
    );
    let dx = 0,
      dy = 0;
    for (let y = 120; y < 200; y++)
      for (let x = 120; x < 200; x++) {
        const k = 4 * (y * size + x);
        dx += Math.abs(pixels[k + 4] - pixels[k]);
        dy += Math.abs(pixels[k + size * 4] - pixels[k]);
      }
    return { dx, dy };
  }
  const horizontal = contrast(0, 0);
  assert.ok(horizontal.dy > horizontal.dx * 2);
  for (const vertical of [contrast(90, 0), contrast(0, -90)]) {
    assert.ok(vertical.dx > vertical.dy * 2);
  }
});

test("v1 recipes restore legacy style, dye and amber glasses when the expanded pool differs", () => {
  const old = parseAvatarCode("avatar:1?seed=user-130");
  assert.equal(avatarTraits(old.seed).style, "bobCut");
  assert.deepEqual(old.overrides, {
    style: "phones",
    eyeColor: "dark",
    highlights: "none",
    glassesColor: "black",
  });
  const { seed, overrides } = parseAvatarCode(
    "avatar:1?seed=初夏&glasses=amber&style=bob",
  );
  const scene = avatarScene(seed, overrides);
  assert.ok(scene.head.includes("bob") && scene.head.includes("round"));
  assert.equal(scene.colors.rim, "9c5125");
  assert.equal(scene.colors.highlights, null);
  assert.deepEqual(
    avatarScene(seed, { style: "bob", glasses: "amber", frame: "classic" }),
    scene,
  );
  assert.deepEqual(parseAvatarCode(avatarCode(seed, overrides)), { seed, overrides });
});

test("Bob Cut, highlights and independent metal frames survive copying and recoloring", () => {
  const blue = avatarTraits("蓝山");
  assert.equal(blue.style, "bobCut");
  assert.equal(blue.highlights, "pearl");
  assert.equal(blue.glasses, "round");
  assert.equal(blue.glassesColor, "gold");
  const seed = "青希";
  const overrides = {
    style: "bobCut",
    highlights: "lilac",
    glasses: "square",
    glassesColor: "gold",
  };
  const recipe = avatarCode(seed, overrides);
  assert.match(recipe, /^avatar:5\?/);
  assert.deepEqual(parseAvatarCode(recipe), { seed, overrides });
  const portrait = (extra) => avatarPixels(seed, { ...overrides, size: 164, ...extra });
  const first = portrait();
  for (const edit of [
    { highlights: "none" },
    { style: "bob" },
    { glassesColor: "silver" },
    { glasses: "round" },
  ])
    assert.notDeepEqual(first, portrait(edit));
  assert.deepEqual(
    portrait({ glasses: "none" }),
    portrait({ glasses: "none", glassesColor: "jade" }),
  );
  assert.deepEqual(first, portrait());
  for (const glasses of ["round", "square"]) {
    const colors = new Set();
    for (const glassesColor of options.glassesColor) {
      const scene = avatarScene(seed, { ...overrides, glasses, glassesColor });
      assert.ok(scene.head.includes(glasses));
      assert.equal(scene.rimMetal, ["gold", "silver"].includes(glassesColor));
      colors.add(scene.colors.rim);
    }
    assert.equal(colors.size, 8);
  }
});

test("highlights are visible across hairstyles without dyeing the outfit", () => {
  for (const style of options.style) {
    const render = (highlights) =>
      avatarPixels("初夏", {
        style,
        hair: "ink",
        pose: "center",
        glasses: "none",
        highlights,
        size: 144,
      });
    const plain = render("none"),
      dyed = render("rose");
    assert.notDeepEqual(dyed, plain, style);
    assert.deepEqual(dyed.slice(-144 * 4 * 14), plain.slice(-144 * 4 * 14), style);
  }
});

test("v1 and v2 recipes restore bundled hats and leave bare heads uncovered", () => {
  for (const version of [1, 2]) {
    const prefix = "avatar:" + version + "?seed=";
    for (const hat of ["cap", "beanie"]) {
      const { seed, overrides } = parseAvatarCode(
        prefix + "小雨&style=" + hat + "&top=sky",
      );
      assert.deepEqual(overrides, {
        style: "base",
        hat,
        hatColor: "match",
        top: "sky",
        dye: "streaks",
        eyeColor: "dark",
      });
      assert.deepEqual(
        avatarScene(seed, overrides),
        avatarScene(seed, { style: hat, top: "sky", eyeColor: "dark" }),
      );
      assert.deepEqual(parseAvatarCode(avatarCode(seed, overrides)), { seed, overrides });
    }
    // These old seeds chose headwear implicitly, or gained it only in v3.
    const pumpkin = parseAvatarCode(prefix + "南瓜");
    const t = avatarTraits(pumpkin.seed, pumpkin.overrides);
    assert.deepEqual([t.style, t.hat, t.hatColor], ["base", "beanie", "match"]);
    const rain = parseAvatarCode(prefix + "小雨");
    assert.equal(avatarTraits(rain.seed).hat, "beret");
    assert.equal(avatarTraits(rain.seed, rain.overrides).hat, "none");
  }
});

test("all three hats keep their dye independent from the outfit and support matching", () => {
  const seed = "知禾";
  const t = avatarTraits(seed);
  assert.deepEqual([t.style, t.hat, t.hatColor], ["bobCut", "beret", "wine"]);
  const render = (hat, hatColor, top = "cream") =>
    avatarPixels(seed, { size: 144, pose: "center", hat, hatColor, top });
  assert.deepEqual(render("none", "wine"), render("none", "sky"));
  for (const hat of ["beret", "cap", "beanie"]) {
    const colors = new Set();
    for (const hatColor of options.hatColor) {
      const edits = { hat, hatColor };
      const code = avatarCode(seed, edits);
      assert.deepEqual(parseAvatarCode(code), { seed, overrides: edits });
      const { colors: dye } = avatarScene(seed, edits);
      assert.equal(dye.hat, dye.band);
      if (hatColor !== "match") colors.add(dye.hat);
    }
    assert.equal(colors.size, 14);
    const wine = render(hat, "wine");
    const sky = render(hat, "sky");
    const half = wine.length / 2;
    assert.notDeepEqual(wine, sky);
    assert.deepEqual(wine.slice(half), sky.slice(half));
    assert.deepEqual(
      wine.subarray(0, half),
      render(hat, "wine", "jade").subarray(0, half),
    );
    assert.deepEqual(render(hat, "match", "sky"), render(hat, "sky", "sky"));
  }
});

test("every tucked hairstyle renders with each hat and retains visible highlights", () => {
  for (const style of options.style) {
    for (const hat of ["beret", "cap", "beanie"]) {
      const draw = (highlights) =>
        avatarPixels("初夏", {
          size: 96,
          antialias: false,
          pose: "center",
          style,
          hat,
          highlights,
          hair: "ink",
        });
      assert.notDeepEqual(draw("none"), draw("pearl"), style + " + " + hat);
    }
  }
});

test("stvlynn uses the shared round face, editable parts and the same recipe path as any seed", () => {
  const seed = "stvlynn";
  const t = avatarTraits(seed);
  assert.deepEqual(
    [t.style, t.hair, t.highlights, t.dye, t.hat, t.hatColor],
    ["bobCut", "frost", "sky", "both", "beret", "midnight"],
  );
  assert.deepEqual(
    [t.outfit, t.top, t.glassesColor, t.eyeColor],
    ["crew", "snow", "gold", "ocean"],
  );
  const scene = avatarScene(seed);
  assert.ok(
    scene.head.includes("face") &&
      scene.head.includes("beret") &&
      scene.head.includes("undercolor") &&
      scene.head.includes("fine-round"),
  );
  assert.deepEqual(scene.body, ["shoulders", "crew"]);
  assert.deepEqual(avatarScene("other", t), scene);
  assert.deepEqual(
    avatarPixels("other", { size: 120, ...t }),
    avatarPixels(seed, { size: 120 }),
  );
  assert.deepEqual(parseAvatarCode(avatarCode(seed)), { seed, overrides: {} });
  assert.notDeepEqual(avatarTraits("STVLYNN"), t);
  for (const key of ["dye", "fringe", "frame", "eyeColor"]) {
    const images = new Set();
    for (const value of options[key]) {
      const edits = { [key]: value };
      assert.deepEqual(avatarTraits(seed, edits), { ...t, ...edits });
      assert.deepEqual(parseAvatarCode(avatarCode(seed, edits)), {
        seed,
        overrides: edits,
      });
      images.add(
        Buffer.from(
          avatarPixels(seed, { ...edits, size: 86, antialias: false }),
        ).toString("base64"),
      );
    }
    assert.equal(images.size, options[key].length, key);
  }
});

test("stvlynn defaults to Mint and saved v4 portraits retain their edits", () => {
  const seed = "stvlynn";
  const mint = parseAvatarCode(
    "avatar:4?seed=stvlynn&outfit=crew&fringe=swept&dye=both&pose=left&eyes=wink&mouth=smile&background=mint",
  );
  assert.deepEqual(avatarTraits(seed), avatarTraits(seed, mint.overrides));
  const original = parseAvatarCode("sunday:4?seed=stvlynn");
  const t = avatarTraits(seed, original.overrides);
  assert.deepEqual(
    [t.outfit, t.fringe, t.dye, t.pose, t.eyes, t.mouth, t.background],
    ["polo", "airy", "inner", "center", "open", "quiet", "mist"],
  );
  const edited = parseAvatarCode("avatar:4?seed=stvlynn&pose=right&outfit=knit");
  assert.deepEqual(avatarTraits(seed, edited.overrides), {
    ...t,
    pose: "right",
    outfit: "knit",
  });
  assert.deepEqual(parseAvatarCode("avatar:4?seed=知禾").overrides, {});
});

test("previous versions restore the old stvlynn portrait and ignore hidden new choices", () => {
  for (const version of [1, 2, 3]) {
    const { seed, overrides } = parseAvatarCode("avatar:" + version + "?seed=stvlynn");
    const t = avatarTraits(seed, overrides);
    assert.deepEqual(
      [t.style, t.hat, t.outfit, t.glasses, t.hair],
      ["braids", "none", "polo", "none", "chestnut"],
    );
    assert.deepEqual(parseAvatarCode(avatarCode(seed, overrides)), { seed, overrides });
  }
  const settings = {
    hat: "none",
    style: "wave",
    outfit: "knit",
    glasses: "none",
    eyes: "happy",
    size: 96,
  };
  assert.deepEqual(
    avatarPixels("stvlynn", settings),
    avatarPixels("stvlynn", {
      ...settings,
      fringe: "straight",
      dye: "both",
      frame: "classic",
      eyeColor: "rose",
    }),
  );
});

test("the Bob lining follows both cheeks without cutting a notch in the jaw", () => {
  // Warm skin against cool hair and sky isolates the cheek below the frames.
  // A lock crossing back through the jaw makes this span widen again.
  const size = 512;
  const pixels = avatarPixels("stvlynn", {
    size,
    skin: "peach",
    antialias: false,
    pose: "center",
    background: "mist",
    dye: "inner",
    fringe: "airy",
    mouth: "quiet",
  });
  for (const side of [-1, 1]) {
    let previous = size;
    for (let y = 315; y < 380; y++) {
      let width = 0;
      while (width < size / 2) {
        const i = 4 * (y * size + size / 2 + side * width);
        if (pixels[i] - pixels[i + 2] < 25) break;
        width++;
      }
      assert.ok(width > 50 && width < 120);
      assert.ok(width <= previous, `cheek bulge on side ${side} at y=${y}`);
      previous = width;
    }
  }
});
