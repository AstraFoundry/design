import { test } from "node:test";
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
