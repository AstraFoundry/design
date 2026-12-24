import { test } from "node:test";
import { createRenderer } from "./renderer.mjs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  sundayTraits,
  sundayScene,
  sundayCode,
  parseSundayCode,
  options,
  randomSeed,
} from "./traits.mjs";

execFileSync(process.execPath, [join(import.meta.dirname, "build.mjs")]);
const { sundayPixels } = await import("../dist/sunday.mjs");

test("v1 seed, Unicode normalization, and one-field edits", () => {
  const original = {
    style: "twins",
    outfit: "hoodie",
    pose: "left",
    eyes: "open",
    mouth: "smile",
    cheeks: "none",
    glasses: "round",
    earrings: "drops",
    skin: "peach",
    hair: "chestnut",
    top: "iris",
    background: "lime",
  };
  assert.deepEqual(sundayTraits("初夏"), original);
  assert.deepEqual(sundayTraits("café"), sundayTraits("cafe\u0301"));
  for (const [key, choices] of Object.entries(options)) {
    for (const value of choices) {
      assert.deepEqual(sundayTraits("初夏", { [key]: value }), {
        ...original,
        [key]: value,
      });
    }
  }
  assert.deepEqual(sundayTraits("初夏"), original);
});

test("recipe round trip preserves edits, raw seeds, spaces, emoji and reserved characters", () => {
  const seed = "Sunday ? + & = / 雪 ☀️";
  const overrides = { hair: "chestnut", style: "phones", mouth: "smile" };
  const code = sundayCode(seed, overrides);
  assert.deepEqual(parseSundayCode(code), { seed, overrides });
  assert.deepEqual(parseSundayCode(seed), { seed, overrides: {} });
  assert.deepEqual(sundayTraits(randomSeed(), { style: "phones" }).style, "phones");
  assert.throws(() => sundayTraits(""), TypeError);
  assert.throws(() => parseSundayCode("sunday:1?style=bob"), TypeError);
  assert.throws(() => parseSundayCode("sunday:1?seed=x&hair=missing"), RangeError);
  assert.throws(() => sundayTraits("ok", { constructor: "invalid" }), RangeError);
  assert.throws(() => sundayPixels("x", { size: Infinity }), RangeError);
});

test("excluded ear accessories stay in the recipe and return with compatible hair", () => {
  for (const style of ["phones", "braids", "bob"]) {
    const overrides = { style, earrings: "drops" };
    assert.ok(!sundayScene("demo", overrides).head.includes("drops"));
    assert.ok(sundayScene("demo", { ...overrides, style: "bun" }).head.includes("drops"));
  }
});

test("seeded portraits are procedural, reproducible, and resize without changing the scene", () => {
  const first = sundayPixels("初夏", { size: 80 });
  assert.equal(first.length, 80 * 80 * 4);
  assert.ok(first.every((value, i) => i % 4 !== 3 || value === 255));
  assert.notDeepEqual(first, sundayPixels("初夏", { size: 80, style: "cap" }));
  assert.notDeepEqual(first, sundayPixels("日向", { size: 80 }));
  assert.deepEqual(first, sundayPixels("初夏", { size: 80 }));
  for (const [key, values] of Object.entries(options)) {
    for (const value of values) {
      const pixels = sundayPixels("demo", { [key]: value, size: 24 });
      assert.equal(pixels.length, 24 * 24 * 4);
    }
  }
  const html = readFileSync(new URL("../dist/sunday.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /\.webp|data:image\/|<script[^>]+src=/);
});

test("ten thousand sequential user IDs cover all choices with few repeated combinations", () => {
  const seen = new Set();
  const values = new Set();
  for (let i = 0; i < 10000; i++) {
    const traits = sundayTraits("user-" + i);
    seen.add(JSON.stringify(traits));
    for (const [key, value] of Object.entries(traits)) values.add(key + "=" + value);
  }
  for (const [key, list] of Object.entries(options))
    for (const value of list) assert.ok(values.has(key + "=" + value));
  assert.ok(seen.size >= 9900);
  console.log(seen.size + " unique Sunday trait combinations");
});

test("all four garments can be changed without recoloring the head or leaving gaps", () => {
  const size = 152;
  // The raised hood can change ambient occlusion below the eyes.
  const upper = size * 4 * (size / 2);
  const opts = { size, style: "twins", top: "jade", background: "butter" };
  for (const pose of options.pose) {
    const portraits = options.outfit.map((outfit) =>
      sundayPixels("初夏", { ...opts, pose, outfit }),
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
    sundayPixels("初夏", { size, outfit, style: "beanie", pose: "center", top: "sky" });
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
