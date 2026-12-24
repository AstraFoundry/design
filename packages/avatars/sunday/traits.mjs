// Sunday v1. Public IDs are also random keys. Keep these stable across translations.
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
  glasses: ["none", "round", "square", "amber"],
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
function pick(seed, key) {
  let winner,
    best = Infinity;
  for (const value of options[key]) {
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

export function sundayTraits(seed, overrides = {}) {
  if (typeof seed !== "string" || seed.length === 0)
    throw new TypeError("Expected a non-empty seed string");
  seed = seed.normalize("NFC");
  for (const [key, value] of Object.entries(overrides)) {
    if (!Object.hasOwn(options, key) || !options[key].includes(value))
      throw new RangeError("Unknown Sunday option: " + key + "=" + value);
  }
  const traits = {};
  for (const key of Object.keys(options)) {
    traits[key] = Object.hasOwn(overrides, key) ? overrides[key] : pick(seed, key);
  }
  return traits;
}

export function randomSeed() {
  const words = globalThis.crypto.getRandomValues(new Uint32Array(2));
  return Array.from(words, (n) => n.toString(36).padStart(7, "0")).join("-");
}

export function hidesEars(style) {
  return ["phones", "bob", "braids"].includes(style);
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
    rim: t.glasses === "amber" ? "9c5125" : "25212a",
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
  head.push(t.glasses === "amber" ? "round" : t.glasses);
  return {
    colors,
    background: palettes.background[t.background],
    pose: poses[t.pose].slice(),
    head: head.filter((key) => key !== "none"),
    body: ["shoulders", t.outfit],
  };
}

// Keep the seed and explicit edits together. A raw seed remains a plain string.
export function sundayCode(seed, overrides = {}) {
  sundayTraits(seed, overrides);
  const args = new URLSearchParams({ seed });
  for (const key of Object.keys(options))
    if (Object.hasOwn(overrides, key)) args.set(key, overrides[key]);
  return "sunday:1?" + args.toString();
}

export function parseSundayCode(input) {
  if (!input.startsWith("sunday:1?")) {
    sundayTraits(input);
    return { seed: input, overrides: {} };
  }
  const { seed, ...overrides } = Object.fromEntries(new URLSearchParams(input.slice(9)));
  sundayTraits(seed, overrides);
  return { seed, overrides };
}
