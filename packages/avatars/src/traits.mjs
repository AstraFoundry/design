// Avatars v5. Public IDs are also random keys. Keep these stable across translations.
const clothingColors = {
  poppy: "ff5633",
  sun: "ffbe05",
  jade: "136964",
  sky: "428ffe",
  iris: "9983f1",
  navy: "293e66",
  cream: "fff4d6",
  pink: "f87597",
};

export const palettes = {
  eyeColor: {
    dark: "241a1d",
    ocean: "279ce3",
    hazel: "ad6038",
    jade: "1d997b",
    honey: "df9625",
    lilac: "9664db",
    rose: "ce5778",
    slate: "6989a5",
  },
  skin: {
    porcelain: "ffcfac",
    peach: "ffbc8e",
    apricot: "f5a374",
    honey: "dc8858",
    sienna: "b96b45",
    cocoa: "924b34",
    espresso: "68362a",
    ivory: "ffe0cd",
  },
  hair: {
    ink: "252128",
    coffee: "482d29",
    chestnut: "823e2c",
    ginger: "de572b",
    wheat: "ecae54",
    silver: "dfded9",
    plum: "7a4788",
    ocean: "214864",
    frost: "f7f4ff",
    sakura: "f69fb7",
  },
  highlights: {
    none: null,
    honey: "ffc865",
    pearl: "f5efdd",
    rose: "ff91b6",
    cherry: "ed405f",
    lilac: "bc9bff",
    sky: "70c8ff",
    mint: "5de2b5",
  },
  glassesColor: {
    black: "25212a",
    amber: "9c5125",
    gold: "e9a72b",
    silver: "bec9d6",
    rose: "da7093",
    wine: "962a4b",
    jade: "117168",
    navy: "30487c",
  },
  top: { ...clothingColors, snow: "fbfaff", ink: "29273b" },
  hatColor: {
    match: null,
    ...clothingColors,
    ink: "302d36",
    midnight: "35394f",
    coral: "ff8572",
    wine: "ac2849",
    camel: "c28752",
    sage: "80b590",
  },
  background: {
    butter: "ffe187",
    peach: "ffc18d",
    rose: "ffbbc9",
    lilac: "d0c2ff",
    mist: "a8dbff",
    mint: "a5e5d6",
    lime: "cbe892",
    oat: "efdfc8",
  },
};

Object.values(palettes).forEach(Object.freeze);
Object.freeze(palettes);

const poses = {
  left: [9, -17],
  right: [-7, 19],
  center: [0, 0],
  glance: [4, 12],
  tilt: [-5, -14],
};

const choices = {
  style: [
    "bob",
    "bobCut",
    "curls",
    "bun",
    "twins",
    "parted",
    "wave",
    "braids",
    "phones",
    "base",
  ],
  hat: ["none", "beret", "cap", "beanie"],
  outfit: ["knit", "hoodie", "crew", "polo"],
  fringe: ["swept", "airy", "straight", "parted"],
  dye: ["streaks", "inner", "both"],
  frame: ["classic", "fine"],
  pose: Object.keys(poses),
  eyes: ["open", "happy", "wink"],
  mouth: ["smile", "grin", "quiet", "moustache"],
  cheeks: ["none", "freckles", "blush"],
  glasses: ["none", "round", "square"],
  earrings: ["none", "studs", "drops"],
  ...Object.fromEntries(
    Object.entries(palettes).map(([key, palette]) => [key, Object.keys(palette)]),
  ),
};
export const options = Object.freeze(
  Object.fromEntries(
    Object.entries(choices).map(([key, values]) => [key, Object.freeze(values)]),
  ),
);

// Named portraits use the same editable parts as any other seed.
const portraits = new Map([
  [
    "stvlynn",
    {
      style: "bobCut",
      fringe: "swept",
      hair: "frost",
      highlights: "sky",
      dye: "both",
      hat: "beret",
      hatColor: "midnight",
      skin: "ivory",
      eyes: "wink",
      eyeColor: "ocean",
      mouth: "smile",
      cheeks: "none",
      glasses: "round",
      frame: "fine",
      glassesColor: "gold",
      earrings: "none",
      outfit: "crew",
      top: "snow",
      pose: "left",
      background: "mint",
    },
  ],
]);

const v4Portrait = {
  fringe: "airy",
  dye: "inner",
  pose: "center",
  eyes: "open",
  mouth: "quiet",
  outfit: "polo",
  background: "mist",
};

const weights = {
  eyeColor: { dark: 20 },
  frame: { classic: 3 },
  fringe: { swept: 4 },
  dye: { streaks: 3 },
  hat: { none: 10 },
  hatColor: { match: 4 },
  eyes: { open: 7, happy: 2 },
  mouth: { smile: 10, grin: 2 },
  cheeks: { blush: 3, none: 2 },
  glasses: { none: 7, round: 2 },
  highlights: { none: 23 },
  glassesColor: { black: 8, gold: 3, silver: 2 },
  earrings: { none: 6, studs: 3 },
  hair: { ink: 4, coffee: 4, chestnut: 2, ginger: 2 },
};

// FNV-1a on UTF-16 code units followed by a 32-bit avalanche for short, related keys.
function unit(key) {
  let h = 0x811c9dc5;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (((h ^ (h >>> 16)) >>> 0) + 0.5) / 4294967296;
}

// A separate weighted race for each trait. Sorting or evaluating another trait first
// can't change the winner. Adding a choice only affects seeds that pick that choice.
function pick(seed, key, candidates = options[key]) {
  // Keep the original hash namespace so existing seeds keep their portraits.
  let winner,
    best = Infinity;
  for (const value of candidates) {
    const score =
      -Math.log(unit("sunday/v1/" + key + "/" + value + "/" + seed)) /
      (weights[key]?.[value] ?? 1);
    if (score < best || (score === best && value < winner)) {
      best = score;
      winner = value;
    }
  }
  return winner;
}

// Keep the old weighted draw for frame shapes. Amber used to be a fourth
// option that bundled round lenses and a specific colour.
const originalFrames = [...options.glasses, "amber"];
const oldStyles = [...options.style, "cap", "beanie"];
function separateAccessories(overrides) {
  // The old bundled styles put a matching hat on a short-haired head.
  if (options.hat.includes(overrides.style) && overrides.style !== "none")
    overrides = { hat: overrides.style, hatColor: "match", ...overrides, style: "base" };
  if (overrides.glasses !== "amber") return overrides;
  return { glassesColor: "amber", ...overrides, glasses: "round" };
}

// The first three versions share the old candidate sets and geometry.
const originalPools = {
  hatColor: options.hatColor.filter((k) => !["midnight", "coral"].includes(k)),
  top: Object.keys(clothingColors),
  skin: options.skin.filter((k) => k !== "ivory"),
  hair: options.hair.filter((k) => !["frost", "sakura"].includes(k)),
};
const originalLook = {
  fringe: "swept",
  dye: "streaks",
  frame: "classic",
  eyeColor: "dark",
};

export function avatarTraits(seed, overrides = {}) {
  if (typeof seed !== "string" || seed.length === 0)
    throw new TypeError("Expected a non-empty seed string");
  seed = seed.normalize("NFC");
  overrides = separateAccessories(overrides);
  for (const [key, value] of Object.entries(overrides)) {
    if (!Object.hasOwn(options, key) || !options[key].includes(value))
      throw new RangeError("Unknown avatar option: " + key + "=" + value);
  }
  const portrait = portraits.get(seed);
  const traits = {};
  for (const key of Object.keys(options)) {
    if (Object.hasOwn(overrides, key)) traits[key] = overrides[key];
    else if (portrait?.[key]) traits[key] = portrait[key];
    else if (key === "glasses") {
      const shape = pick(seed, key, originalFrames);
      traits[key] = shape === "amber" ? "round" : shape;
    } else traits[key] = pick(seed, key);
  }
  return traits;
}

export function randomSeed() {
  const words = globalThis.crypto.getRandomValues(new Uint32Array(2));
  return Array.from(words, (n) => n.toString(36).padStart(7, "0")).join("-");
}

export function hidesEars(style) {
  return ["phones", "bob", "bobCut", "braids"].includes(style);
}

// This is also the portable scene description for the original Blender studio.
export function avatarScene(seed, overrides = {}) {
  const t = avatarTraits(seed, overrides);
  const dark = ["sienna", "cocoa", "espresso"].includes(t.skin);
  const hair = palettes.hair[t.hair],
    top = palettes.top[t.top];
  const hat = palettes.hatColor[t.hatColor] ?? top;
  const lined = t.style === "bobCut" && t.highlights !== "none" && t.dye !== "streaks";
  const highlights = palettes.highlights[t.highlights];
  const colors = {
    iris: palettes.eyeColor[t.eyeColor],
    lining: lined ? highlights : hair,
    hair,
    top,
    skin: palettes.skin[t.skin],
    milk: "fff9e9",
    sun: "ffbe05",
    lip: dark ? "351a20" : "622d28",
    eye: "241a1d",
    gold: "ffc148",
    rim:
      t.frame === "fine" && t.glassesColor === "gold"
        ? "d4a066"
        : palettes.glassesColor[t.glassesColor],
    highlights: lined && t.dye === "inner" ? null : highlights,
    rose: dark ? "ce5446" : "f78274",
    freckle: dark ? "6b3225" : "be6039",
    brow:
      t.hair === "frost"
        ? "93828d"
        : ["silver", "wheat"].includes(t.hair)
          ? "805746"
          : hair,
    accent: t.style === "phones" && t.top === "cream" ? "ffbe05" : top,
    hat,
    band: hat,
  };
  const wearingHat = t.hat !== "none";
  const customFringe = t.style === "bobCut" && t.fringe !== "swept";
  const eyes = t.eyeColor !== "dark" && t.eyes !== "happy" ? "bright-" + t.eyes : t.eyes;
  const cropped = ["base", "phones"].includes(t.style);
  const wide = !cropped && ["cap", "beanie"].includes(t.hat);
  const head = ["face", "base"];
  if (customFringe) head.push("bobSides", (wearingHat ? "short-" : "long-") + t.fringe);
  else if (t.style !== "base") head.push(wearingHat ? "tucked-" + t.style : t.style);
  if (lined) head.push("undercolor");
  if (wearingHat) head.push(wide ? "wide-" + t.hat : t.hat);
  head.push(eyes, t.mouth);
  head.push(t.cheeks);
  if (!["bob", "curls"].includes(t.style) && !customFringe) head.push("brows");
  if (!hidesEars(t.style)) head.push(t.earrings);
  if (t.glasses !== "none")
    head.push(t.frame === "fine" ? "fine-" + t.glasses : t.glasses);
  return {
    colors,
    showScalpHighlights: cropped,
    rimMetal: ["gold", "silver"].includes(t.glassesColor),
    background: palettes.background[t.background],
    pose: poses[t.pose].slice(),
    head: head.filter((key) => key !== "none"),
    body: ["shoulders", t.outfit],
  };
}

// Keep the seed and explicit edits together. A raw seed remains a plain string.
export function avatarCode(seed, overrides = {}) {
  overrides = separateAccessories(overrides);
  avatarTraits(seed, overrides);
  const args = new URLSearchParams({ seed });
  for (const key of Object.keys(options))
    if (Object.hasOwn(overrides, key)) args.set(key, overrides[key]);
  return "avatar:5?" + args.toString();
}

// Read saved recipes from earlier builds. Only the current prefix is emitted.
const recipePrefix = /^(?:avatar|sunday):([1-5])\?/;
export function isAvatarCode(input) {
  return recipePrefix.test(input);
}

export function parseAvatarCode(input) {
  const prefix = recipePrefix.exec(input);
  if (!prefix) {
    avatarTraits(input);
    return { seed: input, overrides: {} };
  }
  const version = Number(prefix[1]);
  const { seed, ...fields } = Object.fromEntries(
    new URLSearchParams(input.slice(prefix[0].length)),
  );
  const overrides = separateAccessories(fields);
  const current = avatarTraits(seed, overrides);
  if (version === 5) return { seed, overrides };
  const id = seed.normalize("NFC");
  if (version === 4) {
    // Only the named portrait changed. Keep explicit edits from saved variants.
    if (id === "stvlynn") return { seed, overrides: { ...v4Portrait, ...overrides } };
    return { seed, overrides };
  }
  // For a newly named seed, recover every v3 draw, including its old frames.
  for (const key of Object.keys(options)) {
    if (Object.hasOwn(overrides, key)) continue;
    if (!portraits.has(id) && !originalPools[key] && !originalLook[key]) continue;
    const pool = key === "glasses" ? originalFrames : originalPools[key];
    const value = originalLook[key] ?? pick(id, key, pool);
    const restored = key === "glasses" && value === "amber" ? "round" : value;
    if (current[key] !== restored) overrides[key] = restored;
  }
  if (version < 3) {
    // Replay the original candidate pool before the split. Pin only the
    // choices that would change, so unrelated attributes stay unlocked.
    const v1 = version === 1;
    const styles = v1 ? oldStyles.filter((s) => s !== "bobCut") : oldStyles;
    const oldStyle = fields.style ?? pick(id, "style", styles);
    const hat = oldStyle === "cap" || oldStyle === "beanie" ? oldStyle : "none";
    const hair = hat === "none" ? oldStyle : "base";
    if ((overrides.style ?? current.style) !== hair) overrides.style = hair;
    if ((overrides.hat ?? current.hat) !== hat) overrides.hat = hat;
    if (hat !== "none" && (overrides.hatColor ?? current.hatColor) !== "match")
      overrides.hatColor = "match";
    if (v1) {
      const frame = fields.glasses ?? pick(id, "glasses", originalFrames);
      const color = frame === "amber" ? "amber" : "black";
      if (
        !fields.glassesColor &&
        (overrides.glassesColor ?? current.glassesColor) !== color
      )
        overrides.glassesColor = color;
      if (!fields.highlights && (overrides.highlights ?? current.highlights) !== "none")
        overrides.highlights = "none";
    }
  }
  return { seed, overrides };
}
