// Sunday v2. Public IDs are also random keys. Keep these stable across translations.
export const palettes = {
  skin: {
    porcelain: "ffcfac",
    peach: "ffbc8e",
    apricot: "f5a374",
    honey: "dc8858",
    sienna: "b96b45",
    cocoa: "924b34",
    espresso: "68362a",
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
  top: {
    poppy: "ff5633",
    sun: "ffbe05",
    jade: "136964",
    sky: "428ffe",
    iris: "9983f1",
    navy: "293e66",
    cream: "fff4d6",
    pink: "f87597",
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
    "cap",
    "beanie",
    "phones",
    "base",
  ],
  outfit: ["knit", "hoodie", "crew", "polo"],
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

const weights = {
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
function separateFrame(overrides) {
  if (overrides.glasses !== "amber") return overrides;
  return { glassesColor: "amber", ...overrides, glasses: "round" };
}

export function sundayTraits(seed, overrides = {}) {
  if (typeof seed !== "string" || seed.length === 0)
    throw new TypeError("Expected a non-empty seed string");
  seed = seed.normalize("NFC");
  overrides = separateFrame(overrides);
  for (const [key, value] of Object.entries(overrides)) {
    if (!Object.hasOwn(options, key) || !options[key].includes(value))
      throw new RangeError("Unknown Sunday option: " + key + "=" + value);
  }
  const traits = {};
  for (const key of Object.keys(options)) {
    if (Object.hasOwn(overrides, key)) traits[key] = overrides[key];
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
export function sundayScene(seed, overrides = {}) {
  const t = sundayTraits(seed, overrides);
  const dark = ["sienna", "cocoa", "espresso"].includes(t.skin);
  const hair = palettes.hair[t.hair],
    top = palettes.top[t.top];
  const colors = {
    hair,
    top,
    skin: palettes.skin[t.skin],
    milk: "fff9e9",
    sun: "ffbe05",
    lip: dark ? "351a20" : "622d28",
    eye: "241a1d",
    gold: "ffc148",
    rim: palettes.glassesColor[t.glassesColor],
    highlights: palettes.highlights[t.highlights],
    rose: dark ? "ce5446" : "f78274",
    freckle: dark ? "6b3225" : "be6039",
    brow: ["silver", "wheat"].includes(t.hair) ? "805746" : hair,
    accent: t.style === "phones" && t.top === "cream" ? "ffbe05" : top,
    band: top,
  };
  const head = [
    "face",
    "base",
    t.style === "base" ? "none" : t.style,
    t.eyes,
    t.mouth,
    t.cheeks,
  ];
  if (!["bob", "curls"].includes(t.style)) head.push("brows");
  if (!hidesEars(t.style)) head.push(t.earrings);
  head.push(t.glasses);
  return {
    colors,
    showScalpHighlights: ["base", "phones", "cap", "beanie"].includes(t.style),
    rimMetal: ["gold", "silver"].includes(t.glassesColor),
    background: palettes.background[t.background],
    pose: poses[t.pose].slice(),
    head: head.filter((key) => key !== "none"),
    body: ["shoulders", t.outfit],
  };
}

// Keep the seed and explicit edits together. A raw seed remains a plain string.
export function sundayCode(seed, overrides = {}) {
  overrides = separateFrame(overrides);
  sundayTraits(seed, overrides);
  const args = new URLSearchParams({ seed });
  for (const key of Object.keys(options))
    if (Object.hasOwn(overrides, key)) args.set(key, overrides[key]);
  return "sunday:2?" + args.toString();
}

export function parseSundayCode(input) {
  if (!/^sunday:[12]\?/.test(input)) {
    sundayTraits(input);
    return { seed: input, overrides: {} };
  }
  const { seed, ...fields } = Object.fromEntries(new URLSearchParams(input.slice(9)));
  const overrides = separateFrame(fields);
  const current = sundayTraits(seed, overrides);
  if (input.startsWith("sunday:1?")) {
    // Pin only values that would change when an old recipe is replayed.
    const id = seed.normalize("NFC");
    if (!overrides.style && current.style === "bobCut")
      overrides.style = pick(
        id,
        "style",
        options.style.filter((s) => s !== "bobCut"),
      );
    const frame = fields.glasses ?? pick(id, "glasses", originalFrames);
    const color = frame === "amber" ? "amber" : "black";
    if (!overrides.glassesColor && current.glassesColor !== color)
      overrides.glassesColor = color;
    if (!overrides.highlights && current.highlights !== "none")
      overrides.highlights = "none";
  }
  return { seed, overrides };
}
