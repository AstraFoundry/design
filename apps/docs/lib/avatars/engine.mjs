/* Built from PR #7 (feat/sunbeam-avatar-studies @ d588839).
 * Zero runtime dependencies; safe for static export (only avatarURL uses DOM canvas).
 * Regenerate via `node packages/avatars/build.mjs` once PR #7 lands.
 */
/*! Avatars v5 · AstraFoundry · MIT */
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

// Orthographic software rendering. Coordinates follow the modelling source:
// right, up, towards the viewer. Each primitive writes its nearest surface and
// normal. Keeping occlusion in 3D lets the same glasses work from either side.
const rad = Math.PI / 180;
function rotation({ pitch = 0, turn = 0, yaw = 0 }) {
  const a = pitch * rad,
    b = -turn * rad,
    c = yaw * rad;
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b),
    cc = Math.cos(c),
    sc = Math.sin(c);
  return ([x, y, z]) => {
    const h = y * ca - z * sa,
      d = y * sa + z * ca;
    const u = x * cb - h * sb;
    return [u * cc + d * sc, x * sb + h * cb, d * cc - u * sc];
  };
}

function smoothPath(points) {
  const path = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)],
      b = points[i],
      c = points[i + 1],
      d = points[Math.min(i + 2, points.length - 1)];
    for (let j = 0; j < 8; j++) {
      const t = j / 8;
      path.push(
        b.map(
          (v, k) =>
            v +
            0.5 *
              t *
              (c[k] -
                a[k] +
                t *
                  (2 * a[k] -
                    5 * v +
                    4 * c[k] -
                    d[k] +
                    t * (3 * (v - c[k]) + d[k] - a[k]))),
        ),
      );
    }
  }
  path.push(points.at(-1));
  return path;
}

function circle(radius, depth, transform) {
  return Array.from({ length: 65 }, (_, i) => {
    const a = (i * Math.PI) / 32;
    return transform([radius * Math.cos(a), depth, radius * Math.sin(a)]);
  });
}

// A regular Catmull-Clark grid can be refined one axis at a time. Cache only
// object-space geometry, so different poses, lights and dyes share a cage.
const garments = new WeakMap();
function garment(cage) {
  if (garments.has(cage)) return garments.get(cage);
  function refine(row, closed) {
    const result = [];
    for (let i = 0; i < row.length; i++) {
      const point = row[i],
        next = row[i + 1] ?? row[0];
      if (!closed && (i === 0 || i === row.length - 1)) result.push(point);
      else {
        const prev = row[i - 1] ?? row.at(-1);
        result.push(point.map((v, k) => (prev[k] + 6 * v + next[k]) / 8));
      }
      if (closed || i + 1 < row.length)
        result.push(point.map((v, k) => (v + next[k]) / 2));
    }
    return result;
  }
  const transpose = (rows) => rows[0].map((_, i) => rows.map((row) => row[i]));
  let grid = cage;
  for (let i = 0; i < 2; i++) {
    const columns = transpose(grid.map((row) => refine(row, true)));
    grid = transpose(columns.map((column) => refine(column, false)));
  }
  const mesh = grid.map((row, j) =>
    row.map((p, i) => {
      const left = row[i - 1] ?? row.at(-1),
        right = row[i + 1] ?? row[0];
      const down = (grid[j - 1] ?? row)[i],
        up = (grid[j + 1] ?? row)[i];
      const [a, b, c] = right.map((v, k) => v - left[k]);
      const [d, e, f] = up.map((v, k) => v - down[k]);
      const normal = [b * f - c * e, c * d - a * f, a * e - b * d];
      const length = Math.hypot(...normal) || 1;
      return [p, normal.map((v) => v / length)];
    }),
  );
  garments.set(cage, mesh);
  return mesh;
}

// Sweep the lower half of a vertical lock inwards. Share the mesh between
// the light and camera passes. The derivative of the sweep tilts the normals.
const curledLocks = new WeakMap();
function curledLock([w, h, d], flow) {
  if (curledLocks.has(flow)) return curledLocks.get(flow);
  const mesh = Array.from({ length: 25 }, (_, j) => {
    const a = Math.PI * (j / 24 - 0.5);
    const t = Math.sin(a),
      r = Math.cos(a),
      lower = Math.min(0, t);
    const x = flow.curl * lower * lower;
    const slope = (2 * flow.curl * lower) / h;
    return Array.from({ length: 32 }, (_, i) => {
      const phi = (Math.PI * i) / 16;
      const u = r * Math.sin(phi),
        v = r * Math.cos(phi);
      const normal = [u / w, t / h - (slope * u) / w, v / d];
      const length = Math.hypot(...normal);
      return [[w * u + x, h * t, d * v], normal.map((value) => value / length)];
    });
  });
  curledLocks.set(flow, mesh);
  return mesh;
}

// The key light is above and to the left. Its view supplies the shadow map.
function keyView(x, y, z) {
  const right = 0.82 * x + 0.572 * z,
    back = -0.572 * x + 0.82 * z;
  return [right, 0.795 * y - 0.607 * back, 0.607 * y + 0.795 * back];
}

function surfaces(parts, scene, n, shadow = false) {
  const depth = new Float32Array(n * n).fill(-5);
  const normals = shadow ? null : new Float32Array(n * n * 3);
  const material = shadow ? null : new Uint8Array(n * n);
  const colors = [],
    onHead = [],
    locks = [];
  const step = 4 / n,
    origin = 2 - step / 2;
  let ink;
  function put(i, z, xn, yn, zn) {
    if (z <= depth[i]) return;
    depth[i] = z;
    if (shadow) return;
    material[i] = ink;
    const inv = 1 / Math.sqrt(xn * xn + yn * yn + zn * zn);
    normals[3 * i] = xn * inv;
    normals[3 * i + 1] = yn * inv;
    normals[3 * i + 2] = zn * inv;
  }
  function scan(left, right, bottom, top, visit) {
    const x0 = Math.max(0, Math.ceil((left + origin) / step)),
      x1 = Math.min(n - 1, Math.floor((right + origin) / step));
    const y0 = Math.max(0, Math.ceil((bottom + origin) / step)),
      y1 = Math.min(n - 1, Math.floor((top + origin) / step));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        visit(y * n + x, x * step - origin, y * step - origin);
  }

  // Intersect each camera ray with a rotated ellipsoid using its quadratic form.
  function ball([cx, cy, cz], radius, rotate, cut) {
    const [w, h, d] = typeof radius === "number" ? [radius, radius, radius] : radius;
    const axes = [rotate([w, 0, 0]), rotate([0, h, 0]), rotate([0, 0, d])];
    const extent = (k) => Math.sqrt(axes.reduce((sum, v) => sum + v[k] * v[k], 0));
    const rx = extent(0),
      ry = extent(1);
    const form = (i, j) =>
      axes.reduce((sum, v, k) => sum + (v[i] * v[j]) / [w, h, d][k] ** 4, 0);
    const xx = form(0, 0),
      xy = form(0, 1),
      yy = form(1, 1),
      xz = form(0, 2),
      yz = form(1, 2),
      zz = form(2, 2);
    scan(cx - rx, cx + rx, cy - ry, cy + ry, (i, px, py) => {
      const x = px - cx,
        y = py - cy;
      const b = x * xz + y * yz,
        c = xx * x * x + 2 * xy * x * y + yy * y * y - 1;
      const disc = b * b - zz * c;
      if (disc < 0) return;
      const nz = Math.sqrt(disc),
        z = (nz - b) / zz;
      // Intersect the slanted lower plane of a blunt bob with the same ray.
      if (cut !== undefined) {
        const [ax, ay, az] = axes[1];
        const plane = cut * h * h - ax * x - ay * y;
        if (az * z < plane) {
          if (az < 0 && plane / az >= (-nz - b) / zz)
            put(i, cz + plane / az, -ax, -ay, -az);
          return;
        }
      }
      put(i, cz + z, xx * x + xy * y + xz * z, xy * x + yy * y + yz * z, nz);
    });
  }

  // The frontmost point on a swept sphere is offset from the nearest point
  // on its 2D projection when the segment slopes towards the camera.
  function stroke(path, r) {
    for (let j = 1; j < path.length; j++) {
      const [ax, ay, az] = path[j - 1],
        [bx, by, bz] = path[j];
      const vx = bx - ax,
        vy = by - ay,
        vz = bz - az;
      const l2 = vx * vx + vy * vy;
      if (l2 < 1e-12) {
        ball(az > bz ? path[j - 1] : path[j], r, (p) => p);
        continue;
      }
      const slope = vz / Math.sqrt(l2 * (l2 + vz * vz));
      scan(
        Math.min(ax, bx) - r,
        Math.max(ax, bx) + r,
        Math.min(ay, by) - r,
        Math.max(ay, by) + r,
        (i, px, py) => {
          const x = px - ax,
            y = py - ay;
          const u = (x * vx + y * vy) / l2;
          const lateral = x * vy - y * vx;
          const gap = r * r - (lateral * lateral) / l2;
          if (gap < 0) return;
          const t = Math.max(0, Math.min(1, u + slope * Math.sqrt(gap)));
          const dx = x - vx * t,
            dy = y - vy * t;
          const sq = r * r - dx * dx - dy * dy;
          if (sq < 0) return;
          const dz = Math.sqrt(sq);
          put(i, az + vz * t + dz, dx, dy, dz);
        },
      );
    }
  }

  function disk([cx, cy, cz], [r, height, edge], rotate, transform) {
    const [ax, ay, az] = rotate([0, 1, 0]);
    const half = height / 2,
      bound = r + half,
      planar = ax * ax + ay * ay;
    scan(cx - bound, cx + bound, cy - bound, cy + bound, (i, px, py) => {
      const x = px - cx,
        y = py - cy,
        along = ax * x + ay * y;
      if (Math.abs(az) > 0.00001) {
        const z = (Math.sign(az) * half - along) / az;
        if (x * x + y * y + z * z <= (r - edge) ** 2 + half * half)
          put(i, cz + z, ax * Math.sign(az), ay * Math.sign(az), Math.abs(az));
      }
      if (planar < 0.00001) return;
      const disc = planar * r * r - (x * ay - y * ax) ** 2;
      if (disc < 0) return;
      const z = (along * az + Math.sqrt(disc)) / planar;
      const t = along + az * z;
      if (Math.abs(t) <= half - edge) put(i, cz + z, x - t * ax, y - t * ay, z - t * az);
    });
    for (const sign of [-1, 1])
      stroke(circle(r - edge, sign * (half - edge), transform), edge + 0.0003);
  }

  function triangle(a, b, c) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      ex = c[0] - a[0],
      ey = c[1] - a[1];
    const det = dx * ey - ex * dy;
    if (Math.abs(det) < 1e-10) return;
    scan(
      Math.min(a[0], b[0], c[0]),
      Math.max(a[0], b[0], c[0]),
      Math.min(a[1], b[1], c[1]),
      Math.max(a[1], b[1], c[1]),
      (i, x, y) => {
        const v = ((x - a[0]) * ey - (y - a[1]) * ex) / det;
        const w = ((y - a[1]) * dx - (x - a[0]) * dy) / det;
        const u = 1 - v - w;
        if (u < -1e-7 || v < -1e-7 || w < -1e-7) return;
        const z = a[2] * u + b[2] * v + c[2] * w;
        if (shadow) {
          put(i, z);
          return;
        }
        const nz = a[5] * u + b[5] * v + c[5] * w;
        const side = nz < 0 ? -1 : 1;
        put(
          i,
          z,
          (a[3] * u + b[3] * v + c[3] * w) * side,
          (a[4] * u + b[4] * v + c[4] * w) * side,
          nz * side,
        );
      },
    );
  }

  function shell(mesh, place, rotate) {
    let prev;
    for (const row of mesh) {
      const curr = row.map(([point, normal]) =>
        shadow ? place(point) : place(point).concat(rotate(normal)),
      );
      if (prev)
        for (let i = 0; i < row.length; i++) {
          const j = (i + 1) % row.length;
          triangle(prev[i], prev[j], curr[j]);
          triangle(prev[i], curr[j], curr[i]);
        }
      prev = curr;
    }
  }

  const [turn, yaw] = scene.pose;
  for (const group of ["head", "body"]) {
    const slots = new Map();
    const orient =
      group === "head" ? rotation({ turn, yaw, pitch: 2 }) : rotation({ yaw: yaw / 2 });
    const move = shadow ? (p) => keyView(...orient(p)) : orient;
    function place(p) {
      const v = orient(p);
      if (group === "head") v[1] += 0.016;
      return shadow ? keyView(...v) : v;
    }
    for (const key of scene[group]) {
      for (const [shape, slot, pos, args, pose] of parts[key]) {
        const paint = slot === "top/body" ? "top/" + scene.body[1] : slot;
        // Each lock has its own local frame even when the dye is shared.
        const id = shape === "lock" ? args : paint;
        ink = slots.get(id);
        if (ink === undefined) {
          ink = colors.push(paint) - 1;
          slots.set(id, ink);
          onHead.push(group === "head");
        }
        if (shape === "shell") {
          shell(garment(pos), place, move);
          continue;
        }
        if (shape === "line") {
          stroke((pose.smooth ? smoothPath(pos) : pos).map(place), args[0]);
          continue;
        }
        const local = rotation(shape === "ring" ? { pitch: 90, ...pose } : pose);
        const rotate = (p) => move(local(p));
        const center = place(pos);
        const transform = (p) => rotate(p).map((v, i) => v + center[i]);
        if (shape === "lock" && !shadow)
          locks[ink] = comb(
            center,
            rotate,
            args[0],
            args[1],
            n,
            scene.colors.highlights && (!args[1].scalp || scene.showScalpHighlights),
          );
        if (shape === "lock" && args[1].curl)
          shell(curledLock(args[0], args[1]), transform, rotate);
        else if (shape === "ball" || shape === "lock")
          ball(center, args[0], rotate, args[1]?.cut);
        if (shape === "ring") stroke(circle(args[0], 0, transform), args[1]);
        if (shape === "disk") disk(center, args, rotate, transform);
      }
    }
  }
  return { depth, normals, material, colors, onHead, locks };
}

function rgb(hex) {
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// Use garment-local coordinates. The yarn follows the head or shoulders when
// a pose changes, and does not jump when the export resolution changes.
function fibre(x, y) {
  let h = Math.imul(Math.floor(x), 0x1f1f1f1f) ^ Math.imul(Math.floor(y), 0x6b43a9b5);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296 - 0.5;
}

function textile(slot, [turn, yaw], hat, n) {
  const kind = slot.split("/")[1];
  if (!kind) return null;
  const a = (hat ? yaw : yaw / 2) * rad,
    b = (hat ? turn : 0) * rad;
  const sa = Math.sin(a),
    ca = Math.cos(a),
    sb = Math.sin(b),
    cb = Math.cos(b);
  const twopi = Math.PI * 2;
  // Filter each scale separately. Fine yarn would alias in a 32px avatar.
  const fine = Math.max(0, Math.min(1, (n - 160) / 420));
  const medium = Math.max(0, Math.min(1, (n - 104) / 240));
  const coarse = Math.max(0, Math.min(1, (n - 60) / 144));
  return (px, py, z, nz) => {
    const x = (4 * (px + 0.5)) / n - 2,
      y = (4 * (py + 0.5)) / n - 2 - (hat ? 0.016 : 0);
    const right = x * ca - z * sa,
      forward = z * ca + x * sa;
    const h = right * cb - y * sb;
    const up = right * sb + y * cb;
    const v = hat ? up * Math.cos(2 * rad) + forward * Math.sin(2 * rad) : up;
    const depth = hat ? forward * Math.cos(2 * rad) - up * Math.sin(2 * rad) : forward;
    const u = h * (1 + 0.135 * h * h) - 0.055 * h * depth;
    const row = v - depth * 0.3 + 0.054 * h * h;
    const lint = fibre(u * 148, row * 186);
    const nep = fibre(u * 47 + row * 5, row * 110);
    const nap = fibre(u * 23, row * 51);
    let light = (0.178 * lint + 0.119 * nep) * fine + 0.079 * nap * medium;
    if (kind === "knit" || kind === "wool" || kind === "rib") {
      const rib = kind === "rib";
      const around = Math.atan2(h, depth + (hat ? 0.04 : 0));
      const s = rib ? (around * (hat ? 68 : 44)) / twopi : u * 11.7;
      const t = (rib ? v - depth * 0.085 : row) * (rib ? 25 : 16.8);
      const col = s - Math.floor(s) - 0.5;
      // Two spun legs meeting in a V, shaded on opposite sides.
      const loop = twopi * (t - 1.18 * Math.abs(col));
      const ridge = twopi * (s + 0.043 * Math.sin(loop));
      const groove = Math.cos(ridge);
      light +=
        coarse *
        (-(rib ? 0.121 : 0.061) * groove - (rib ? 0.091 : 0.03) * Math.sin(ridge));
      light +=
        medium *
        (0.092 * Math.cos(loop) -
          0.066 * Math.cos(2 * ridge) +
          0.054 * Math.sin(loop + ridge));
      light += fine * (0.044 * Math.sin(loop * 2 + ridge));
    } else if (kind === "felt") {
      // Short fibres scattered over a softer, matted underlayer.
      light += medium * (0.091 * fibre(31 * u, 33 * row) + 0.102 * nep);
      light += fine * 0.083 * fibre(113 * (u - row), 90 * (u + row));
    } else if (kind === "cord") {
      light +=
        medium *
        (0.102 * Math.cos(twopi * (v * 46 - 15 * Math.abs(h))) +
          0.05 * Math.sin(twopi * (v * 52 + 12 * Math.abs(h))));
    } else if (kind === "polo" || kind === "drill") {
      light +=
        fine *
        0.106 *
        Math.sin(twopi * 27 * (u + row)) *
        Math.cos(twopi * 27 * (row - u));
    } else {
      light += fine * 0.063 * Math.sin(twopi * (u * 57 + row * 9));
      if (kind === "fleece" || kind === "hoodie")
        light += medium * (0.078 * fibre(15 * u, 36 * row) + 0.075 * nep);
    }
    return 1 + light * (0.5 + 0.5 * nz);
  };
}

function halfLight(x, y, z) {
  return -0.268 * x + 0.36 * y + 0.894 * z;
}

// Parameterise a lock on the unit sphere before it is stretched and posed.
// t measures length. Points on one strand have the same longitude after
// removing the twist and the bow of the lock. All frequencies wrap at 2π.
function comb(center, rotate, radius, flow, n, highlights) {
  const { axis, bend, twist, offset, count, curl = 0 } = flow;
  const ca = Math.cos(axis * rad),
    sa = Math.sin(axis * rad);
  const along = rotate([ca / radius[0], sa / radius[1], 0]);
  const across = rotate([-sa / radius[0], ca / radius[1], 0]);
  const front = rotate([0, 0, 1 / radius[2]]);
  const light = [
    halfLight(...rotate([radius[0], 0, 0])),
    halfLight(...rotate([0, radius[1], 0])),
    halfLight(...rotate([0, 0, radius[2]])),
  ];
  const scale = (Math.min(...radius) * n) / 4;
  const [cx, cy, cz] = center;
  return (x, y, z, nz, highlight, edge) => {
    const px = ((x + 0.5) * 4) / n - 2 - cx,
      py = ((y + 0.5) * 4) / n - 2 - cy,
      pz = z - cz;
    const t = px * along[0] + py * along[1] + pz * along[2];
    // Invert the sweep before looking up strand longitude, then bend
    // the tangent used by the specular band along the same curve.
    const lower = curl ? Math.min(t, 0) : 0;
    const s =
      px * across[0] +
      py * across[1] +
      pz * across[2] +
      (curl * lower * lower) / radius[0];
    const d = px * front[0] + py * front[1] + pz * front[2];
    const r2 = s * s + d * d,
      r = Math.sqrt(r2);
    const angle = Math.atan2(s, d) - twist * t - bend * r2 + offset;
    const turn = twist - 2 * bend * t;
    // The tangent to a swept strand determines the direction of its glint.
    const ds = -s * t + d * r2 * turn,
      dd = -d * t - s * r2 * turn;
    const tx = ca * r2 - sa * ds + (2 * curl * lower * r2) / radius[0],
      ty = sa * r2 + ca * ds;
    const dot =
      (tx * light[0] + ty * light[1] + dd * light[2]) /
      Math.sqrt(
        (tx * radius[0]) ** 2 + (ty * radius[1]) ** 2 + (dd * radius[2]) ** 2 + 1e-6,
      );
    const band = Math.exp(-13 * (dot + 0.09) ** 2);
    // Fade fine strands as their spacing approaches the pixel size.
    const footprint = (scale * r * (0.33 + 0.67 * nz)) / Math.sqrt(1 + turn * turn * r2);
    const fade = Math.min(1, r * 1.65);
    const coarse = fade * Math.min(1, (footprint * 1.45) / count);
    const fine = fade * Math.min(1, Math.max(0, (footprint / count - 0.8) / 3.4));
    const wave =
      count * angle +
      0.82 * Math.sin(3 * angle + 1.5 * t) +
      0.39 * Math.sin(5 * angle - 2 * t);
    const hollow = (0.5 + 0.5 * Math.cos(wave)) ** 5;
    const depth =
      0.62 + 0.27 * Math.sin(5 * angle + 3 * t) + 0.11 * Math.sin(11 * angle - 3 * t);
    const sweep = depth * (0.046 * Math.sin(wave) + 0.032 - 0.205 * hollow);
    const split = wave * 3 + 0.84 * Math.sin(5 * angle + 4 * t) + 2.8 * t;
    const wisps = 0.037 * Math.cos(split) + 0.023 * Math.sin(2 * split + 1.6 * t);
    let texture = coarse * (sweep + 0.65 * wisps),
      streaks = 0;
    if (fine > 0) {
      const thread =
        split * 3 + 2.32 * Math.sin(wave + 2.9 * t) + 0.4 * Math.cos(8 * t + 3 * angle);
      const grain =
        0.035 * Math.cos(thread) +
        0.033 * Math.cos(2 * thread + 3 * Math.sin(wave - 2 * t));
      texture += fine * (grain + 0.35 * wisps);
      streaks =
        fine *
        (0.5 + 0.5 * Math.cos(split + 0.65 * Math.sin(wave))) ** 9 *
        (0.5 + 0.5 * Math.sin(7 * t + wave)) ** 5;
    }
    // A broad ribbon and a fine companion follow the combed longitude.
    // Both soften at the edges and pick up the underlying strands.
    let dye = 0;
    if (highlights && flow.streaks) {
      const longitude = angle - offset;
      for (const [centre, width] of flow.streaks) {
        const delta = longitude - centre;
        const q = (delta - 2 * Math.PI * Math.round(delta / (2 * Math.PI))) / width;
        const ribbon = Math.max(0, Math.min(1, (1.14 - Math.abs(q)) * 2.35));
        const accent = Math.max(0, 1 - Math.abs(q - 1.64) * 2.9);
        dye = Math.max(dye, ribbon, 0.78 * accent);
      }
      dye *= fade * (0.803 + 0.158 * coarse * Math.cos(split));
    }
    const glint = (8 + 39 * band) * highlight ** 3 + 65 * edge ** 8 + 10 * (1 - nz) ** 2;
    return [
      1 + texture,
      glint * (1 + 2.4 * texture) + 42 * streaks * (0.3 + 0.7 * highlight),
      dye,
    ];
  };
}

function light(buffers, scene, n, shadow, m) {
  const { depth, normals, material, colors } = buffers;
  const palette = colors.map((key) => rgb(scene.colors[key.split("/")[0]]));
  const fabrics = colors.map((key, i) => textile(key, scene.pose, buffers.onHead[i], n));
  const highlights = scene.colors.highlights && rgb(scene.colors.highlights);
  const bg = rgb(scene.background);
  const out = new Uint8ClampedArray(n * n * 4);
  const patterns = [];
  for (let variant = 0; variant < 32; variant++) {
    const taps = [];
    // A small spiral of depth samples estimates contact shadows under the hair,
    // on the collar and beside the glasses. Distances scale with the subject.
    for (let j = 0; j < 24; j++) {
      const r = 0.018 + 0.37 * ((j + 0.5) / 24) ** 1.6;
      const a = 2.399963 * j + (variant * Math.PI) / 16;
      const dx = Math.round((n * r * Math.cos(a)) / 4),
        dy = Math.round((n * r * Math.sin(a)) / 4);
      taps.push([dx, dy, (dx * 4) / n, (dy * 4) / n]);
    }
    patterns.push(taps);
  }
  for (let i = 0; i < depth.length; i++) {
    const x = i % n,
      y = Math.floor(i / n),
      p = 4 * ((n - y - 1) * n + x);
    const z = depth[i];
    out[p + 3] = 255;
    if (z === -5) {
      const v = 1 + 0.054 * (y / n - 0.5) - 0.036 * (x / n - 0.5);
      for (let c = 0; c < 3; c++) out[p + c] = bg[c] * v;
      continue;
    }
    const nx = normals[i * 3],
      ny = normals[i * 3 + 1],
      nz = normals[i * 3 + 2];
    // Rotate the sampling pattern between pixels to avoid visible arcs.
    const taps = patterns[Math.imul(i ^ (i >>> 11), 0x9e3779b1) >>> 27];
    let occlusion = 0;
    for (let j = 0; j < taps.length; j++) {
      const tap = taps[j];
      const sx = x + tap[0],
        sy = y + tap[1];
      if (sy < 0 || sy >= n || sx < 0 || sx >= n) continue;
      const dz = depth[sy * n + sx] - z;
      if (dz < -0.32 || dz > 1.38) continue;
      const dx = tap[2],
        dy = tap[3];
      const dot = dx * nx + dy * ny + dz * nz;
      if (dot > 0)
        occlusion +=
          (dot / (Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.002)) *
          (1 - Math.abs(dz) * 0.72) *
          (dy > dx ? 1.36 : 0.64);
    }
    const [u, v, w] = keyView((4 * (x + 0.5)) / n - 2, (4 * (y + 0.5)) / n - 2, z);
    const [a, b, c] = keyView(nx, ny, nz);
    let blocked = 0;
    if (c > 0) {
      // Test the receiving tangent plane instead of a constant depth. This
      // keeps a rounded surface from casting a dark fringe on itself.
      for (let j = 0; j < 16; j++) {
        const tap = taps[j];
        const sx = Math.floor(((u + tap[2] * 0.73 + 2) * m) / 4),
          sy = Math.floor(((v + tap[3] * 0.73 + 2) * m) / 4);
        if (sx < 0 || sx >= m || sy < 0 || sy >= m) continue;
        const delta =
          (shadow[sy * m + sx] - w) * c +
          a * (((sx + 0.5) * 4) / m - 2 - u) +
          b * (((sy + 0.5) * 4) / m - 2 - v);
        blocked += Math.min(1, Math.max(0, (delta - 0.012) * 10));
      }
    }
    const shade =
      (1 - Math.min(0.49, occlusion * 0.029)) *
      (1 - blocked * 0.012 * Math.max(0, Math.min(1, c * 3)));
    const key = -0.455 * nx + 0.607 * ny + 0.651 * nz;
    const fill = 0.71 * nx + 0.19 * ny + 0.66 * nz;
    const rim = 0.456 * nx + 0.7 * ny - 0.548 * nz;
    const diffuse = 0.788 + 0.238 * key + 0.095 * fill + 0.38 * Math.max(0, rim);
    const slot = colors[material[i]],
      base = palette[material[i]];
    const glossy = slot === "eye" || slot === "rim" || slot === "gold";
    const highlight = Math.max(0, halfLight(nx, ny, nz));
    const edge = Math.max(0, 0.493 * nx + 0.746 * ny + 0.448 * nz);
    const textileSample = fabrics[material[i]];
    const thread = textileSample ? textileSample(x, y, z, nz) : 1;
    const hair = buffers.locks[material[i]];
    let tint = 1,
      dye = 0,
      shine;
    if (hair) [tint, shine, dye] = hair(x, y, z, nz, highlight, edge);
    else if (slot === "iris") {
      tint = 0.54 - 0.38 * ny;
      shine = 50 * highlight ** 32 + 25 * edge ** 8;
    } else if (slot === "rim" && scene.rimMetal) {
      // Narrow reflections from the two softboxes, with a darker underside.
      tint = 0.59 + 0.42 * nz + 0.27 * ny;
      shine =
        230 * highlight ** 54 +
        135 * edge ** 7 +
        83 * Math.max(0, 0.52 * nx - 0.27 * ny + 0.81 * nz) ** 38;
    } else if (textileSample)
      shine = 9 * highlight ** 5 + 19 * edge ** 5 + 31 * (1 - nz) ** 3;
    else if (slot === "hair")
      shine = 32 * highlight ** 15 + 76 * edge ** 8 + 13 * (1 - nz) ** 2;
    else if (slot === "skin")
      shine = 10 * highlight ** 9 + 58 * edge ** 7 + 6 * (1 - nz) ** 2;
    else
      shine =
        (glossy ? 215 : 41) * highlight ** (glossy ? 92 : 26) +
        112 * edge ** 10 +
        14 * Math.max(0, 0.425 * nx + 0.129 * ny + 0.896 * nz) ** 19 +
        13 * (1 - nz) ** 3;
    for (let c = 0; c < 3; c++) {
      const pigment = dye ? base[c] + dye * (highlights[c] - base[c]) : base[c];
      let value =
        (pigment * diffuse * tint + shine * (1 - (hair ? 0.125 : 0.045) * c)) * shade;
      if (hair && value > 193) value = 193 + 62 * (1 - Math.exp((193 - value) / 62));
      if (textileSample) {
        value = (value * 0.96 + 2) * thread;
        if (value > 204) value = 204 + 51 * (1 - Math.exp((204 - value) / 51));
      }
      if (value > 242) value = 242 + 13 * (1 - Math.exp((242 - value) / 13));
      out[p + c] = value;
    }
  }
  return out;
}

export function createRenderer(parts) {
  // Pixel output has no DOM dependency. The optional 2x pass smooths small UI sizes.
  return function pixels(scene, size = 384, antialias = size <= 128) {
    if (!Number.isInteger(size) || size < 16 || size > 1024)
      throw new RangeError("Expected an integer size from 16 to 1024");
    const n = antialias ? size * 2 : size;
    const m = Math.min(256, n);
    const shadow = surfaces(parts, scene, m, true).depth;
    const pixels = light(surfaces(parts, scene, n), scene, n, shadow, m);
    if (n === size) return pixels;
    const out = new Uint8ClampedArray(size * size * 4);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const i = (y * 2 * n + x * 2) * 4;
        for (let c = 0; c < 4; c++)
          out[(y * size + x) * 4 + c] =
            (pixels[i + c] +
              pixels[i + c + 4] +
              pixels[i + c + 4 * n] +
              pixels[i + c + 4 * n + 4]) /
            4;
      }
    return out;
  };
}

const renderPortrait=createRenderer({"shoulders":[["disk","skin",[0,-1,0],[0.396,0.84,0.118],{"pitch":0}],["shell","top/body",[[[0.0,-2.51,0.8263],[0.244,-2.51,0.863],[0.4821,-2.51,0.7788],[0.7082,-2.51,0.7527],[0.9169,-2.51,0.6815],[1.1031,-2.51,0.5361],[1.2621,-2.51,0.4962],[1.39,-2.51,0.3044],[1.4836,-2.51,0.1989],[1.5408,-2.51,0.0535],[1.56,-2.51,-0.1],[1.5408,-2.51,-0.2618],[1.4836,-2.51,-0.3736],[1.39,-2.51,-0.5384],[1.2621,-2.51,-0.6721],[1.1031,-2.51,-0.7361],[0.9169,-2.51,-0.905],[0.7082,-2.51,-0.9186],[0.4821,-2.51,-1.0086],[0.244,-2.51,-1.0465],[0.0,-2.51,-1.0263],[-0.244,-2.51,-1.0465],[-0.4821,-2.51,-1.0086],[-0.7082,-2.51,-0.9186],[-0.9169,-2.51,-0.905],[-1.1031,-2.51,-0.7361],[-1.2621,-2.51,-0.6721],[-1.39,-2.51,-0.5384],[-1.4836,-2.51,-0.3736],[-1.5408,-2.51,-0.2618],[-1.56,-2.51,-0.1],[-1.5408,-2.51,0.0535],[-1.4836,-2.51,0.1989],[-1.39,-2.51,0.3044],[-1.2621,-2.51,0.4962],[-1.1031,-2.51,0.5361],[-0.9169,-2.51,0.6815],[-0.7082,-2.51,0.7527],[-0.4821,-2.51,0.7788],[-0.244,-2.51,0.863]],[[0.0,-2.08,0.8224],[0.2393,-2.08,0.8255],[0.4728,-2.08,0.7611],[0.6946,-2.08,0.7434],[0.8993,-2.08,0.6375],[1.0819,-2.08,0.55],[1.2378,-2.08,0.4612],[1.3632,-2.08,0.2987],[1.4551,-2.08,0.2001],[1.5112,-2.08,0.0409],[1.53,-2.08,-0.1],[1.5112,-2.08,-0.2507],[1.4551,-2.08,-0.37],[1.3632,-2.08,-0.5391],[1.2378,-2.08,-0.6326],[1.0819,-2.08,-0.75],[0.8993,-2.08,-0.8654],[0.6946,-2.08,-0.9029],[0.4728,-2.08,-0.9965],[0.2393,-2.08,-1.006],[0.0,-2.08,-1.0224],[-0.2393,-2.08,-1.006],[-0.4728,-2.08,-0.9965],[-0.6946,-2.08,-0.9029],[-0.8993,-2.08,-0.8654],[-1.0819,-2.08,-0.75],[-1.2378,-2.08,-0.6326],[-1.3632,-2.08,-0.5391],[-1.4551,-2.08,-0.37],[-1.5112,-2.08,-0.2507],[-1.53,-2.08,-0.1],[-1.5112,-2.08,0.0409],[-1.4551,-2.08,0.2001],[-1.3632,-2.08,0.2987],[-1.2378,-2.08,0.4612],[-1.0819,-2.08,0.55],[-0.8993,-2.08,0.6375],[-0.6946,-2.08,0.7434],[-0.4728,-2.08,0.7611],[-0.2393,-2.08,0.8255]],[[0.0,-1.726,0.7883],[0.2253,-1.725,0.7738],[0.445,-1.7221,0.7345],[0.6537,-1.7175,0.6982],[0.8464,-1.7118,0.6041],[1.0182,-1.7055,0.5319],[1.165,-1.6992,0.4199],[1.283,-1.6935,0.2953],[1.3695,-1.6889,0.1802],[1.4223,-1.686,0.0346],[1.44,-1.685,-0.1],[1.4223,-1.685,-0.2383],[1.3695,-1.685,-0.3689],[1.283,-1.685,-0.5107],[1.165,-1.685,-0.6089],[1.0182,-1.685,-0.7319],[0.8464,-1.685,-0.8152],[0.6537,-1.685,-0.8819],[0.445,-1.685,-0.949],[0.2253,-1.685,-0.9658],[0.0,-1.685,-0.9883],[-0.2253,-1.685,-0.9658],[-0.445,-1.685,-0.949],[-0.6537,-1.685,-0.8819],[-0.8464,-1.685,-0.8152],[-1.0182,-1.685,-0.7319],[-1.165,-1.685,-0.6089],[-1.283,-1.685,-0.5107],[-1.3695,-1.685,-0.3689],[-1.4223,-1.685,-0.2383],[-1.44,-1.685,-0.1],[-1.4223,-1.686,0.0346],[-1.3695,-1.6889,0.1802],[-1.283,-1.6935,0.2953],[-1.165,-1.6992,0.4199],[-1.0182,-1.7055,0.5319],[-0.8464,-1.7118,0.6041],[-0.6537,-1.7175,0.6982],[-0.445,-1.7221,0.7345],[-0.2253,-1.725,0.7738]],[[0.0,-1.448,0.7069],[0.1979,-1.4456,0.6941],[0.3909,-1.4387,0.6653],[0.5743,-1.428,0.6188],[0.7435,-1.4145,0.5492],[0.8945,-1.3995,0.4708],[1.0234,-1.3845,0.3725],[1.1271,-1.371,0.2655],[1.2031,-1.3603,0.1489],[1.2494,-1.3534,0.0259],[1.265,-1.351,-0.1],[1.2494,-1.351,-0.2259],[1.2031,-1.351,-0.3488],[1.1271,-1.351,-0.4655],[1.0234,-1.351,-0.5731],[0.8945,-1.351,-0.6693],[0.7435,-1.351,-0.7512],[0.5743,-1.351,-0.8173],[0.3909,-1.351,-0.8656],[0.1979,-1.351,-0.8951],[0.0,-1.351,-0.905],[-0.1979,-1.351,-0.8951],[-0.3909,-1.351,-0.8656],[-0.5743,-1.351,-0.8173],[-0.7435,-1.351,-0.7512],[-0.8945,-1.351,-0.6693],[-1.0234,-1.351,-0.5731],[-1.1271,-1.351,-0.4655],[-1.2031,-1.351,-0.3488],[-1.2494,-1.351,-0.2259],[-1.265,-1.351,-0.1],[-1.2494,-1.3534,0.0259],[-1.2031,-1.3603,0.1489],[-1.1271,-1.371,0.2655],[-1.0234,-1.3845,0.3725],[-0.8945,-1.3995,0.4708],[-0.7435,-1.4145,0.5492],[-0.5743,-1.428,0.6188],[-0.3909,-1.4387,0.6653],[-0.1979,-1.4456,0.6941]],[[0.0,-1.307,0.585],[0.1424,-1.3035,0.5766],[0.2812,-1.2935,0.5515],[0.4131,-1.2779,0.5103],[0.5349,-1.2583,0.4542],[0.6435,-1.2365,0.3844],[0.7362,-1.2147,0.3026],[0.8108,-1.1951,0.211],[0.8655,-1.1795,0.1117],[0.8988,-1.1695,0.0072],[0.91,-1.166,-0.1],[0.8988,-1.166,-0.2072],[0.8655,-1.166,-0.3117],[0.8108,-1.166,-0.411],[0.7362,-1.166,-0.5026],[0.6435,-1.166,-0.5844],[0.5349,-1.166,-0.6542],[0.4131,-1.166,-0.7103],[0.2812,-1.166,-0.7515],[0.1424,-1.166,-0.7766],[0.0,-1.166,-0.785],[-0.1424,-1.166,-0.7766],[-0.2812,-1.166,-0.7515],[-0.4131,-1.166,-0.7103],[-0.5349,-1.166,-0.6542],[-0.6435,-1.166,-0.5844],[-0.7362,-1.166,-0.5026],[-0.8108,-1.166,-0.411],[-0.8655,-1.166,-0.3117],[-0.8988,-1.166,-0.2072],[-0.91,-1.166,-0.1],[-0.8988,-1.1695,0.0072],[-0.8655,-1.1795,0.1117],[-0.8108,-1.1951,0.211],[-0.7362,-1.2147,0.3026],[-0.6435,-1.2365,0.3844],[-0.5349,-1.2583,0.4542],[-0.4131,-1.2779,0.5103],[-0.2812,-1.2935,0.5515],[-0.1424,-1.3035,0.5766]],[[0.0,-1.189,0.392],[0.0813,-1.1848,0.3859],[0.1607,-1.1728,0.3679],[0.2361,-1.154,0.3384],[0.3056,-1.1303,0.298],[0.3677,-1.104,0.2479],[0.4207,-1.0777,0.1892],[0.4633,-1.054,0.1234],[0.4945,-1.0352,0.052],[0.5136,-1.0232,-0.023],[0.52,-1.019,-0.1],[0.5136,-1.019,-0.177],[0.4945,-1.019,-0.252],[0.4633,-1.019,-0.3234],[0.4207,-1.019,-0.3892],[0.3677,-1.019,-0.4479],[0.3056,-1.019,-0.498],[0.2361,-1.019,-0.5384],[0.1607,-1.019,-0.5679],[0.0813,-1.019,-0.5859],[0.0,-1.019,-0.592],[-0.0813,-1.019,-0.5859],[-0.1607,-1.019,-0.5679],[-0.2361,-1.019,-0.5384],[-0.3056,-1.019,-0.498],[-0.3677,-1.019,-0.4479],[-0.4207,-1.019,-0.3892],[-0.4633,-1.019,-0.3234],[-0.4945,-1.019,-0.252],[-0.5136,-1.019,-0.177],[-0.52,-1.019,-0.1],[-0.5136,-1.0232,-0.023],[-0.4945,-1.0352,0.052],[-0.4633,-1.054,0.1234],[-0.4207,-1.0777,0.1892],[-0.3677,-1.104,0.2479],[-0.3056,-1.1303,0.298],[-0.2361,-1.154,0.3384],[-0.1607,-1.1728,0.3679],[-0.0813,-1.1848,0.3859]],[[0.0,-1.162,0.268],[0.0562,-1.1582,0.2635],[0.1109,-1.1473,0.25],[0.163,-1.1303,0.2279],[0.211,-1.1088,0.1977],[0.2539,-1.085,0.1602],[0.2904,-1.0612,0.1163],[0.3199,-1.0397,0.0671],[0.3414,-1.0227,0.0137],[0.3546,-1.0118,-0.0424],[0.359,-1.008,-0.1],[0.3546,-1.008,-0.1576],[0.3414,-1.008,-0.2137],[0.3199,-1.008,-0.2671],[0.2904,-1.008,-0.3163],[0.2539,-1.008,-0.3602],[0.211,-1.008,-0.3977],[0.163,-1.008,-0.4279],[0.1109,-1.008,-0.45],[0.0562,-1.008,-0.4635],[0.0,-1.008,-0.468],[-0.0562,-1.008,-0.4635],[-0.1109,-1.008,-0.45],[-0.163,-1.008,-0.4279],[-0.211,-1.008,-0.3977],[-0.2539,-1.008,-0.3602],[-0.2904,-1.008,-0.3163],[-0.3199,-1.008,-0.2671],[-0.3414,-1.008,-0.2137],[-0.3546,-1.008,-0.1576],[-0.359,-1.008,-0.1],[-0.3546,-1.0118,-0.0424],[-0.3414,-1.0227,0.0137],[-0.3199,-1.0397,0.0671],[-0.2904,-1.0612,0.1163],[-0.2539,-1.085,0.1602],[-0.211,-1.1088,0.1977],[-0.163,-1.1303,0.2279],[-0.1109,-1.1473,0.25],[-0.0562,-1.1582,0.2635]],[[0.0,-1.34,0.176],[0.0485,-1.3376,0.1726],[0.0958,-1.3305,0.1625],[0.1407,-1.3194,0.1459],[0.1822,-1.3055,0.1233],[0.2192,-1.29,0.0952],[0.2508,-1.2745,0.0622],[0.2762,-1.2606,0.0253],[0.2948,-1.2495,-0.0147],[0.3062,-1.2424,-0.0568],[0.31,-1.24,-0.1],[0.3062,-1.24,-0.1432],[0.2948,-1.24,-0.1853],[0.2762,-1.24,-0.2253],[0.2508,-1.24,-0.2622],[0.2192,-1.24,-0.2952],[0.1822,-1.24,-0.3233],[0.1407,-1.24,-0.3459],[0.0958,-1.24,-0.3625],[0.0485,-1.24,-0.3726],[0.0,-1.24,-0.376],[-0.0485,-1.24,-0.3726],[-0.0958,-1.24,-0.3625],[-0.1407,-1.24,-0.3459],[-0.1822,-1.24,-0.3233],[-0.2192,-1.24,-0.2952],[-0.2508,-1.24,-0.2622],[-0.2762,-1.24,-0.2253],[-0.2948,-1.24,-0.1853],[-0.3062,-1.24,-0.1432],[-0.31,-1.24,-0.1],[-0.3062,-1.2424,-0.0568],[-0.2948,-1.2495,-0.0147],[-0.2762,-1.2606,0.0253],[-0.2508,-1.2745,0.0622],[-0.2192,-1.29,0.0952],[-0.1822,-1.3055,0.1233],[-0.1407,-1.3194,0.1459],[-0.0958,-1.3305,0.1625],[-0.0485,-1.3376,0.1726]]],[],{}],["line","top/welt",[[-0.481,-1.155,0.235],[-0.719,-1.252,0.385],[-0.934,-1.517,0.51],[-1.036,-1.828,0.531],[-1.04,-2.11,0.578]],[0.019],{"smooth":true}],["line","top/welt",[[0.481,-1.155,0.235],[0.719,-1.252,0.385],[0.934,-1.517,0.51],[1.036,-1.828,0.531],[1.04,-2.11,0.578]],[0.019],{"smooth":true}]],"knit":[["shell","top/rib",[[[0.0,-1.42,0.46],[0.1216,-1.4187,0.4443],[0.235,-1.415,0.3984],[0.3323,-1.41,0.3253],[0.407,-1.405,0.23],[0.454,-1.4013,0.1191],[0.47,-1.4,0.0],[0.454,-1.4,-0.1191],[0.407,-1.4,-0.23],[0.3323,-1.4,-0.3253],[0.235,-1.4,-0.3984],[0.1216,-1.4,-0.4443],[0.0,-1.4,-0.46],[-0.1216,-1.4,-0.4443],[-0.235,-1.4,-0.3984],[-0.3323,-1.4,-0.3253],[-0.407,-1.4,-0.23],[-0.454,-1.4,-0.1191],[-0.47,-1.4,-0.0],[-0.454,-1.4013,0.1191],[-0.407,-1.405,0.23],[-0.3323,-1.41,0.3253],[-0.235,-1.415,0.3984],[-0.1216,-1.4187,0.4443]],[[0.0,-1.42,0.57],[0.1579,-1.4133,0.5506],[0.305,-1.395,0.4936],[0.4313,-1.37,0.4031],[0.5283,-1.345,0.285],[0.5892,-1.3267,0.1475],[0.61,-1.32,0.0],[0.5892,-1.32,-0.1475],[0.5283,-1.32,-0.285],[0.4313,-1.32,-0.4031],[0.305,-1.32,-0.4936],[0.1579,-1.32,-0.5506],[0.0,-1.32,-0.57],[-0.1579,-1.32,-0.5506],[-0.305,-1.32,-0.4936],[-0.4313,-1.32,-0.4031],[-0.5283,-1.32,-0.285],[-0.5892,-1.32,-0.1475],[-0.61,-1.32,-0.0],[-0.5892,-1.3267,0.1475],[-0.5283,-1.345,0.285],[-0.4313,-1.37,0.4031],[-0.305,-1.395,0.4936],[-0.1579,-1.4133,0.5506]],[[0.0,-1.32,0.62],[0.1708,-1.3126,0.5989],[0.33,-1.2925,0.5369],[0.4667,-1.265,0.4384],[0.5716,-1.2375,0.31],[0.6375,-1.2174,0.1605],[0.66,-1.21,0.0],[0.6375,-1.21,-0.1605],[0.5716,-1.21,-0.31],[0.4667,-1.21,-0.4384],[0.33,-1.21,-0.5369],[0.1708,-1.21,-0.5989],[0.0,-1.21,-0.62],[-0.1708,-1.21,-0.5989],[-0.33,-1.21,-0.5369],[-0.4667,-1.21,-0.4384],[-0.5716,-1.21,-0.31],[-0.6375,-1.21,-0.1605],[-0.66,-1.21,-0.0],[-0.6375,-1.2174,0.1605],[-0.5716,-1.2375,0.31],[-0.4667,-1.265,0.4384],[-0.33,-1.2925,0.5369],[-0.1708,-1.3126,0.5989]],[[0.0,-1.19,0.59],[0.1579,-1.1833,0.5699],[0.305,-1.165,0.511],[0.4313,-1.14,0.4172],[0.5283,-1.115,0.295],[0.5892,-1.0967,0.1527],[0.61,-1.09,0.0],[0.5892,-1.09,-0.1527],[0.5283,-1.09,-0.295],[0.4313,-1.09,-0.4172],[0.305,-1.09,-0.511],[0.1579,-1.09,-0.5699],[0.0,-1.09,-0.59],[-0.1579,-1.09,-0.5699],[-0.305,-1.09,-0.511],[-0.4313,-1.09,-0.4172],[-0.5283,-1.09,-0.295],[-0.5892,-1.09,-0.1527],[-0.61,-1.09,-0.0],[-0.5892,-1.0967,0.1527],[-0.5283,-1.115,0.295],[-0.4313,-1.14,0.4172],[-0.305,-1.165,0.511],[-0.1579,-1.1833,0.5699]],[[0.0,-1.0,0.56],[0.1579,-0.994,0.5409],[0.305,-0.9775,0.485],[0.4313,-0.955,0.396],[0.5283,-0.9325,0.28],[0.5892,-0.916,0.1449],[0.61,-0.91,0.0],[0.5892,-0.91,-0.1449],[0.5283,-0.91,-0.28],[0.4313,-0.91,-0.396],[0.305,-0.91,-0.485],[0.1579,-0.91,-0.5409],[0.0,-0.91,-0.56],[-0.1579,-0.91,-0.5409],[-0.305,-0.91,-0.485],[-0.4313,-0.91,-0.396],[-0.5283,-0.91,-0.28],[-0.5892,-0.91,-0.1449],[-0.61,-0.91,-0.0],[-0.5892,-0.916,0.1449],[-0.5283,-0.9325,0.28],[-0.4313,-0.955,0.396],[-0.305,-0.9775,0.485],[-0.1579,-0.994,0.5409]],[[0.0,-0.94,0.45],[0.1398,-0.9346,0.4347],[0.27,-0.92,0.3897],[0.3818,-0.9,0.3182],[0.4677,-0.88,0.225],[0.5216,-0.8654,0.1165],[0.54,-0.86,0.0],[0.5216,-0.86,-0.1165],[0.4677,-0.86,-0.225],[0.3818,-0.86,-0.3182],[0.27,-0.86,-0.3897],[0.1398,-0.86,-0.4347],[0.0,-0.86,-0.45],[-0.1398,-0.86,-0.4347],[-0.27,-0.86,-0.3897],[-0.3818,-0.86,-0.3182],[-0.4677,-0.86,-0.225],[-0.5216,-0.86,-0.1165],[-0.54,-0.86,-0.0],[-0.5216,-0.8654,0.1165],[-0.4677,-0.88,0.225],[-0.3818,-0.9,0.3182],[-0.27,-0.92,0.3897],[-0.1398,-0.9346,0.4347]],[[0.0,-1.02,0.32],[0.0932,-1.014,0.3091],[0.18,-0.9975,0.2771],[0.2546,-0.975,0.2263],[0.3118,-0.9525,0.16],[0.3477,-0.936,0.0828],[0.36,-0.93,0.0],[0.3477,-0.93,-0.0828],[0.3118,-0.93,-0.16],[0.2546,-0.93,-0.2263],[0.18,-0.93,-0.2771],[0.0932,-0.93,-0.3091],[0.0,-0.93,-0.32],[-0.0932,-0.93,-0.3091],[-0.18,-0.93,-0.2771],[-0.2546,-0.93,-0.2263],[-0.3118,-0.93,-0.16],[-0.3477,-0.93,-0.0828],[-0.36,-0.93,-0.0],[-0.3477,-0.936,0.0828],[-0.3118,-0.9525,0.16],[-0.2546,-0.975,0.2263],[-0.18,-0.9975,0.2771],[-0.0932,-1.014,0.3091]],[[0.0,-1.26,0.33],[0.0932,-1.2546,0.3188],[0.18,-1.24,0.2858],[0.2546,-1.22,0.2333],[0.3118,-1.2,0.165],[0.3477,-1.1854,0.0854],[0.36,-1.18,0.0],[0.3477,-1.18,-0.0854],[0.3118,-1.18,-0.165],[0.2546,-1.18,-0.2333],[0.18,-1.18,-0.2858],[0.0932,-1.18,-0.3188],[0.0,-1.18,-0.33],[-0.0932,-1.18,-0.3188],[-0.18,-1.18,-0.2858],[-0.2546,-1.18,-0.2333],[-0.3118,-1.18,-0.165],[-0.3477,-1.18,-0.0854],[-0.36,-1.18,-0.0],[-0.3477,-1.1854,0.0854],[-0.3118,-1.2,0.165],[-0.2546,-1.22,0.2333],[-0.18,-1.24,0.2858],[-0.0932,-1.2546,0.3188]]],[],{}]],"crew":[["shell","milk/rib",[[[0.0,-1.5,0.42],[0.1346,-1.4799,0.4057],[0.26,-1.425,0.3637],[0.3677,-1.35,0.297],[0.4503,-1.275,0.21],[0.5023,-1.2201,0.1087],[0.52,-1.2,0.0],[0.5023,-1.2,-0.1087],[0.4503,-1.2,-0.21],[0.3677,-1.2,-0.297],[0.26,-1.2,-0.3637],[0.1346,-1.2,-0.4057],[0.0,-1.2,-0.42],[-0.1346,-1.2,-0.4057],[-0.26,-1.2,-0.3637],[-0.3677,-1.2,-0.297],[-0.4503,-1.2,-0.21],[-0.5023,-1.2,-0.1087],[-0.52,-1.2,-0.0],[-0.5023,-1.2201,0.1087],[-0.4503,-1.275,0.21],[-0.3677,-1.35,0.297],[-0.26,-1.425,0.3637],[-0.1346,-1.4799,0.4057]],[[0.0,-1.494,0.615],[0.1902,-1.4703,0.594],[0.3675,-1.4055,0.5326],[0.5197,-1.317,0.4349],[0.6365,-1.2285,0.3075],[0.71,-1.1637,0.1592],[0.735,-1.14,0.0],[0.71,-1.14,-0.1592],[0.6365,-1.14,-0.3075],[0.5197,-1.14,-0.4349],[0.3675,-1.14,-0.5326],[0.1902,-1.14,-0.594],[0.0,-1.14,-0.615],[-0.1902,-1.14,-0.594],[-0.3675,-1.14,-0.5326],[-0.5197,-1.14,-0.4349],[-0.6365,-1.14,-0.3075],[-0.71,-1.14,-0.1592],[-0.735,-1.14,-0.0],[-0.71,-1.1637,0.1592],[-0.6365,-1.2285,0.3075],[-0.5197,-1.317,0.4349],[-0.3675,-1.4055,0.5326],[-0.1902,-1.4703,0.594]],[[0.0,-1.373,0.659],[0.1931,-1.35,0.6365],[0.373,-1.2873,0.5707],[0.5275,-1.2015,0.466],[0.6461,-1.1158,0.3295],[0.7206,-1.053,0.1706],[0.746,-1.03,0.0],[0.7206,-1.03,-0.1706],[0.6461,-1.03,-0.3295],[0.5275,-1.03,-0.466],[0.373,-1.03,-0.5707],[0.1931,-1.03,-0.6365],[0.0,-1.03,-0.659],[-0.1931,-1.03,-0.6365],[-0.373,-1.03,-0.5707],[-0.5275,-1.03,-0.466],[-0.6461,-1.03,-0.3295],[-0.7206,-1.03,-0.1706],[-0.746,-1.03,-0.0],[-0.7206,-1.053,0.1706],[-0.6461,-1.1158,0.3295],[-0.5275,-1.2015,0.466],[-0.373,-1.2872,0.5707],[-0.1931,-1.35,0.6365]],[[0.0,-1.249,0.58],[0.1468,-1.2316,0.5602],[0.2835,-1.184,0.5023],[0.4009,-1.119,0.4101],[0.491,-1.054,0.29],[0.5477,-1.0064,0.1501],[0.567,-0.989,0.0],[0.5477,-0.989,-0.1501],[0.491,-0.989,-0.29],[0.4009,-0.989,-0.4101],[0.2835,-0.989,-0.5023],[0.1468,-0.989,-0.5602],[0.0,-0.989,-0.58],[-0.1468,-0.989,-0.5602],[-0.2835,-0.989,-0.5023],[-0.4009,-0.989,-0.4101],[-0.491,-0.989,-0.29],[-0.5477,-0.989,-0.1501],[-0.567,-0.989,-0.0],[-0.5477,-1.0064,0.1501],[-0.491,-1.054,0.29],[-0.4009,-1.119,0.4101],[-0.2835,-1.184,0.5023],[-0.1468,-1.2316,0.5602]],[[0.0,-1.2,0.45],[0.1072,-1.1854,0.4347],[0.207,-1.1455,0.3897],[0.2927,-1.091,0.3182],[0.3585,-1.0365,0.225],[0.3999,-0.9966,0.1165],[0.414,-0.982,0.0],[0.3999,-0.982,-0.1165],[0.3585,-0.982,-0.225],[0.2927,-0.982,-0.3182],[0.207,-0.982,-0.3897],[0.1072,-0.982,-0.4347],[0.0,-0.982,-0.45],[-0.1072,-0.982,-0.4347],[-0.207,-0.982,-0.3897],[-0.2927,-0.982,-0.3182],[-0.3585,-0.982,-0.225],[-0.3999,-0.982,-0.1165],[-0.414,-0.982,-0.0],[-0.3999,-0.9966,0.1165],[-0.3585,-1.0365,0.225],[-0.2927,-1.091,0.3182],[-0.207,-1.1455,0.3897],[-0.1072,-1.1854,0.4347]],[[0.0,-1.169,0.367],[0.094,-1.1594,0.3545],[0.1815,-1.133,0.3178],[0.2567,-1.097,0.2595],[0.3144,-1.061,0.1835],[0.3506,-1.0346,0.095],[0.363,-1.025,0.0],[0.3506,-1.025,-0.095],[0.3144,-1.025,-0.1835],[0.2567,-1.025,-0.2595],[0.1815,-1.025,-0.3178],[0.094,-1.025,-0.3545],[0.0,-1.025,-0.367],[-0.094,-1.025,-0.3545],[-0.1815,-1.025,-0.3178],[-0.2567,-1.025,-0.2595],[-0.3144,-1.025,-0.1835],[-0.3506,-1.025,-0.095],[-0.363,-1.025,-0.0],[-0.3506,-1.0346,0.095],[-0.3144,-1.061,0.1835],[-0.2567,-1.097,0.2595],[-0.1815,-1.133,0.3178],[-0.094,-1.1594,0.3545]],[[0.0,-1.34,0.32],[0.0802,-1.3279,0.3091],[0.155,-1.295,0.2771],[0.2192,-1.25,0.2263],[0.2685,-1.205,0.16],[0.2994,-1.1721,0.0828],[0.31,-1.16,0.0],[0.2994,-1.16,-0.0828],[0.2685,-1.16,-0.16],[0.2192,-1.16,-0.2263],[0.155,-1.16,-0.2771],[0.0802,-1.16,-0.3091],[0.0,-1.16,-0.32],[-0.0802,-1.16,-0.3091],[-0.155,-1.16,-0.2771],[-0.2192,-1.16,-0.2263],[-0.2685,-1.16,-0.16],[-0.2994,-1.16,-0.0828],[-0.31,-1.16,-0.0],[-0.2994,-1.1721,0.0828],[-0.2685,-1.205,0.16],[-0.2192,-1.25,0.2263],[-0.155,-1.295,0.2771],[-0.0802,-1.3279,0.3091]]],[],{}]],"hoodie":[["shell","top/fleece",[[[0.0,-1.58,0.49],[0.1268,-1.5037,0.4781],[0.2487,-1.4375,0.4428],[0.3611,-1.3965,0.3855],[0.4596,-1.3863,0.3084],[0.5405,-1.4021,0.2145],[0.6005,-1.4309,0.1073],[0.6375,-1.4568,-0.009],[0.65,-1.467,-0.13],[0.6375,-1.4641,-0.251],[0.6005,-1.4565,-0.3673],[0.5405,-1.4467,-0.4745],[0.4596,-1.438,-0.5684],[0.3611,-1.4333,-0.6455],[0.2487,-1.4343,-0.7028],[0.1268,-1.4406,-0.7381],[0.0,-1.45,-0.75],[-0.1268,-1.4594,-0.7381],[-0.2487,-1.4657,-0.7028],[-0.3611,-1.4667,-0.6455],[-0.4596,-1.462,-0.5684],[-0.5405,-1.4533,-0.4745],[-0.6005,-1.4435,-0.3673],[-0.6375,-1.4359,-0.251],[-0.65,-1.433,-0.13],[-0.6375,-1.4285,-0.009],[-0.6005,-1.4179,0.1073],[-0.5405,-1.4088,0.2145],[-0.4596,-1.4103,0.3084],[-0.3611,-1.4298,0.3855],[-0.2487,-1.4689,0.4428],[-0.1268,-1.5226,0.4781]],[[0.0,-1.66,0.7],[0.2224,-1.5803,0.6841],[0.4363,-1.5043,0.6368],[0.6334,-1.4487,0.5601],[0.8061,-1.4213,0.4569],[0.9479,-1.4199,0.3311],[1.0532,-1.4341,0.1876],[1.1181,-1.4502,0.0319],[1.14,-1.457,-0.13],[1.1181,-1.4541,-0.2919],[1.0532,-1.4465,-0.4476],[0.9479,-1.4367,-0.5911],[0.8061,-1.428,-0.7169],[0.6334,-1.4233,-0.8201],[0.4363,-1.4243,-0.8968],[0.2224,-1.4306,-0.9441],[0.0,-1.44,-0.96],[-0.2224,-1.4494,-0.9441],[-0.4363,-1.4557,-0.8968],[-0.6334,-1.4567,-0.8201],[-0.8061,-1.452,-0.7169],[-0.9479,-1.4433,-0.5911],[-1.0532,-1.4335,-0.4476],[-1.1181,-1.4259,-0.2919],[-1.14,-1.423,-0.13],[-1.1181,-1.4219,0.0319],[-1.0532,-1.4211,0.1876],[-0.9479,-1.4265,0.3311],[-0.8061,-1.4453,0.4569],[-0.6334,-1.482,0.5601],[-0.4363,-1.5357,0.6368],[-0.2224,-1.5991,0.6841]],[[0.0,-1.68,0.75],[0.2526,-1.5921,0.7331],[0.4956,-1.4928,0.683],[0.7195,-1.4023,0.6017],[0.9157,-1.3338,0.4923],[1.0768,-1.2913,0.3589],[1.1964,-1.2706,0.2068],[1.2701,-1.2634,0.0417],[1.295,-1.262,-0.13],[1.2701,-1.2591,-0.3017],[1.1964,-1.2515,-0.4668],[1.0768,-1.2417,-0.6189],[0.9157,-1.233,-0.7523],[0.7195,-1.2283,-0.8617],[0.4956,-1.2293,-0.943],[0.2526,-1.2356,-0.9931],[0.0,-1.245,-1.01],[-0.2526,-1.2544,-0.9931],[-0.4956,-1.2607,-0.943],[-0.7195,-1.2617,-0.8617],[-0.9157,-1.257,-0.7523],[-1.0768,-1.2483,-0.6189],[-1.1964,-1.2385,-0.4668],[-1.2701,-1.2309,-0.3017],[-1.295,-1.228,-0.13],[-1.2701,-1.2351,0.0417],[-1.1964,-1.2575,0.2068],[-1.0768,-1.2979,0.3589],[-0.9157,-1.3578,0.4923],[-0.7195,-1.4357,0.6017],[-0.4956,-1.5242,0.683],[-0.2526,-1.611,0.7331]],[[0.0,-1.59,0.72],[0.2468,-1.4977,0.7037],[0.4841,-1.386,0.6553],[0.7028,-1.2768,0.5767],[0.8945,-1.1863,0.471],[1.0518,-1.1218,0.3422],[1.1687,-1.0824,0.1953],[1.2407,-1.0627,0.0358],[1.265,-1.057,-0.13],[1.2407,-1.0541,-0.2958],[1.1687,-1.0465,-0.4553],[1.0518,-1.0367,-0.6022],[0.8945,-1.028,-0.731],[0.7028,-1.0233,-0.8367],[0.4841,-1.0243,-0.9153],[0.2468,-1.0306,-0.9637],[0.0,-1.04,-0.98],[-0.2468,-1.0494,-0.9637],[-0.4841,-1.0557,-0.9153],[-0.7028,-1.0567,-0.8367],[-0.8945,-1.052,-0.731],[-1.0518,-1.0433,-0.6022],[-1.1687,-1.0335,-0.4553],[-1.2407,-1.0259,-0.2958],[-1.265,-1.023,-0.13],[-1.2407,-1.0345,0.0358],[-1.1687,-1.0694,0.1953],[-1.0518,-1.1284,0.3422],[-0.8945,-1.2103,0.471],[-0.7028,-1.3102,0.5767],[-0.4841,-1.4174,0.6553],[-0.2468,-1.5166,0.7037]],[[0.0,-1.58,0.67],[0.2224,-1.4869,0.6546],[0.4363,-1.373,0.6091],[0.6334,-1.2606,0.5352],[0.8061,-1.1663,0.4357],[0.9479,-1.0979,0.3145],[1.0532,-1.0553,0.1761],[1.1181,-1.0335,0.0261],[1.14,-1.027,-0.13],[1.1181,-1.0241,-0.2861],[1.0532,-1.0165,-0.4361],[0.9479,-1.0067,-0.5745],[0.8061,-0.998,-0.6957],[0.6334,-0.9933,-0.7952],[0.4363,-0.9943,-0.8691],[0.2224,-1.0006,-0.9146],[0.0,-1.01,-0.93],[-0.2224,-1.0194,-0.9146],[-0.4363,-1.0257,-0.8691],[-0.6334,-1.0267,-0.7952],[-0.8061,-1.022,-0.6957],[-0.9479,-1.0133,-0.5745],[-1.0532,-1.0035,-0.4361],[-1.1181,-0.9959,-0.2861],[-1.14,-0.993,-0.13],[-1.1181,-1.0052,0.0261],[-1.0532,-1.0423,0.1761],[-0.9479,-1.1046,0.3145],[-0.8061,-1.1903,0.4357],[-0.6334,-1.294,0.5352],[-0.4363,-1.4044,0.6091],[-0.2224,-1.5058,0.6546]],[[0.0,-1.57,0.64],[0.2107,-1.4785,0.6252],[0.4133,-1.3689,0.5814],[0.6,-1.263,0.5102],[0.7637,-1.1763,0.4145],[0.898,-1.1156,0.2978],[0.9978,-1.0795,0.1647],[1.0592,-1.062,0.0202],[1.08,-1.057,-0.13],[1.0592,-1.0541,-0.2802],[0.9978,-1.0465,-0.4247],[0.898,-1.0367,-0.5578],[0.7637,-1.028,-0.6745],[0.6,-1.0233,-0.7702],[0.4133,-1.0243,-0.8414],[0.2107,-1.0306,-0.8852],[0.0,-1.04,-0.9],[-0.2107,-1.0494,-0.8852],[-0.4133,-1.0557,-0.8414],[-0.6,-1.0567,-0.7702],[-0.7637,-1.052,-0.6745],[-0.898,-1.0433,-0.5578],[-0.9978,-1.0335,-0.4247],[-1.0592,-1.0259,-0.2802],[-1.08,-1.023,-0.13],[-1.0592,-1.0337,0.0202],[-0.9978,-1.0665,0.1647],[-0.898,-1.1222,0.2978],[-0.7637,-1.2003,0.4145],[-0.6,-1.2963,0.5102],[-0.4133,-1.4003,0.5814],[-0.2107,-1.4973,0.6252]],[[0.0,-1.53,0.7],[0.2126,-1.4366,0.6841],[0.4171,-1.3216,0.6368],[0.6056,-1.2076,0.5601],[0.7707,-1.1113,0.4569],[0.9063,-1.041,0.3311],[1.007,-0.9968,0.1876],[1.0691,-0.9739,0.0319],[1.09,-0.967,-0.13],[1.0691,-0.9641,-0.2919],[1.007,-0.9565,-0.4476],[0.9063,-0.9467,-0.5911],[0.7707,-0.938,-0.7169],[0.6056,-0.9333,-0.8201],[0.4171,-0.9343,-0.8968],[0.2126,-0.9406,-0.9441],[0.0,-0.95,-0.96],[-0.2126,-0.9594,-0.9441],[-0.4171,-0.9657,-0.8968],[-0.6056,-0.9667,-0.8201],[-0.7707,-0.962,-0.7169],[-0.9063,-0.9533,-0.5911],[-1.007,-0.9435,-0.4476],[-1.0691,-0.9359,-0.2919],[-1.09,-0.933,-0.13],[-1.0691,-0.9456,0.0319],[-1.007,-0.9838,0.1876],[-0.9063,-1.0476,0.3311],[-0.7707,-1.1353,0.4569],[-0.6056,-1.2409,0.5601],[-0.4171,-1.353,0.6368],[-0.2126,-1.4554,0.6841]],[[0.0,-1.43,0.68],[0.2351,-1.3352,0.6644],[0.4611,-1.2163,0.6183],[0.6695,-1.0964,0.5435],[0.8521,-0.9933,0.4428],[1.0019,-0.9161,0.32],[1.1133,-0.8661,0.18],[1.1818,-0.8393,0.028],[1.205,-0.831,-0.13],[1.1818,-0.8281,-0.288],[1.1133,-0.8205,-0.44],[1.0019,-0.8107,-0.58],[0.8521,-0.802,-0.7028],[0.6695,-0.7973,-0.8035],[0.4611,-0.7983,-0.8783],[0.2351,-0.8046,-0.9244],[0.0,-0.814,-0.94],[-0.2351,-0.8234,-0.9244],[-0.4611,-0.8297,-0.8783],[-0.6695,-0.8307,-0.8035],[-0.8521,-0.826,-0.7028],[-1.0019,-0.8173,-0.58],[-1.1133,-0.8075,-0.44],[-1.1818,-0.7999,-0.288],[-1.205,-0.797,-0.13],[-1.1818,-0.811,0.028],[-1.1133,-0.8531,0.18],[-1.0019,-0.9228,0.32],[-0.8521,-1.0173,0.4428],[-0.6695,-1.1298,0.5435],[-0.4611,-1.2477,0.6183],[-0.2351,-1.3541,0.6644]],[[0.0,-1.3,0.615],[0.2234,-1.2037,0.6007],[0.4382,-1.0806,0.5583],[0.6361,-0.9544,0.4894],[0.8096,-0.8438,0.3968],[0.952,-0.7592,0.2839],[1.0578,-0.7028,0.1551],[1.123,-0.6717,0.0153],[1.145,-0.662,-0.13],[1.123,-0.6591,-0.2753],[1.0578,-0.6515,-0.4151],[0.952,-0.6417,-0.5439],[0.8096,-0.633,-0.6568],[0.6361,-0.6283,-0.7494],[0.4382,-0.6293,-0.8183],[0.2234,-0.6356,-0.8607],[0.0,-0.645,-0.875],[-0.2234,-0.6544,-0.8607],[-0.4382,-0.6607,-0.8183],[-0.6361,-0.6617,-0.7494],[-0.8096,-0.657,-0.6568],[-0.952,-0.6483,-0.5439],[-1.0578,-0.6385,-0.4151],[-1.123,-0.6309,-0.2753],[-1.145,-0.628,-0.13],[-1.123,-0.6435,0.0153],[-1.0578,-0.6898,0.1551],[-0.952,-0.7658,0.2839],[-0.8096,-0.8678,0.3968],[-0.6361,-0.9878,0.4894],[-0.4382,-1.112,0.5583],[-0.2234,-1.2226,0.6007]],[[0.0,-1.315,0.52],[0.1781,-1.217,0.5075],[0.3494,-1.089,0.4705],[0.5072,-0.9555,0.4105],[0.6456,-0.8363,0.3296],[0.7591,-0.7431,0.2311],[0.8435,-0.6794,0.1187],[0.8955,-0.6435,-0.0032],[0.913,-0.632,-0.13],[0.8955,-0.6291,-0.2568],[0.8435,-0.6215,-0.3787],[0.7591,-0.6117,-0.4911],[0.6456,-0.603,-0.5896],[0.5072,-0.5983,-0.6705],[0.3494,-0.5993,-0.7305],[0.1781,-0.6056,-0.7675],[0.0,-0.615,-0.78],[-0.1781,-0.6244,-0.7675],[-0.3494,-0.6307,-0.7305],[-0.5072,-0.6317,-0.6705],[-0.6456,-0.627,-0.5896],[-0.7591,-0.6183,-0.4911],[-0.8435,-0.6085,-0.3787],[-0.8955,-0.6009,-0.2568],[-0.913,-0.598,-0.13],[-0.8955,-0.6152,-0.0032],[-0.8435,-0.6664,0.1187],[-0.7591,-0.7497,0.2311],[-0.6456,-0.8603,0.3296],[-0.5072,-0.9889,0.4105],[-0.3494,-1.1204,0.4705],[-0.1781,-1.2359,0.5075]],[[0.0,-1.34,0.43],[0.1627,-1.2496,0.4192],[0.3192,-1.1433,0.3874],[0.4633,-1.0422,0.3356],[0.5897,-0.9613,0.266],[0.6934,-0.9063,0.1811],[0.7705,-0.8751,0.0843],[0.818,-0.8608,-0.0207],[0.834,-0.857,-0.13],[0.818,-0.8541,-0.2393],[0.7705,-0.8465,-0.3443],[0.6934,-0.8367,-0.4411],[0.5897,-0.828,-0.526],[0.4633,-0.8233,-0.5956],[0.3192,-0.8243,-0.6474],[0.1627,-0.8306,-0.6792],[0.0,-0.84,-0.69],[-0.1627,-0.8494,-0.6792],[-0.3192,-0.8557,-0.6474],[-0.4633,-0.8567,-0.5956],[-0.5897,-0.852,-0.526],[-0.6934,-0.8433,-0.4411],[-0.7705,-0.8335,-0.3443],[-0.818,-0.8259,-0.2393],[-0.834,-0.823,-0.13],[-0.818,-0.8326,-0.0207],[-0.7705,-0.8621,0.0843],[-0.6934,-0.913,0.1811],[-0.5897,-0.9853,0.266],[-0.4633,-1.0756,0.3356],[-0.3192,-1.1747,0.3874],[-0.1627,-1.2685,0.4192]],[[0.0,-1.39,0.29],[0.1112,-1.3129,0.2819],[0.2181,-1.2445,0.258],[0.3167,-1.2003,0.2192],[0.4031,-1.1863,0.167],[0.4739,-1.1983,0.1033],[0.5266,-1.2238,0.0307],[0.559,-1.2475,-0.0481],[0.57,-1.257,-0.13],[0.559,-1.2541,-0.2119],[0.5266,-1.2465,-0.2907],[0.4739,-1.2367,-0.3633],[0.4031,-1.228,-0.427],[0.3167,-1.2233,-0.4792],[0.2181,-1.2243,-0.518],[0.1112,-1.2306,-0.5419],[0.0,-1.24,-0.55],[-0.1112,-1.2494,-0.5419],[-0.2181,-1.2557,-0.518],[-0.3167,-1.2567,-0.4792],[-0.4031,-1.252,-0.427],[-0.4739,-1.2433,-0.3633],[-0.5266,-1.2335,-0.2907],[-0.559,-1.2259,-0.2119],[-0.57,-1.223,-0.13],[-0.559,-1.2193,-0.0481],[-0.5266,-1.2108,0.0307],[-0.4739,-1.2049,0.1033],[-0.4031,-1.2103,0.167],[-0.3167,-1.2336,0.2192],[-0.2181,-1.2759,0.258],[-0.1112,-1.3318,0.2819]],[[0.0,-1.43,0.23],[0.0566,-1.3548,0.2231],[0.111,-1.2919,0.2026],[0.1611,-1.2557,0.1693],[0.2051,-1.2513,0.1246],[0.2411,-1.2729,0.07],[0.2679,-1.3065,0.0078],[0.2844,-1.3356,-0.0598],[0.29,-1.347,-0.13],[0.2844,-1.3441,-0.2002],[0.2679,-1.3365,-0.2678],[0.2411,-1.3267,-0.33],[0.2051,-1.318,-0.3846],[0.1611,-1.3133,-0.4293],[0.111,-1.3143,-0.4626],[0.0566,-1.3206,-0.4831],[0.0,-1.33,-0.49],[-0.0566,-1.3394,-0.4831],[-0.111,-1.3457,-0.4626],[-0.1611,-1.3467,-0.4293],[-0.2051,-1.342,-0.3846],[-0.2411,-1.3333,-0.33],[-0.2679,-1.3235,-0.2678],[-0.2844,-1.3159,-0.2002],[-0.29,-1.313,-0.13],[-0.2844,-1.3074,-0.0598],[-0.2679,-1.2935,0.0078],[-0.2411,-1.2795,0.07],[-0.2051,-1.2753,0.1246],[-0.1611,-1.2891,0.1693],[-0.111,-1.3233,0.2026],[-0.0566,-1.3737,0.2231]]],[],{}],["line","top/welt",[[0,-1.5,0.69],[-0.28,-1.384,0.669],[-0.57,-1.194,0.583],[-0.87,-0.989,0.409],[-1.074,-0.867,0.133],[-1.11,-0.814,-0.18]],[0.018],{"smooth":true}],["ring","gold",[-0.352,-1.331,0.655],[0.065,0.016],{"pitch":86,"yaw":-11}],["line","milk/cord",[[-0.352,-1.33,0.632],[-0.352,-1.35,0.729],[-0.338,-1.477,0.791],[-0.36,-1.68,0.815],[-0.371,-1.867,0.841]],[0.041],{"smooth":true}],["disk","gold",[-0.372,-1.904,0.844],[0.045,0.092,0.016],{"pitch":-4,"turn":4}],["line","top/welt",[[0,-1.5,0.69],[0.28,-1.384,0.669],[0.57,-1.194,0.583],[0.87,-0.989,0.409],[1.074,-0.867,0.133],[1.11,-0.814,-0.18]],[0.018],{"smooth":true}],["ring","gold",[0.352,-1.331,0.655],[0.065,0.016],{"pitch":86,"yaw":11}],["line","milk/cord",[[0.352,-1.33,0.632],[0.352,-1.35,0.729],[0.338,-1.477,0.791],[0.36,-1.68,0.815],[0.371,-1.791,0.841]],[0.041],{"smooth":true}],["disk","gold",[0.372,-1.8279999999999998,0.844],[0.045,0.092,0.016],{"pitch":-4,"turn":-4}]],"polo":[["shell","milk/drill",[[[-0.3584,-1.6427,0.6898],[-0.365,-1.637,0.687],[-0.3716,-1.6313,0.6841],[-0.372,-1.631,0.738],[-0.3716,-1.6313,0.7922],[-0.365,-1.637,0.795],[-0.3584,-1.6427,0.7979],[-0.358,-1.643,0.744]],[[-0.3025,-1.628,0.7013],[-0.37,-1.609,0.688],[-0.4375,-1.59,0.6747],[-0.441,-1.589,0.728],[-0.4375,-1.59,0.7827],[-0.37,-1.609,0.796],[-0.3025,-1.628,0.8093],[-0.299,-1.629,0.756]],[[-0.0328,-1.5092,0.7017],[-0.37,-1.4,0.62],[-0.7072,-1.2907,0.5383],[-0.725,-1.285,0.588],[-0.7072,-1.2907,0.6463],[-0.37,-1.4,0.728],[-0.0328,-1.5092,0.8097],[-0.015,-1.515,0.76]],[[0.0252,-1.3699,0.683],[-0.37,-1.272,0.55],[-0.7652,-1.1742,0.417],[-0.786,-1.169,0.464],[-0.7652,-1.1742,0.525],[-0.37,-1.272,0.658],[0.0252,-1.3699,0.791],[0.046,-1.375,0.744]],[[-0.0068,-1.2462,0.6249],[-0.345,-1.156,0.434],[-0.6832,-1.0657,0.243],[-0.701,-1.061,0.287],[-0.6832,-1.0657,0.351],[-0.345,-1.156,0.542],[-0.0068,-1.2462,0.7329],[0.011,-1.251,0.689]],[[-0.3038,-1.0436,0.4282],[-0.451,-0.998,0.167],[-0.5982,-0.9524,-0.0942],[-0.606,-0.95,-0.054],[-0.5982,-0.9524,0.0138],[-0.451,-0.998,0.275],[-0.3038,-1.0436,0.5363],[-0.296,-1.046,0.496]],[[-0.284,-0.993,0.022],[-0.436,-0.993,-0.225],[-0.588,-0.993,-0.472],[-0.596,-0.993,-0.431],[-0.588,-0.993,-0.364],[-0.436,-0.993,-0.117],[-0.284,-0.993,0.13],[-0.276,-0.993,0.089]],[[-0.0042,-1.11,-0.4105],[-0.255,-1.11,-0.478],[-0.5058,-1.11,-0.5454],[-0.519,-1.11,-0.495],[-0.5058,-1.11,-0.4375],[-0.255,-1.11,-0.37],[-0.0042,-1.11,-0.3025],[0.009,-1.11,-0.353]]],[],{}],["shell","milk/drill",[[[0.358,-1.643,0.744],[0.3584,-1.6427,0.7979],[0.365,-1.637,0.795],[0.3716,-1.6313,0.7922],[0.372,-1.631,0.738],[0.3716,-1.6313,0.6841],[0.365,-1.637,0.687],[0.3584,-1.6427,0.6898]],[[0.299,-1.629,0.756],[0.3025,-1.628,0.8093],[0.37,-1.609,0.796],[0.4375,-1.59,0.7827],[0.441,-1.589,0.728],[0.4375,-1.59,0.6747],[0.37,-1.609,0.688],[0.3025,-1.628,0.7013]],[[0.015,-1.515,0.76],[0.0328,-1.5092,0.8097],[0.37,-1.4,0.728],[0.7072,-1.2907,0.6463],[0.725,-1.285,0.588],[0.7072,-1.2907,0.5383],[0.37,-1.4,0.62],[0.0328,-1.5092,0.7017]],[[-0.046,-1.375,0.744],[-0.0252,-1.3699,0.791],[0.37,-1.272,0.658],[0.7652,-1.1742,0.525],[0.786,-1.169,0.464],[0.7652,-1.1742,0.417],[0.37,-1.272,0.55],[-0.0252,-1.3699,0.683]],[[-0.011,-1.251,0.689],[0.0068,-1.2462,0.7329],[0.345,-1.156,0.542],[0.6832,-1.0657,0.351],[0.701,-1.061,0.287],[0.6832,-1.0657,0.243],[0.345,-1.156,0.434],[0.0068,-1.2462,0.6249]],[[0.296,-1.046,0.496],[0.3038,-1.0436,0.5363],[0.451,-0.998,0.275],[0.5982,-0.9524,0.0138],[0.606,-0.95,-0.054],[0.5982,-0.9524,-0.0942],[0.451,-0.998,0.167],[0.3038,-1.0436,0.4282]],[[0.276,-0.993,0.089],[0.284,-0.993,0.13],[0.436,-0.993,-0.117],[0.588,-0.993,-0.364],[0.596,-0.993,-0.431],[0.588,-0.993,-0.472],[0.436,-0.993,-0.225],[0.284,-0.993,0.022]],[[-0.009,-1.11,-0.353],[0.0042,-1.11,-0.3025],[0.255,-1.11,-0.37],[0.5058,-1.11,-0.4375],[0.519,-1.11,-0.495],[0.5058,-1.11,-0.5454],[0.255,-1.11,-0.478],[0.0042,-1.11,-0.4105]]],[],{}],["ball","top/welt",[0,-1.764,0.766],[[0.134,0.547,0.046]],{"pitch":-11}],["disk","milk",[0,-1.568,0.768],[0.069,0.04,0.015],{"pitch":77}],["ball","top",[-0.023,-1.5630000000000002,0.787],[0.011],{}],["ball","top",[0.023,-1.5630000000000002,0.787],[0.011],{}],["disk","milk",[0,-1.868,0.834],[0.069,0.04,0.015],{"pitch":77}],["ball","top",[-0.023,-1.8630000000000002,0.853],[0.011],{}],["ball","top",[0.023,-1.8630000000000002,0.853],[0.011],{}]],"face":[["ball","skin",[0,0,0],[[1.071,1.098,1.01]],{}],["ball","skin",[0,-0.225,0.974],[[0.128,0.125,0.127]],{}],["ball","skin",[-1.027,-0.103,-0.022],[[0.244,0.274,0.189]],{}],["ball","skin",[1.027,-0.103,-0.022],[[0.244,0.274,0.189]],{}]],"open":[["ball","eye",[-0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}],["ball","eye",[0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}]],"wink":[["line","eye",[[-0.541,-0.10900000000000001,0.8872890443575493],[-0.432,-0.04,0.9399453898755318],[-0.323,-0.10900000000000001,0.9788178077682272]],[0.036],{"smooth":true}],["ball","eye",[0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}]],"happy":[["line","eye",[[-0.541,-0.10900000000000001,0.8872890443575493],[-0.432,-0.04,0.9399453898755318],[-0.323,-0.10900000000000001,0.9788178077682272]],[0.036],{"smooth":true}],["line","eye",[[0.323,-0.10900000000000001,0.9788178077682272],[0.432,-0.04,0.9399453898755318],[0.541,-0.10900000000000001,0.8872890443575493]],[0.036],{"smooth":true}]],"brows":[["line","brow",[[-0.302,0.175,0.9513906188186112],[-0.432,0.209,0.9056953529277756],[-0.562,0.175,0.8398598819506533]],[0.042],{"smooth":true}],["line","brow",[[0.302,0.175,0.9513906188186112],[0.432,0.209,0.9056953529277756],[0.562,0.175,0.8398598819506533]],[0.042],{"smooth":true}]],"blush":[["ball","rose",[-0.657,-0.298,0.751],[[0.14,0.08,0.038]],{"yaw":-36,"pitch":14}],["ball","rose",[0.657,-0.298,0.751],[[0.14,0.08,0.038]],{"yaw":36,"pitch":14}]],"freckles":[["ball","freckle",[-0.525,-0.27,0.844567887292857],[0.04],{}],["ball","freckle",[-0.699,-0.277,0.7215599453145031],[0.04],{}],["ball","freckle",[-0.609,-0.377,0.7549860026993223],[0.04],{}],["ball","freckle",[0.525,-0.27,0.844567887292857],[0.04],{}],["ball","freckle",[0.699,-0.277,0.7215599453145031],[0.04],{}],["ball","freckle",[0.609,-0.377,0.7549860026993223],[0.04],{}]],"studs":[["ball","gold",[-1.114,-0.304,0.124],[0.102],{}],["ball","gold",[1.114,-0.304,0.124],[0.102],{}]],"drops":[["ball","gold",[-1.114,-0.304,0.124],[0.102],{}],["ball","milk",[-1.116,-0.478,0.128],[0.114],{}],["ball","gold",[1.114,-0.304,0.124],[0.102],{}],["ball","milk",[1.116,-0.478,0.128],[0.114],{}]],"moustache":[["ball","hair",[-0.163,-0.407,0.91],[[0.24,0.104,0.109]],{"turn":-18}],["ball","hair",[0.163,-0.407,0.91],[[0.24,0.104,0.109]],{"turn":18}]],"smile":[["line","lip",[[-0.187,-0.462,0.9051102161121334],[0,-0.535,0.8879954068330098],[0.187,-0.462,0.9051102161121334]],[0.032],{"smooth":true}]],"grin":[["ball","lip",[0,-0.477,0.906],[[0.153,0.105,0.056]],{"pitch":24}]],"quiet":[["line","lip",[[-0.09,-0.485,0.91],[0.09,-0.485,0.91]],[0.026],{}]],"round":[["ring","rim",[-0.432,-0.071,1.007],[0.352,0.041],{"yaw":-13}],["line","rim",[[-0.754,0,0.961],[-1.059,0,0.084]],[0.038],{}],["ring","rim",[0.432,-0.071,1.007],[0.352,0.041],{"yaw":13}],["line","rim",[[0.754,0,0.961],[1.059,0,0.084]],[0.038],{}],["line","rim",[[-0.102,-0.023,1.083],[0,0.015,1.098],[0.102,-0.023,1.083]],[0.039],{"smooth":true}]],"fine-round":[["ring","rim",[-0.432,-0.071,1.007],[0.315,0.02091],{"yaw":-13}],["line","rim",[[-0.724,0,0.936],[-1.059,0,0.084]],[0.01938],{}],["ring","rim",[0.432,-0.071,1.007],[0.315,0.02091],{"yaw":13}],["line","rim",[[0.724,0,0.936],[1.059,0,0.084]],[0.01938],{}],["line","rim",[[-0.126,-0.023,1.083],[0,0.015,1.098],[0.126,-0.023,1.083]],[0.01989],{"smooth":true}]],"square":[["line","rim",[[-0.7769999999999999,-0.072,0.9370299999999999],[-0.7761683630029905,0.006895376794134253,0.937217949961324],[-0.7736693840542264,0.039305955857322425,0.9377827192037447],[-0.7694904790664858,0.06377274448271043,0.9387271517309741],[-0.7636093505273274,0.08389075883102455,0.9400562867808239],[-0.7559917876876865,0.10101901160103231,0.9417778559825827],[-0.7465880967301695,0.11583219127103005,0.9439030901389817],[-0.7353274949810844,0.12871499973227746,0.9464479861342748],[-0.7221092632625314,0.13990589664393605,0.9494353065026677],[-0.706788392490618,0.1495609528557486,0.9528978232971202],[-0.6891512142401006,0.15778608804638466,0.9568838255817371],[-0.6688712658823657,0.164654871006658,0.9614670939105853],[-0.6454218722091407,0.17021900386343913,0.966766656880734],[-0.6178793525656154,0.1745147847094332,0.9729912663201709],[-0.5843831538522867,0.17756720226569583,0.9805614072293831],[-0.5400115277538744,0.17939254341088,0.9905893947276243],[-0.4320000026996628,0.18,1.0149999993898762],[-0.3239884722461257,0.17939254341088,1.0394106052723755],[-0.27961684614771337,0.17756720226569583,1.0494385927706167],[-0.24612064743438458,0.1745147847094332,1.057008733679829],[-0.21857812779085925,0.17021900386343913,1.0632333431192658],[-0.19512873411763432,0.16465487100665804,1.0685329060894146],[-0.17484878575989937,0.15778608804638466,1.0731161744182627],[-0.15721160750938207,0.1495609528557486,1.0771021767028794],[-0.1418907367374685,0.1399058966439361,1.080564693497332],[-0.12867250501891564,0.12871499973227746,1.083552013865725],[-0.11741190326983053,0.11583219127103005,1.0860969098610183],[-0.1080082123123135,0.10101901160103237,1.0882221440174171],[-0.10039064947267262,0.08389075883102458,1.0899437132191758],[-0.09450952093351411,0.06377274448271046,1.0912728482690257],[-0.09033061594577357,0.039305955857322536,1.0922172807962551],[-0.08783163699700952,0.006895376794134336,1.0927820500386758],[-0.08700000000000002,-0.07199999721127322,1.09297],[-0.08783163699700952,-0.15089537679413423,1.0927820500386758],[-0.09033061594577357,-0.18330595585732246,1.0922172807962551],[-0.09450952093351411,-0.20777274448271038,1.0912728482690257],[-0.10039064947267257,-0.2278907588310245,1.0899437132191758],[-0.10800821231231345,-0.2450190116010323,1.0882221440174171],[-0.11741190326983053,-0.25983219127103,1.0860969098610183],[-0.12867250501891564,-0.2727149997322774,1.083552013865725],[-0.1418907367374685,-0.28390589664393606,1.080564693497332],[-0.15721160750938196,-0.29356095285574857,1.0771021767028797],[-0.17484878575989937,-0.3017860880463846,1.0731161744182627],[-0.1951287341176343,-0.308654871006658,1.0685329060894146],[-0.2185781277908591,-0.3142190038634391,1.0632333431192658],[-0.24612064743438453,-0.3185147847094332,1.057008733679829],[-0.2796168461477132,-0.32156720226569585,1.0494385927706167],[-0.3239884722461258,-0.32339254341088003,1.0394106052723755],[-0.43199999532404687,-0.324,1.0150000010567652],[-0.540011527753874,-0.32339254341088003,0.9905893947276244],[-0.5843831538522867,-0.32156720226569585,0.9805614072293831],[-0.6178793525656153,-0.3185147847094332,0.9729912663201709],[-0.6454218722091408,-0.31421900386343915,0.966766656880734],[-0.6688712658823657,-0.308654871006658,0.9614670939105853],[-0.6891512142401006,-0.3017860880463847,0.9568838255817371],[-0.706788392490618,-0.29356095285574857,0.9528978232971202],[-0.7221092632625314,-0.28390589664393606,0.9494353065026678],[-0.7353274949810843,-0.27271499973227753,0.9464479861342748],[-0.7465880967301695,-0.25983219127103,0.9439030901389817],[-0.7559917876876865,-0.24501901160103234,0.9417778559825828],[-0.7636093505273274,-0.22789075883102466,0.940056286780824],[-0.7694904790664858,-0.2077727444827105,0.9387271517309741],[-0.7736693840542264,-0.18330595585732257,0.9377827192037447],[-0.7761683630029905,-0.1508953767941342,0.937217949961324],[-0.7769999999999999,-0.07200000394385522,0.9370299999999999]],[0.042],{}],["line","rim",[[-0.754,0,0.961],[-1.059,0,0.084]],[0.038],{}],["line","rim",[[0.7769999999999999,-0.072,0.9370299999999999],[0.7761683630029905,0.006895376794134253,0.937217949961324],[0.7736693840542264,0.039305955857322425,0.9377827192037447],[0.7694904790664858,0.06377274448271043,0.9387271517309741],[0.7636093505273274,0.08389075883102455,0.9400562867808239],[0.7559917876876865,0.10101901160103231,0.9417778559825827],[0.7465880967301695,0.11583219127103005,0.9439030901389817],[0.7353274949810844,0.12871499973227746,0.9464479861342748],[0.7221092632625314,0.13990589664393605,0.9494353065026677],[0.706788392490618,0.1495609528557486,0.9528978232971202],[0.6891512142401006,0.15778608804638466,0.9568838255817371],[0.6688712658823657,0.164654871006658,0.9614670939105853],[0.6454218722091407,0.17021900386343913,0.966766656880734],[0.6178793525656154,0.1745147847094332,0.9729912663201709],[0.5843831538522867,0.17756720226569583,0.9805614072293831],[0.5400115277538744,0.17939254341088,0.9905893947276243],[0.4320000026996628,0.18,1.0149999993898762],[0.3239884722461257,0.17939254341088,1.0394106052723755],[0.27961684614771337,0.17756720226569583,1.0494385927706167],[0.24612064743438458,0.1745147847094332,1.057008733679829],[0.21857812779085925,0.17021900386343913,1.0632333431192658],[0.19512873411763432,0.16465487100665804,1.0685329060894146],[0.17484878575989937,0.15778608804638466,1.0731161744182627],[0.15721160750938207,0.1495609528557486,1.0771021767028794],[0.1418907367374685,0.1399058966439361,1.080564693497332],[0.12867250501891564,0.12871499973227746,1.083552013865725],[0.11741190326983053,0.11583219127103005,1.0860969098610183],[0.1080082123123135,0.10101901160103237,1.0882221440174171],[0.10039064947267262,0.08389075883102458,1.0899437132191758],[0.09450952093351411,0.06377274448271046,1.0912728482690257],[0.09033061594577357,0.039305955857322536,1.0922172807962551],[0.08783163699700952,0.006895376794134336,1.0927820500386758],[0.08700000000000002,-0.07199999721127322,1.09297],[0.08783163699700952,-0.15089537679413423,1.0927820500386758],[0.09033061594577357,-0.18330595585732246,1.0922172807962551],[0.09450952093351411,-0.20777274448271038,1.0912728482690257],[0.10039064947267257,-0.2278907588310245,1.0899437132191758],[0.10800821231231345,-0.2450190116010323,1.0882221440174171],[0.11741190326983053,-0.25983219127103,1.0860969098610183],[0.12867250501891564,-0.2727149997322774,1.083552013865725],[0.1418907367374685,-0.28390589664393606,1.080564693497332],[0.15721160750938196,-0.29356095285574857,1.0771021767028797],[0.17484878575989937,-0.3017860880463846,1.0731161744182627],[0.1951287341176343,-0.308654871006658,1.0685329060894146],[0.2185781277908591,-0.3142190038634391,1.0632333431192658],[0.24612064743438453,-0.3185147847094332,1.057008733679829],[0.2796168461477132,-0.32156720226569585,1.0494385927706167],[0.3239884722461258,-0.32339254341088003,1.0394106052723755],[0.43199999532404687,-0.324,1.0150000010567652],[0.540011527753874,-0.32339254341088003,0.9905893947276244],[0.5843831538522867,-0.32156720226569585,0.9805614072293831],[0.6178793525656153,-0.3185147847094332,0.9729912663201709],[0.6454218722091408,-0.31421900386343915,0.966766656880734],[0.6688712658823657,-0.308654871006658,0.9614670939105853],[0.6891512142401006,-0.3017860880463847,0.9568838255817371],[0.706788392490618,-0.29356095285574857,0.9528978232971202],[0.7221092632625314,-0.28390589664393606,0.9494353065026678],[0.7353274949810843,-0.27271499973227753,0.9464479861342748],[0.7465880967301695,-0.25983219127103,0.9439030901389817],[0.7559917876876865,-0.24501901160103234,0.9417778559825828],[0.7636093505273274,-0.22789075883102466,0.940056286780824],[0.7694904790664858,-0.2077727444827105,0.9387271517309741],[0.7736693840542264,-0.18330595585732257,0.9377827192037447],[0.7761683630029905,-0.1508953767941342,0.937217949961324],[0.7769999999999999,-0.07200000394385522,0.9370299999999999]],[0.042],{}],["line","rim",[[0.754,0,0.961],[1.059,0,0.084]],[0.038],{}],["line","rim",[[-0.102,-0.023,1.083],[0,0.015,1.098],[0.102,-0.023,1.083]],[0.039],{"smooth":true}]],"fine-square":[["line","rim",[[-0.7769999999999999,-0.072,0.9370299999999999],[-0.7761683630029905,0.006895376794134253,0.937217949961324],[-0.7736693840542264,0.039305955857322425,0.9377827192037447],[-0.7694904790664858,0.06377274448271043,0.9387271517309741],[-0.7636093505273274,0.08389075883102455,0.9400562867808239],[-0.7559917876876865,0.10101901160103231,0.9417778559825827],[-0.7465880967301695,0.11583219127103005,0.9439030901389817],[-0.7353274949810844,0.12871499973227746,0.9464479861342748],[-0.7221092632625314,0.13990589664393605,0.9494353065026677],[-0.706788392490618,0.1495609528557486,0.9528978232971202],[-0.6891512142401006,0.15778608804638466,0.9568838255817371],[-0.6688712658823657,0.164654871006658,0.9614670939105853],[-0.6454218722091407,0.17021900386343913,0.966766656880734],[-0.6178793525656154,0.1745147847094332,0.9729912663201709],[-0.5843831538522867,0.17756720226569583,0.9805614072293831],[-0.5400115277538744,0.17939254341088,0.9905893947276243],[-0.4320000026996628,0.18,1.0149999993898762],[-0.3239884722461257,0.17939254341088,1.0394106052723755],[-0.27961684614771337,0.17756720226569583,1.0494385927706167],[-0.24612064743438458,0.1745147847094332,1.057008733679829],[-0.21857812779085925,0.17021900386343913,1.0632333431192658],[-0.19512873411763432,0.16465487100665804,1.0685329060894146],[-0.17484878575989937,0.15778608804638466,1.0731161744182627],[-0.15721160750938207,0.1495609528557486,1.0771021767028794],[-0.1418907367374685,0.1399058966439361,1.080564693497332],[-0.12867250501891564,0.12871499973227746,1.083552013865725],[-0.11741190326983053,0.11583219127103005,1.0860969098610183],[-0.1080082123123135,0.10101901160103237,1.0882221440174171],[-0.10039064947267262,0.08389075883102458,1.0899437132191758],[-0.09450952093351411,0.06377274448271046,1.0912728482690257],[-0.09033061594577357,0.039305955857322536,1.0922172807962551],[-0.08783163699700952,0.006895376794134336,1.0927820500386758],[-0.08700000000000002,-0.07199999721127322,1.09297],[-0.08783163699700952,-0.15089537679413423,1.0927820500386758],[-0.09033061594577357,-0.18330595585732246,1.0922172807962551],[-0.09450952093351411,-0.20777274448271038,1.0912728482690257],[-0.10039064947267257,-0.2278907588310245,1.0899437132191758],[-0.10800821231231345,-0.2450190116010323,1.0882221440174171],[-0.11741190326983053,-0.25983219127103,1.0860969098610183],[-0.12867250501891564,-0.2727149997322774,1.083552013865725],[-0.1418907367374685,-0.28390589664393606,1.080564693497332],[-0.15721160750938196,-0.29356095285574857,1.0771021767028797],[-0.17484878575989937,-0.3017860880463846,1.0731161744182627],[-0.1951287341176343,-0.308654871006658,1.0685329060894146],[-0.2185781277908591,-0.3142190038634391,1.0632333431192658],[-0.24612064743438453,-0.3185147847094332,1.057008733679829],[-0.2796168461477132,-0.32156720226569585,1.0494385927706167],[-0.3239884722461258,-0.32339254341088003,1.0394106052723755],[-0.43199999532404687,-0.324,1.0150000010567652],[-0.540011527753874,-0.32339254341088003,0.9905893947276244],[-0.5843831538522867,-0.32156720226569585,0.9805614072293831],[-0.6178793525656153,-0.3185147847094332,0.9729912663201709],[-0.6454218722091408,-0.31421900386343915,0.966766656880734],[-0.6688712658823657,-0.308654871006658,0.9614670939105853],[-0.6891512142401006,-0.3017860880463847,0.9568838255817371],[-0.706788392490618,-0.29356095285574857,0.9528978232971202],[-0.7221092632625314,-0.28390589664393606,0.9494353065026678],[-0.7353274949810843,-0.27271499973227753,0.9464479861342748],[-0.7465880967301695,-0.25983219127103,0.9439030901389817],[-0.7559917876876865,-0.24501901160103234,0.9417778559825828],[-0.7636093505273274,-0.22789075883102466,0.940056286780824],[-0.7694904790664858,-0.2077727444827105,0.9387271517309741],[-0.7736693840542264,-0.18330595585732257,0.9377827192037447],[-0.7761683630029905,-0.1508953767941342,0.937217949961324],[-0.7769999999999999,-0.07200000394385522,0.9370299999999999]],[0.02142],{}],["line","rim",[[-0.754,0,0.961],[-1.059,0,0.084]],[0.01938],{}],["line","rim",[[0.7769999999999999,-0.072,0.9370299999999999],[0.7761683630029905,0.006895376794134253,0.937217949961324],[0.7736693840542264,0.039305955857322425,0.9377827192037447],[0.7694904790664858,0.06377274448271043,0.9387271517309741],[0.7636093505273274,0.08389075883102455,0.9400562867808239],[0.7559917876876865,0.10101901160103231,0.9417778559825827],[0.7465880967301695,0.11583219127103005,0.9439030901389817],[0.7353274949810844,0.12871499973227746,0.9464479861342748],[0.7221092632625314,0.13990589664393605,0.9494353065026677],[0.706788392490618,0.1495609528557486,0.9528978232971202],[0.6891512142401006,0.15778608804638466,0.9568838255817371],[0.6688712658823657,0.164654871006658,0.9614670939105853],[0.6454218722091407,0.17021900386343913,0.966766656880734],[0.6178793525656154,0.1745147847094332,0.9729912663201709],[0.5843831538522867,0.17756720226569583,0.9805614072293831],[0.5400115277538744,0.17939254341088,0.9905893947276243],[0.4320000026996628,0.18,1.0149999993898762],[0.3239884722461257,0.17939254341088,1.0394106052723755],[0.27961684614771337,0.17756720226569583,1.0494385927706167],[0.24612064743438458,0.1745147847094332,1.057008733679829],[0.21857812779085925,0.17021900386343913,1.0632333431192658],[0.19512873411763432,0.16465487100665804,1.0685329060894146],[0.17484878575989937,0.15778608804638466,1.0731161744182627],[0.15721160750938207,0.1495609528557486,1.0771021767028794],[0.1418907367374685,0.1399058966439361,1.080564693497332],[0.12867250501891564,0.12871499973227746,1.083552013865725],[0.11741190326983053,0.11583219127103005,1.0860969098610183],[0.1080082123123135,0.10101901160103237,1.0882221440174171],[0.10039064947267262,0.08389075883102458,1.0899437132191758],[0.09450952093351411,0.06377274448271046,1.0912728482690257],[0.09033061594577357,0.039305955857322536,1.0922172807962551],[0.08783163699700952,0.006895376794134336,1.0927820500386758],[0.08700000000000002,-0.07199999721127322,1.09297],[0.08783163699700952,-0.15089537679413423,1.0927820500386758],[0.09033061594577357,-0.18330595585732246,1.0922172807962551],[0.09450952093351411,-0.20777274448271038,1.0912728482690257],[0.10039064947267257,-0.2278907588310245,1.0899437132191758],[0.10800821231231345,-0.2450190116010323,1.0882221440174171],[0.11741190326983053,-0.25983219127103,1.0860969098610183],[0.12867250501891564,-0.2727149997322774,1.083552013865725],[0.1418907367374685,-0.28390589664393606,1.080564693497332],[0.15721160750938196,-0.29356095285574857,1.0771021767028797],[0.17484878575989937,-0.3017860880463846,1.0731161744182627],[0.1951287341176343,-0.308654871006658,1.0685329060894146],[0.2185781277908591,-0.3142190038634391,1.0632333431192658],[0.24612064743438453,-0.3185147847094332,1.057008733679829],[0.2796168461477132,-0.32156720226569585,1.0494385927706167],[0.3239884722461258,-0.32339254341088003,1.0394106052723755],[0.43199999532404687,-0.324,1.0150000010567652],[0.540011527753874,-0.32339254341088003,0.9905893947276244],[0.5843831538522867,-0.32156720226569585,0.9805614072293831],[0.6178793525656153,-0.3185147847094332,0.9729912663201709],[0.6454218722091408,-0.31421900386343915,0.966766656880734],[0.6688712658823657,-0.308654871006658,0.9614670939105853],[0.6891512142401006,-0.3017860880463847,0.9568838255817371],[0.706788392490618,-0.29356095285574857,0.9528978232971202],[0.7221092632625314,-0.28390589664393606,0.9494353065026678],[0.7353274949810843,-0.27271499973227753,0.9464479861342748],[0.7465880967301695,-0.25983219127103,0.9439030901389817],[0.7559917876876865,-0.24501901160103234,0.9417778559825828],[0.7636093505273274,-0.22789075883102466,0.940056286780824],[0.7694904790664858,-0.2077727444827105,0.9387271517309741],[0.7736693840542264,-0.18330595585732257,0.9377827192037447],[0.7761683630029905,-0.1508953767941342,0.937217949961324],[0.7769999999999999,-0.07200000394385522,0.9370299999999999]],[0.02142],{}],["line","rim",[[0.754,0,0.961],[1.059,0,0.084]],[0.01938],{}],["line","rim",[[-0.102,-0.023,1.083],[0,0.015,1.098],[0.102,-0.023,1.083]],[0.01989],{"smooth":true}]],"base":[["lock","hair",[0,0.379,-0.243],[[1.197,1.006,1.118],{"axis":62,"scalp":true,"bend":0.27,"twist":0.45,"offset":0,"count":20,"streaks":[[-1.29,0.116],[-0.65,0.12],[1.09,0.125]]}],{"turn":0}]],"bob":[["lock","hair",[0,0.026,-0.538],[[1.317,1.416,0.786],{"axis":90,"scalp":false,"bend":0.19,"twist":0,"offset":0,"count":24}],{"turn":0}],["lock","hair",[-0.992,0.04,0.11],[[0.298,1.02,0.453],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.31,"offset":-0.7,"count":10,"streaks":[[-0.46,0.223]]}],{"turn":9}],["lock","hair",[0.992,0.04,0.11],[[0.298,1.02,0.453],{"axis":90,"scalp":false,"bend":-0.38,"twist":0.31,"offset":0.7,"count":10,"streaks":[[0.46,0.223]]}],{"turn":-9}],["lock","hair",[-0.682,0.80738,0.5902056039999999],[[0.289,0.578,0.291],{"axis":90,"scalp":false,"bend":0.36,"twist":0.06,"offset":-1.52,"count":10}],{"turn":8}],["lock","hair",[-0.341,0.77669,0.757301401],[[0.289,0.578,0.291],{"axis":90,"scalp":false,"bend":0.18,"twist":0.15,"offset":-0.76,"count":10,"streaks":[[-0.27,0.24]]}],{"turn":8}],["lock","hair",[0.0,0.746,0.813],[[0.289,0.578,0.291],{"axis":90,"scalp":false,"bend":-0.0,"twist":0.24,"offset":0.0,"count":10}],{"turn":8}],["lock","hair",[0.341,0.71531,0.757301401],[[0.289,0.578,0.291],{"axis":90,"scalp":false,"bend":-0.18,"twist":0.32999999999999996,"offset":0.76,"count":10}],{"turn":8}],["lock","hair",[0.682,0.68462,0.5902056039999999],[[0.289,0.578,0.291],{"axis":90,"scalp":false,"bend":-0.36,"twist":0.42,"offset":1.52,"count":10}],{"turn":8}]],"tucked-bob":[["lock","hair",[0,0.026,-0.538],[[1.317,1.416,0.786],{"axis":90,"scalp":false,"bend":0.19,"twist":0,"offset":0,"count":24}],{"turn":0}],["lock","hair",[-0.992,0.04,0.11],[[0.298,1.02,0.453],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.31,"offset":-0.7,"count":10,"streaks":[[-0.46,0.223]]}],{"turn":9}],["lock","hair",[0.992,0.04,0.11],[[0.298,1.02,0.453],{"axis":90,"scalp":false,"bend":-0.38,"twist":0.31,"offset":0.7,"count":10,"streaks":[[0.46,0.223]]}],{"turn":-9}],["lock","hair",[-0.664,0.551488,0.57296096],[[0.273,0.328,0.264],{"axis":90,"scalp":false,"bend":0.32,"twist":0.205,"offset":-1.58,"count":10}],{"turn":8}],["lock","hair",[-0.332,0.529244,0.73499024],[[0.273,0.328,0.264],{"axis":90,"scalp":false,"bend":0.16,"twist":0.205,"offset":-0.79,"count":10,"streaks":[[-0.23,0.24]]}],{"turn":8}],["lock","hair",[0.0,0.507,0.789],[[0.273,0.328,0.264],{"axis":90,"scalp":false,"bend":-0.0,"twist":0.205,"offset":0.0,"count":10}],{"turn":8}],["lock","hair",[0.332,0.484756,0.73499024],[[0.273,0.328,0.264],{"axis":90,"scalp":false,"bend":-0.16,"twist":0.205,"offset":0.79,"count":10}],{"turn":8}],["lock","hair",[0.664,0.462512,0.57296096],[[0.273,0.328,0.264],{"axis":90,"scalp":false,"bend":-0.32,"twist":0.205,"offset":1.58,"count":10}],{"turn":8}]],"bobCut":[["lock","hair",[0,0.116,-0.425],[[1.383,1.386,0.881],{"axis":90,"scalp":false,"bend":0.14,"twist":0,"offset":0,"count":25,"cut":-0.76}],{"turn":0}],["lock","hair",[-1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":0.18,"twist":-0.04,"offset":-0.92,"count":10,"cut":-0.645}],{"turn":-6}],["lock","hair",[-1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":-0.11,"twist":-0.13,"offset":0.47,"count":9,"curl":0.148}],{"turn":4}],["lock","hair",[-1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":0.23,"twist":-0.19,"offset":-0.4,"count":8,"streaks":[[0.27,0.243]],"curl":0.197}],{"turn":4}],["lock","hair",[-0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":-0.08,"twist":-0.29,"offset":0.37,"count":8,"curl":0.22}],{"turn":6}],["lock","hair",[1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":-0.18,"twist":0.04,"offset":0.92,"count":10,"cut":-0.645}],{"turn":6}],["lock","hair",[1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":0.11,"twist":0.13,"offset":-0.47,"count":9,"curl":-0.148}],{"turn":-4}],["lock","hair",[1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":-0.23,"twist":0.19,"offset":0.4,"count":8,"streaks":[[-0.19,0.243]],"curl":-0.197}],{"turn":-4}],["lock","hair",[0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":0.08,"twist":0.29,"offset":-0.37,"count":8,"curl":-0.22}],{"turn":-6}],["lock","hair",[-0.46,0.878,0.56],[[0.96,0.402,0.431],{"axis":0,"scalp":false,"bend":0.36,"twist":0.26,"offset":1.3,"count":12,"streaks":[[-0.21,0.192]]}],{"turn":-35}],["lock","hair",[0.753,0.765,0.442],[[0.718,0.381,0.45],{"axis":0,"scalp":false,"bend":0.25,"twist":-0.37,"offset":0.5,"count":11}],{"turn":51}]],"bobSides":[["lock","hair",[0,0.116,-0.425],[[1.383,1.386,0.881],{"axis":90,"scalp":false,"bend":0.14,"twist":0,"offset":0,"count":25,"cut":-0.76}],{"turn":0}],["lock","hair",[-1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":0.18,"twist":-0.04,"offset":-0.92,"count":10,"cut":-0.645}],{"turn":-6}],["lock","hair",[-1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":-0.11,"twist":-0.13,"offset":0.47,"count":9,"curl":0.148}],{"turn":4}],["lock","hair",[-1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":0.23,"twist":-0.19,"offset":-0.4,"count":8,"streaks":[[0.27,0.243]],"curl":0.197}],{"turn":4}],["lock","hair",[-0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":-0.08,"twist":-0.29,"offset":0.37,"count":8,"curl":0.22}],{"turn":6}],["lock","hair",[1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":-0.18,"twist":0.04,"offset":0.92,"count":10,"cut":-0.645}],{"turn":6}],["lock","hair",[1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":0.11,"twist":0.13,"offset":-0.47,"count":9,"curl":-0.148}],{"turn":-4}],["lock","hair",[1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":-0.23,"twist":0.19,"offset":0.4,"count":8,"streaks":[[-0.19,0.243]],"curl":-0.197}],{"turn":-4}],["lock","hair",[0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":0.08,"twist":0.29,"offset":-0.37,"count":8,"curl":-0.22}],{"turn":-6}],["lock","hair",[0,0.526,0.072],[[1.221,0.9,0.864],{"axis":90,"scalp":false,"bend":0.26,"twist":0,"offset":0,"count":19}],{"turn":0}]],"tucked-bobCut":[["lock","hair",[0,0.116,-0.425],[[1.383,1.386,0.881],{"axis":90,"scalp":false,"bend":0.14,"twist":0,"offset":0,"count":25,"cut":-0.76}],{"turn":0}],["lock","hair",[-1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":0.18,"twist":-0.04,"offset":-0.92,"count":10,"cut":-0.645}],{"turn":-6}],["lock","hair",[-1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":-0.11,"twist":-0.13,"offset":0.47,"count":9,"curl":0.148}],{"turn":4}],["lock","hair",[-1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":0.23,"twist":-0.19,"offset":-0.4,"count":8,"streaks":[[0.27,0.243]],"curl":0.197}],{"turn":4}],["lock","hair",[-0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":-0.08,"twist":-0.29,"offset":0.37,"count":8,"curl":0.22}],{"turn":6}],["lock","hair",[1.08,-0.27,-0.016],[[0.276,0.931,0.561],{"axis":90,"scalp":false,"bend":-0.18,"twist":0.04,"offset":0.92,"count":10,"cut":-0.645}],{"turn":6}],["lock","hair",[1.163,-0.116,0.292],[[0.185,0.807,0.327],{"axis":90,"scalp":false,"bend":0.11,"twist":0.13,"offset":-0.47,"count":9,"curl":-0.148}],{"turn":-4}],["lock","hair",[1.078,-0.119,0.503],[[0.174,0.816,0.216],{"axis":90,"scalp":false,"bend":-0.23,"twist":0.19,"offset":0.4,"count":8,"streaks":[[-0.19,0.243]],"curl":-0.197}],{"turn":-4}],["lock","hair",[0.948,-0.091,0.56],[[0.11,0.748,0.169],{"axis":90,"scalp":false,"bend":0.08,"twist":0.29,"offset":-0.37,"count":8,"curl":-0.22}],{"turn":-6}],["lock","hair",[-0.399,0.564,0.615],[[0.798,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":0.235,"offset":-0.715,"count":9,"streaks":[[-0.298,0.205]]}],{"turn":-23}],["lock","hair",[0.669,0.564,0.615],[[0.538,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":-0.235,"offset":0.715,"count":9}],{"turn":23}]],"curls":[["lock","hair",[1.037,0.397,-0.042],[[0.34,0.34,0.34],{"axis":45,"scalp":false,"bend":0.55,"twist":1.43,"offset":0.0,"count":11}],{"turn":0}],["lock","hair",[0.974461247754987,0.6873751016834928,-0.042],[[0.397,0.397,0.397],{"axis":65,"scalp":false,"bend":0.55,"twist":1.67402658559429,"offset":1.31,"count":12,"streaks":[[-0.49,0.21]]}],{"turn":0}],["lock","hair",[0.7943880875143802,0.9427266806238719,-0.042],[[0.328,0.328,0.328],{"axis":85,"scalp":false,"bend":0.55,"twist":1.6936962537794475,"offset":2.62,"count":11}],{"turn":0}],["lock","hair",[0.5185000000000001,1.1322555678129884,-0.042],[[0.382,0.382,0.382],{"axis":105,"scalp":false,"bend":0.55,"twist":1.4709248023373613,"offset":3.93,"count":11}],{"turn":0}],["lock","hair",[0.18007316024060682,1.2331017823073647,-0.042],[[0.366,0.366,0.366],{"axis":125,"scalp":false,"bend":0.55,"twist":1.210527276360701,"offset":5.24,"count":11}],{"turn":0}],["lock","hair",[-0.1800731602406067,1.2331017823073647,-0.042],[[0.34,0.34,0.34],{"axis":145,"scalp":false,"bend":0.55,"twist":1.1519119603476897,"offset":6.550000000000001,"count":11,"streaks":[[-0.49,0.21]]}],{"turn":0}],["lock","hair",[-0.5184999999999997,1.1322555678129884,-0.042],[[0.397,0.397,0.397],{"axis":165,"scalp":false,"bend":0.55,"twist":1.3489695055223114,"offset":7.86,"count":12}],{"turn":0}],["lock","hair",[-0.7943880875143801,0.942726680623872,-0.042],[[0.328,0.328,0.328],{"axis":185,"scalp":false,"bend":0.55,"twist":1.6205261136284488,"offset":9.17,"count":11}],{"turn":0}],["lock","hair",[-0.9744612477549869,0.6873751016834929,-0.042],[[0.382,0.382,0.382],{"axis":205,"scalp":false,"bend":0.55,"twist":1.7169138915207807,"offset":10.48,"count":11,"streaks":[[-0.49,0.21]]}],{"turn":0}],["lock","hair",[-1.037,0.39700000000000013,-0.042],[[0.366,0.366,0.366],{"axis":225,"scalp":false,"bend":0.55,"twist":1.5495143607201094,"offset":11.790000000000001,"count":11}],{"turn":0}],["lock","hair",[-0.806,0.6010070160000001,0.3358680359999999],[[0.39699999999999996,0.39699999999999996,0.39699999999999996],{"axis":43.0,"scalp":false,"bend":0.41,"twist":1.53,"offset":0.0,"count":12}],{"turn":0}],["lock","hair",[-0.403,0.8149353167238633,0.6277170089999999],[[0.33581518602804633,0.33581518602804633,0.33581518602804633],{"axis":67.402658559429,"scalp":false,"bend":0.41,"twist":1.3874937148191233,"offset":1.79,"count":11,"streaks":[[-0.44,0.215]]}],{"turn":0}],["lock","hair",[0.0,0.8683809838533573,0.725],[[0.3546164987490813,0.3546164987490813,0.3546164987490813],{"axis":69.36962537794477,"scalp":false,"bend":0.41,"twist":1.0909944806703857,"offset":3.58,"count":11}],{"turn":0}],["lock","hair",[0.403,0.7561058346770289,0.6277170089999999],[[0.3912225964731022,0.3912225964731022,0.3912225964731022],{"axis":47.09248023373615,"scalp":false,"bend":0.41,"twist":0.9131023260538619,"offset":5.37,"count":11}],{"turn":0}],["lock","hair",[0.806,0.5374356063941341,0.3358680359999999],[[0.32456659922803477,0.32456659922803477,0.32456659922803477],{"axis":21.05272763607008,"scalp":false,"bend":0.41,"twist":1.0173704775322803,"offset":7.16,"count":11,"streaks":[[-0.44,0.215]]}],{"turn":0}]],"bun":[["lock","hair",[-0.402,1.19,-0.288],[[0.564,0.564,0.564],{"axis":27,"scalp":false,"bend":-0.32,"twist":1.32,"offset":0,"count":14,"streaks":[[0.42,0.19]]}],{"turn":0}],["lock","hair",[-0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":0.17,"offset":-0.59,"count":9}],{"turn":-57}],["lock","hair",[-0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":0.37,"offset":-0.73,"count":12,"streaks":[[-0.22,0.195]]}],{"turn":-32}],["lock","hair",[0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":-0.17,"offset":0.59,"count":9}],{"turn":57}],["lock","hair",[0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":-0.37,"offset":0.73,"count":12,"streaks":[[-0.68,0.122]]}],{"turn":32}]],"twins":[["lock","hair",[-1.037,1.038,-0.024],[[0.457,0.421,0.417],{"axis":-34,"scalp":false,"bend":-0.01,"twist":-0.83,"offset":-0.46,"count":12,"streaks":[[0.21,0.193]]}],{"turn":0}],["lock","hair",[-0.922,0.975,-0.205],[[0.552,0.552,0.552],{"axis":-42,"scalp":false,"bend":-0.34,"twist":-1.1,"offset":-1.4,"count":14}],{"turn":0}],["lock","hair",[-0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":0.17,"offset":-0.59,"count":9}],{"turn":-57}],["lock","hair",[-0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":0.37,"offset":-0.73,"count":12,"streaks":[[-0.22,0.195]]}],{"turn":-32}],["lock","hair",[1.037,1.038,-0.024],[[0.457,0.421,0.417],{"axis":34,"scalp":false,"bend":0.01,"twist":0.83,"offset":0.46,"count":12,"streaks":[[-0.21,0.193]]}],{"turn":0}],["lock","hair",[0.922,0.975,-0.205],[[0.552,0.552,0.552],{"axis":42,"scalp":false,"bend":0.34,"twist":1.1,"offset":1.4,"count":14}],{"turn":0}],["lock","hair",[0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":-0.17,"offset":0.59,"count":9}],{"turn":57}],["lock","hair",[0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":-0.37,"offset":0.73,"count":12,"streaks":[[-0.68,0.122]]}],{"turn":32}]],"braids":[["lock","hair",[-1.01,0.074,-0.13],[[0.319,0.319,0.319],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":0.0,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0790006207542475,-0.22599999999999998,-0.13],[[0.292,0.292,0.292],{"axis":44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":0.9,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0845623889997058,-0.526,-0.13],[[0.265,0.265,0.265],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":1.8,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0215718406609091,-0.826,-0.13],[[0.238,0.238,0.238],{"axis":44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":2.7,"count":9,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-0.9479421953847499,-1.126,-0.13],[[0.21100000000000002,0.21100000000000002,0.21100000000000002],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":3.6,"count":9,"streaks":[[0.15,0.243]]}],{"turn":0}],["ball","accent",[-0.947,-1.05,0.017],[0.138],{}],["lock","hair",[-0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":0.17,"offset":-0.59,"count":9}],{"turn":-57}],["lock","hair",[-0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":0.37,"offset":-0.73,"count":12,"streaks":[[-0.22,0.195]]}],{"turn":-32}],["lock","hair",[1.01,0.074,-0.13],[[0.319,0.319,0.319],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":0.0,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0790006207542475,-0.22599999999999998,-0.13],[[0.292,0.292,0.292],{"axis":-44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":0.9,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0845623889997058,-0.526,-0.13],[[0.265,0.265,0.265],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":1.8,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0215718406609091,-0.826,-0.13],[[0.238,0.238,0.238],{"axis":-44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":2.7,"count":9,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[0.9479421953847499,-1.126,-0.13],[[0.21100000000000002,0.21100000000000002,0.21100000000000002],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":3.6,"count":9,"streaks":[[-0.15,0.243]]}],{"turn":0}],["ball","accent",[0.947,-1.05,0.017],[0.138],{}],["lock","hair",[0.826,0.608,0.389],[[0.546,0.244,0.348],{"axis":0,"scalp":false,"bend":0.36,"twist":-0.17,"offset":0.59,"count":9}],{"turn":57}],["lock","hair",[0.531,0.842,0.544],[[0.735,0.437,0.519],{"axis":0,"scalp":false,"bend":0.29,"twist":-0.37,"offset":0.73,"count":12,"streaks":[[-0.68,0.122]]}],{"turn":32}]],"wave":[["lock","hair",[-0.584,0.8586304,0.571],[[0.43,0.648,0.446],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":0.0,"count":12}],{"turn":38}],["lock","hair",[-0.17799999999999994,0.9669106,0.571],[[0.43,0.596,0.446],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":1.26,"count":12,"streaks":[[-0.34,0.228]]}],{"turn":38}],["lock","hair",[0.2280000000000001,0.9598055999999999,0.571],[[0.43,0.544,0.446],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":2.52,"count":12}],{"turn":38}],["lock","hair",[0.634,0.8373154,0.571],[[0.43,0.492,0.446],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":3.7800000000000002,"count":12,"streaks":[[-0.34,0.228]]}],{"turn":38}]],"parted":[["lock","hair",[-0.832,0.598,0.369],[[0.575,0.282,0.368],{"axis":0,"scalp":false,"bend":0.31,"twist":0.2,"offset":0,"count":10}],{"turn":-57}],["lock","hair",[0.921,0.562,0.341],[[0.534,0.278,0.355],{"axis":0,"scalp":false,"bend":0.39,"twist":-0.26,"offset":1.25,"count":10}],{"turn":65}],["lock","hair",[-0.395,0.85,0.618],[[0.883,0.38,0.402],{"axis":0,"scalp":false,"bend":0.38,"twist":0.26,"offset":0,"count":11,"streaks":[[-0.33,0.225]]}],{"turn":-32}],["lock","hair",[0.746,0.698,0.473],[[0.586,0.334,0.37],{"axis":0,"scalp":false,"bend":0.26,"twist":-0.44,"offset":1.53,"count":11,"streaks":[[-0.49,0.14]]}],{"turn":48}]],"phones":[["line","milk",[[1.264,0.052,0],[1.2624774566433379,0.12157796219627873,0],[1.257913494513657,0.19098830498731692,0],[1.2503191085954832,0.26006381277770296,0],[1.2397125944296832,0.32863807661886985,0],[1.2261195040379036,0.3965458951028281,0],[1.209572584365512,0.46362367234682755,0],[1.1901116983913382,0.529709812110168,0],[1.1677837290942665,0.5946451070936973,0],[1.1426424665080324,0.65827312248414,0],[1.1147484781363208,0.7204405728192647,0],[1.084168963040344,0.7809976912659883,0],[1.0509775899504172,0.8397985904217959,0],[1.0152543197915351,0.8967016137702705,0],[0.9770852130504996,0.9515696769440493,0],[0.9365622224486683,1.004270597973072,0],[0.8937829714197961,1.0546774157225243,0],[0.8488505189266312,1.102668695753332,0],[0.8018731111828479,1.148128822868361,0],[0.7529639208784359,1.1909482796395543,0],[0.7022407745367772,1.2310239102450091,0],[0.6498258686602322,1.268259168980386,0],[0.5958454753480612,1.3025643528459674,0],[0.5404296380958767,1.3338568176490426,0],[0.48371185850947357,1.3620611771010045,0],[0.42582877468776614,1.3871094844295235,0],[0.3669198320496404,1.4089413960682722,0],[0.30712694739772567,1.4275043170298634,0],[0.2465941670283862,1.4427535276117807,0],[0.18546731971157726,1.4546522911300594,0],[0.12389366537656482,1.463171942421175,0],[0.06202154034985651,1.4682919568989345,0],[7.739767770611272e-17,1.47,0],[-0.062021540349856366,1.4682919568989345,0],[-0.12389366537656465,1.4631719424211753,0],[-0.18546731971157712,1.4546522911300594,0],[-0.24659416702838605,1.4427535276117807,0],[-0.30712694739772556,1.4275043170298634,0],[-0.3669198320496402,1.4089413960682722,0],[-0.42582877468776603,1.3871094844295235,0],[-0.4837118585094734,1.3620611771010045,0],[-0.5404296380958763,1.3338568176490428,0],[-0.5958454753480611,1.3025643528459674,0],[-0.6498258686602322,1.268259168980386,0],[-0.7022407745367769,1.2310239102450093,0],[-0.7529639208784358,1.1909482796395545,0],[-0.8018731111828478,1.1481288228683613,0],[-0.8488505189266313,1.1026686957533318,0],[-0.893782971419796,1.0546774157225245,0],[-0.936562222448668,1.0042705979730722,0],[-0.9770852130504996,0.9515696769440493,0],[-1.0152543197915351,0.8967016137702707,0],[-1.0509775899504172,0.8397985904217959,0],[-1.084168963040344,0.7809976912659885,0],[-1.1147484781363206,0.720440572819265,0],[-1.1426424665080324,0.6582731224841399,0],[-1.1677837290942665,0.5946451070936974,0],[-1.1901116983913382,0.5297098121101684,0],[-1.209572584365512,0.4636236723468276,0],[-1.2261195040379036,0.3965458951028284,0],[-1.2397125944296832,0.32863807661887035,0],[-1.2503191085954832,0.260063812777703,0],[-1.2579134945136567,0.19098830498731723,0],[-1.2624774566433379,0.12157796219627867,0],[-1.264,0.05200000000000017,0]],[0.142],{}],["ball","milk",[-1.213,-0.045,0.03],[[0.288,0.493,0.458]],{}],["disk","accent",[-1.392,-0.045,0.03],[0.341,0.301,0.117],{"yaw":-90,"pitch":90}],["ball","milk",[1.213,-0.045,0.03],[[0.288,0.493,0.458]],{}],["disk","accent",[1.392,-0.045,0.03],[0.341,0.301,0.117],{"yaw":90,"pitch":90}]],"tucked-phones":[["ball","milk",[-1.213,-0.045,0.03],[[0.288,0.493,0.458]],{}],["disk","accent",[-1.392,-0.045,0.03],[0.341,0.301,0.117],{"yaw":-90,"pitch":90}],["ball","milk",[1.213,-0.045,0.03],[[0.288,0.493,0.458]],{}],["disk","accent",[1.392,-0.045,0.03],[0.341,0.301,0.117],{"yaw":90,"pitch":90}]],"tucked-curls":[["lock","hair",[-0.9810000000000001,0.3141262927595265,0.22458853299999992],[[0.27872093313338236,0.27872093313338236,0.27872093313338236],{"axis":38.90751976626385,"scalp":false,"bend":0.39,"twist":1.24,"offset":-5.37,"count":10}],{"turn":0}],["lock","hair",[-0.654,0.41957182139623855,0.517039348],[[0.2579444992900191,0.2579444992900191,0.2579444992900191],{"axis":16.630374622055232,"scalp":false,"bend":0.39,"twist":1.24,"offset":-3.58,"count":10,"streaks":[[-0.32,0.245]]}],{"turn":0}],["lock","hair",[-0.327,0.4943409168345927,0.692509837],[[0.24727348396186416,0.24727348396186416,0.24727348396186416],{"axis":18.597341440571,"scalp":false,"bend":0.39,"twist":1.24,"offset":-1.79,"count":9}],{"turn":0}],["lock","hair",[0.0,0.534,0.751],[[0.28200000000000003,0.28200000000000003,0.28200000000000003],{"axis":43.0,"scalp":false,"bend":0.39,"twist":1.24,"offset":0.0,"count":10}],{"turn":0}],["lock","hair",[0.327,0.5298181931654073,0.692509837],[[0.24727348396186416,0.24727348396186416,0.24727348396186416],{"axis":67.402658559429,"scalp":false,"bend":0.39,"twist":1.24,"offset":1.79,"count":9,"streaks":[[-0.32,0.245]]}],{"turn":0}],["lock","hair",[0.654,0.47306461860376153,0.517039348],[[0.2579444992900191,0.2579444992900191,0.2579444992900191],{"axis":69.36962537794477,"scalp":false,"bend":0.39,"twist":1.24,"offset":3.58,"count":10}],{"turn":0}],["lock","hair",[0.9810000000000001,0.35930569724047356,0.22458853299999992],[[0.27872093313338236,0.27872093313338236,0.27872093313338236],{"axis":47.09248023373615,"scalp":false,"bend":0.39,"twist":1.24,"offset":5.37,"count":10}],{"turn":0}]],"tucked-wave":[["lock","hair",[-0.6,0.56244,0.5929199999999999],[[0.288,0.417,0.273],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":0.0,"count":10}],{"turn":49}],["lock","hair",[-0.189,0.617891709,0.6830695619999999],[[0.288,0.39799999999999996,0.273],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":1.26,"count":10,"streaks":[[-0.34,0.21]]}],{"turn":49}],["lock","hair",[0.22199999999999998,0.615572436,0.679299048],[[0.288,0.379,0.273],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":2.52,"count":10}],{"turn":49}],["lock","hair",[0.6329999999999999,0.555482181,0.5816084579999999],[[0.288,0.36,0.273],{"axis":90,"scalp":false,"bend":0.38,"twist":-0.29,"offset":3.7800000000000002,"count":10,"streaks":[[-0.34,0.21]]}],{"turn":49}]],"tucked-braids":[["lock","hair",[-1.01,0.074,-0.13],[[0.319,0.319,0.319],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":0.0,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0790006207542475,-0.22599999999999998,-0.13],[[0.292,0.292,0.292],{"axis":44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":0.9,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0845623889997058,-0.526,-0.13],[[0.265,0.265,0.265],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":1.8,"count":10,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-1.0215718406609091,-0.826,-0.13],[[0.238,0.238,0.238],{"axis":44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":2.7,"count":9,"streaks":[[0.15,0.243]]}],{"turn":0}],["lock","hair",[-0.9479421953847499,-1.126,-0.13],[[0.21100000000000002,0.21100000000000002,0.21100000000000002],{"axis":-44,"scalp":false,"bend":-0.29,"twist":0.44,"offset":3.6,"count":9,"streaks":[[0.15,0.243]]}],{"turn":0}],["ball","accent",[-0.947,-1.05,0.017],[0.138],{}],["lock","hair",[-0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":0.235,"offset":-0.715,"count":9,"streaks":[[-0.298,0.205]]}],{"turn":-23}],["lock","hair",[1.01,0.074,-0.13],[[0.319,0.319,0.319],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":0.0,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0790006207542475,-0.22599999999999998,-0.13],[[0.292,0.292,0.292],{"axis":-44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":0.9,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0845623889997058,-0.526,-0.13],[[0.265,0.265,0.265],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":1.8,"count":10,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[1.0215718406609091,-0.826,-0.13],[[0.238,0.238,0.238],{"axis":-44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":2.7,"count":9,"streaks":[[-0.15,0.243]]}],{"turn":0}],["lock","hair",[0.9479421953847499,-1.126,-0.13],[[0.21100000000000002,0.21100000000000002,0.21100000000000002],{"axis":44,"scalp":false,"bend":0.29,"twist":-0.44,"offset":3.6,"count":9,"streaks":[[-0.15,0.243]]}],{"turn":0}],["ball","accent",[0.947,-1.05,0.017],[0.138],{}],["lock","hair",[0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":-0.235,"offset":0.715,"count":9}],{"turn":23}]],"tucked-parted":[["lock","hair",[-0.399,0.564,0.615],[[0.798,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":0.235,"offset":-0.715,"count":9,"streaks":[[-0.298,0.205]]}],{"turn":-23}],["lock","hair",[0.669,0.564,0.615],[[0.538,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":-0.235,"offset":0.715,"count":9}],{"turn":23}]],"tucked-bun":[["lock","hair",[-1.038,-0.423,-0.34],[[0.56,0.56,0.56],{"axis":-34,"scalp":false,"bend":0.18,"twist":-1.3,"offset":-0.42,"count":14,"streaks":[[0.21,0.198]]}],{"turn":0}],["lock","hair",[-0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":0.235,"offset":-0.715,"count":9,"streaks":[[-0.298,0.205]]}],{"turn":-23}],["lock","hair",[0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":-0.235,"offset":0.715,"count":9}],{"turn":23}]],"tucked-twins":[["lock","hair",[-1.038,-0.423,-0.34],[[0.466,0.466,0.466],{"axis":-34,"scalp":false,"bend":0.18,"twist":-1.3,"offset":-0.42,"count":13,"streaks":[[0.21,0.198]]}],{"turn":0}],["lock","hair",[-0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":0.235,"offset":-0.715,"count":9,"streaks":[[-0.298,0.205]]}],{"turn":-23}],["lock","hair",[1.038,-0.423,-0.34],[[0.466,0.466,0.466],{"axis":34,"scalp":false,"bend":-0.18,"twist":1.3,"offset":0.42,"count":13,"streaks":[[-0.21,0.198]]}],{"turn":0}],["lock","hair",[0.534,0.564,0.615],[[0.632,0.214,0.348],{"axis":0,"scalp":false,"bend":0.28,"twist":-0.235,"offset":0.715,"count":9}],{"turn":23}]],"beret":[["shell","hat/drill",[[[0.0,0.7208,0.955],[0.2666,0.7087,0.9219],[0.515,0.7033,0.825],[0.7283,0.7031,0.6709],[0.892,0.7058,0.47],[0.9949,0.7088,0.2361],[1.03,0.71,-0.015],[0.9949,0.7088,-0.2661],[0.892,0.7058,-0.5],[0.7283,0.7031,-0.7009],[0.515,0.7033,-0.855],[0.2666,0.7087,-0.9519],[0.0,0.7208,-0.985],[-0.2666,0.7395,-0.9519],[-0.515,0.7628,-0.855],[-0.7283,0.7873,-0.7009],[-0.892,0.809,-0.5],[-0.9949,0.8238,-0.2661],[-1.03,0.8291,-0.015],[-0.9949,0.8238,0.2361],[-0.892,0.809,0.47],[-0.7283,0.7873,0.6709],[-0.515,0.7628,0.825],[-0.2666,0.7395,0.9219]],[[0.0,0.6694,1.14],[0.3093,0.6559,1.1006],[0.5975,0.6512,0.9853],[0.845,0.6533,0.8017],[1.0349,0.6587,0.5625],[1.1543,0.6638,0.2839],[1.195,0.6659,-0.015],[1.1543,0.6638,-0.3139],[1.0349,0.6587,-0.5925],[0.845,0.6533,-0.8317],[0.5975,0.6512,-1.0153],[0.3093,0.6559,-1.1306],[0.0,0.6694,-1.17],[-0.3093,0.6916,-1.1306],[-0.5975,0.7203,-1.0153],[-0.845,0.751,-0.8317],[-1.0349,0.7784,-0.5925],[-1.1543,0.7973,-0.3139],[-1.195,0.8041,-0.015],[-1.1543,0.7973,0.2839],[-1.0349,0.7784,0.5625],[-0.845,0.751,0.8017],[-0.5975,0.7203,0.9853],[-0.3093,0.6916,1.1006]],[[0.0,0.6971,1.179],[0.3217,0.6832,1.1383],[0.6215,0.6789,1.019],[0.8789,0.6818,0.8293],[1.0765,0.6881,0.582],[1.2006,0.6939,0.294],[1.243,0.6962,-0.015],[1.2006,0.6939,-0.324],[1.0765,0.6881,-0.612],[0.8789,0.6818,-0.8593],[0.6215,0.6789,-1.049],[0.3217,0.6832,-1.1683],[0.0,0.6971,-1.209],[-0.3217,0.7204,-1.1683],[-0.6215,0.7508,-1.049],[-0.8789,0.7834,-0.8593],[-1.0765,0.8126,-0.612],[-1.2006,0.8327,-0.324],[-1.243,0.8399,-0.015],[-1.2006,0.8327,0.294],[-1.0765,0.8126,0.582],[-0.8789,0.7834,0.8293],[-0.6215,0.7508,1.019],[-0.3217,0.7204,1.1383]],[[0.0,0.8492,1.166],[0.3194,0.8354,1.1258],[0.617,0.831,1.0078],[0.8726,0.8337,0.8201],[1.0687,0.8398,0.5755],[1.192,0.8455,0.2907],[1.234,0.8478,-0.015],[1.192,0.8455,-0.3207],[1.0687,0.8398,-0.6055],[0.8726,0.8337,-0.8501],[0.617,0.831,-1.0378],[0.3194,0.8354,-1.1558],[0.0,0.8492,-1.196],[-0.3194,0.8723,-1.1558],[-0.617,0.9023,-1.0378],[-0.8726,0.9346,-0.8501],[-1.0687,0.9634,-0.6055],[-1.192,0.9833,-0.3207],[-1.234,0.9904,-0.015],[-1.192,0.9833,0.2907],[-1.0687,0.9634,0.5755],[-0.8726,0.9346,0.8201],[-0.617,0.9023,1.0078],[-0.3194,0.8723,1.1258]],[[0.0,0.9054,1.1],[0.3031,0.8921,1.062],[0.5855,0.8873,0.9506],[0.828,0.889,0.7734],[1.0141,0.894,0.5425],[1.1311,0.8988,0.2736],[1.171,0.9007,-0.015],[1.1311,0.8988,-0.3036],[1.0141,0.894,-0.5725],[0.828,0.889,-0.8034],[0.5855,0.8873,-0.9806],[0.3031,0.8921,-1.092],[0.0,0.9054,-1.13],[-0.3031,0.9271,-1.092],[-0.5855,0.955,-0.9806],[-0.828,0.9848,-0.8034],[-1.0141,1.0113,-0.5725],[-1.1311,1.0295,-0.3036],[-1.171,1.0361,-0.015],[-1.1311,1.0295,0.2736],[-1.0141,1.0113,0.5425],[-0.828,0.9848,0.7734],[-0.5855,0.955,0.9506],[-0.3031,0.9271,1.062]],[[0.0,0.8729,0.959],[0.2614,0.8609,0.9258],[0.505,0.8554,0.8285],[0.7142,0.8551,0.6737],[0.8747,0.8575,0.472],[0.9756,0.8602,0.2371],[1.01,0.8614,-0.015],[0.9756,0.8602,-0.2671],[0.8747,0.8575,-0.502],[0.7142,0.8551,-0.7037],[0.505,0.8554,-0.8585],[0.2614,0.8609,-0.9558],[0.0,0.8729,-0.989],[-0.2614,0.8912,-0.9558],[-0.505,0.9138,-0.8585],[-0.7142,0.9376,-0.7037],[-0.8747,0.9586,-0.502],[-0.9756,0.973,-0.2671],[-1.01,0.9782,-0.015],[-0.9756,0.973,0.2371],[-0.8747,0.9586,0.472],[-0.7142,0.9376,0.6737],[-0.505,0.9138,0.8285],[-0.2614,0.8912,0.9258]]],[],{}],["shell","hat/felt",[[[0.0919,0.8888,0.8806],[0.2602,0.8527,0.8552],[0.4221,0.7921,0.7814],[0.5713,0.7268,0.6778],[0.7021,0.6749,0.5613],[0.8094,0.6419,0.4364],[0.8892,0.621,0.2962],[0.9383,0.6036,0.1339],[0.9549,0.5902,-0.0466],[0.9383,0.5909,-0.2292],[0.8892,0.6157,-0.3961],[0.8094,0.6635,-0.5392],[0.7021,0.7198,-0.6628],[0.5713,0.7663,-0.7749],[0.4221,0.7943,-0.8749],[0.2602,0.8095,-0.9492],[0.0919,0.8254,-0.9786],[-0.0765,0.8555,-0.9532],[-0.2383,0.8992,-0.8794],[-0.3875,0.9391,-0.7758],[-0.5183,0.961,-0.6593],[-0.6256,0.9641,-0.5344],[-0.7054,0.9597,-0.3942],[-0.7545,0.9601,-0.2319],[-0.7711,0.9676,-0.0514],[-0.7545,0.9728,0.1312],[-0.7054,0.9649,0.2981],[-0.6256,0.9425,0.4412],[-0.5183,0.9162,0.5648],[-0.3875,0.8996,0.6769],[-0.2383,0.897,0.7769],[-0.0765,0.8987,0.8512]],[[0.0841,0.8446,1.0792],[0.2905,0.8061,1.052],[0.489,0.7444,0.969],[0.6719,0.6777,0.8477],[0.8322,0.6235,0.7051],[0.9638,0.5883,0.548],[1.0616,0.5666,0.3724],[1.1218,0.5501,0.1731],[1.1421,0.538,-0.0453],[1.1218,0.5389,-0.267],[1.0616,0.5623,-0.4732],[0.9638,0.6082,-0.6533],[0.8322,0.6642,-0.8083],[0.6719,0.7133,-0.9442],[0.489,0.7462,-1.0602],[0.2905,0.7669,-1.1438],[0.0841,0.7871,-1.1772],[-0.1223,0.8202,-1.15],[-0.3208,0.8664,-1.067],[-0.5037,0.9099,-0.9457],[-0.664,0.9367,-0.8031],[-0.7956,0.9445,-0.646],[-0.8934,0.943,-0.4704],[-0.9536,0.9441,-0.2711],[-0.9739,0.9507,-0.0527],[-0.9536,0.9552,0.169],[-0.8934,0.9473,0.3752],[-0.7956,0.9247,0.5553],[-0.664,0.896,0.7103],[-0.5037,0.8743,0.8462],[-0.3208,0.8646,0.9622],[-0.1223,0.8595,1.0458]],[[0.0788,0.8149,1.2068],[0.3123,0.7744,1.1783],[0.5369,0.7119,1.0896],[0.7438,0.6441,0.9569],[0.9252,0.5884,0.7977],[1.074,0.5516,0.6199],[1.1846,0.5291,0.4214],[1.2528,0.5129,0.1982],[1.2758,0.5017,-0.0446],[1.2528,0.5029,-0.2914],[1.1846,0.5255,-0.5227],[1.074,0.5703,-0.7265],[0.9252,0.6261,-0.9019],[0.7438,0.6771,-1.0532],[0.5369,0.7133,-1.1795],[0.3123,0.7379,-1.269],[0.0788,0.7615,-1.3048],[-0.1547,0.7969,-1.2763],[-0.3792,0.8448,-1.1876],[-0.5861,0.8908,-1.0549],[-0.7675,0.9209,-0.8957],[-0.9164,0.932,-0.7179],[-1.027,0.9327,-0.5194],[-1.0951,0.9343,-0.2962],[-1.1181,0.9404,-0.0534],[-1.0951,0.9444,0.1934],[-1.027,0.9363,0.4247],[-0.9164,0.9133,0.6285],[-0.7675,0.8831,0.8039],[-0.5861,0.8579,0.9552],[-0.3792,0.8433,1.0815],[-0.1547,0.8334,1.171]],[[0.0946,0.904,1.2676],[0.3504,0.8556,1.2339],[0.5963,0.7827,1.1374],[0.8229,0.7063,0.998],[1.0216,0.6451,0.8339],[1.1846,0.6045,0.651],[1.3058,0.5775,0.4442],[1.3804,0.5559,0.2091],[1.4056,0.5407,-0.0471],[1.3804,0.5427,-0.305],[1.3058,0.5719,-0.5437],[1.1846,0.6266,-0.7528],[1.0216,0.6913,-0.9346],[0.8229,0.7471,-1.0952],[0.5963,0.785,-1.2319],[0.3504,0.811,-1.3288],[0.0946,0.8386,-1.3656],[-0.1612,0.8809,-1.3319],[-0.4071,0.9364,-1.2354],[-0.6338,0.9867,-1.096],[-0.8324,1.0171,-0.9319],[-0.9955,1.0269,-0.749],[-1.1166,1.0278,-0.5422],[-1.1912,1.0319,-0.3071],[-1.2164,1.041,-0.0509],[-1.1912,1.0451,0.207],[-1.1166,1.0333,0.4457],[-0.9955,1.0047,0.6548],[-0.8324,0.9708,0.8366],[-0.6338,0.9459,0.9972],[-0.4071,0.9341,1.1339],[-0.1612,0.9255,1.2308]],[[0.1204,1.0488,1.2983],[0.383,0.9897,1.2561],[0.6355,0.9045,1.1516],[0.8682,0.8199,1.0098],[1.0721,0.7546,0.848],[1.2395,0.7098,0.6666],[1.3639,0.6749,0.4557],[1.4405,0.6432,0.2113],[1.4664,0.6219,-0.0537],[1.4405,0.627,-0.3145],[1.3639,0.6685,-0.5501],[1.2395,0.7382,-0.7554],[1.0721,0.813,-0.9394],[0.8682,0.8712,-1.1096],[0.6355,0.9072,-1.2582],[0.383,0.9334,-1.3618],[0.1204,0.9663,-1.3963],[-0.1422,1.0176,-1.3541],[-0.3947,1.0806,-1.2496],[-0.6274,1.1319,-1.1078],[-0.8313,1.158,-0.946],[-0.9987,1.1636,-0.7646],[-1.1231,1.1653,-0.5537],[-1.1997,1.1748,-0.3093],[-1.2256,1.1883,-0.0443],[-1.1997,1.191,0.2165],[-1.1231,1.1717,0.4521],[-0.9987,1.1353,0.6574],[-0.8313,1.0996,0.8414],[-0.6274,1.0807,1.0116],[-0.3947,1.0779,1.1602],[-0.1422,1.0739,1.2638]],[[0.0615,1.191,1.1896],[0.318,1.1435,1.1498],[0.5646,1.084,1.0606],[0.7919,1.0305,0.9392],[0.9912,0.9913,0.794],[1.1546,0.9627,0.6219],[1.2761,0.9375,0.4179],[1.351,0.9154,0.1857],[1.3762,0.9063,-0.0586],[1.351,0.9222,-0.2943],[1.2761,0.9658,-0.5085],[1.1546,1.0255,-0.7011],[0.9912,1.0826,-0.8784],[0.7919,1.1244,-1.041],[0.5646,1.1521,-1.1763],[0.318,1.1773,-1.2637],[0.0615,1.2092,-1.2876],[-0.195,1.251,-1.2478],[-0.4416,1.2941,-1.1586],[-0.6689,1.3233,-1.0372],[-0.8681,1.3337,-0.892],[-1.0316,1.3335,-0.7199],[-1.1531,1.3343,-0.5159],[-1.2279,1.3401,-0.2837],[-1.2531,1.3435,-0.0394],[-1.2279,1.3333,0.1963],[-1.1531,1.306,0.4105],[-1.0316,1.2707,0.6031],[-0.8681,1.2424,0.7804],[-0.6689,1.2294,0.943],[-0.4416,1.2261,1.0783],[-0.195,1.2172,1.1657]],[[-0.0006,1.3416,0.9802],[0.2013,1.3154,0.9493],[0.3954,1.287,0.8814],[0.5744,1.2652,0.7857],[0.7312,1.2513,0.6646],[0.8599,1.2413,0.516],[0.9556,1.2318,0.3399],[1.0145,1.2258,0.1439],[1.0344,1.2312,-0.0579],[1.0145,1.2541,-0.2518],[0.9556,1.2924,-0.4311],[0.8599,1.336,-0.5965],[0.7312,1.3733,-0.75],[0.5744,1.3993,-0.8871],[0.3954,1.4177,-0.9959],[0.2013,1.4358,-1.0621],[-0.0006,1.4569,-1.0782],[-0.2026,1.4796,-1.0473],[-0.3967,1.4978,-0.9794],[-0.5757,1.5044,-0.8837],[-0.7325,1.5003,-0.7626],[-0.8612,1.4924,-0.614],[-0.9569,1.4866,-0.4379],[-1.0158,1.4825,-0.2419],[-1.0356,1.4735,-0.0401],[-1.0158,1.4541,0.1538],[-0.9569,1.426,0.3331],[-0.8612,1.3976,0.4985],[-0.7325,1.3783,0.652],[-0.5757,1.3703,0.7891],[-0.3967,1.3671,0.8979],[-0.2026,1.3591,0.9641]],[[-0.0359,1.4582,0.6205],[0.1001,1.444,0.6004],[0.2309,1.4302,0.5574],[0.3515,1.421,0.4963],[0.4572,1.4161,0.4176],[0.5439,1.4124,0.3197],[0.6084,1.4086,0.2035],[0.648,1.4078,0.0752],[0.6614,1.4154,-0.0555],[0.648,1.4345,-0.1804],[0.6084,1.4624,-0.2965],[0.5439,1.4917,-0.4049],[0.4572,1.5152,-0.5064],[0.3515,1.531,-0.5968],[0.2309,1.5423,-0.6674],[0.1001,1.5538,-0.7092],[-0.0359,1.5664,-0.7185],[-0.172,1.5782,-0.6984],[-0.3028,1.5854,-0.6554],[-0.4234,1.5845,-0.5943],[-0.529,1.5776,-0.5156],[-0.6158,1.5695,-0.4177],[-0.6802,1.5633,-0.3015],[-0.7199,1.5575,-0.1732],[-0.7333,1.5475,-0.0425],[-0.7199,1.5308,0.0824],[-0.6802,1.5095,0.1985],[-0.6158,1.4902,0.3069],[-0.529,1.4785,0.4084],[-0.4234,1.4745,0.4988],[-0.3028,1.4732,0.5694],[-0.172,1.4684,0.6112]],[[-0.0502,1.5316,0.2699],[0.0103,1.5227,0.2581],[0.0684,1.5136,0.2364],[0.122,1.5074,0.208],[0.169,1.5034,0.1719],[0.2076,1.4991,0.1259],[0.2362,1.494,0.0699],[0.2539,1.4908,0.0077],[0.2598,1.4941,-0.0543],[0.2539,1.5061,-0.1116],[0.2362,1.5245,-0.1638],[0.2076,1.5433,-0.2135],[0.169,1.5573,-0.2624],[0.122,1.5654,-0.308],[0.0684,1.5708,-0.3443],[0.0103,1.577,-0.3649],[-0.0502,1.5845,-0.3679],[-0.1107,1.5915,-0.3561],[-0.1689,1.5954,-0.3344],[-0.2225,1.5937,-0.306],[-0.2694,1.5884,-0.2699],[-0.308,1.5833,-0.2239],[-0.3366,1.5806,-0.1679],[-0.3543,1.5785,-0.1057],[-0.3602,1.5733,-0.0437],[-0.3543,1.5631,0.0136],[-0.3366,1.55,0.0658],[-0.308,1.5391,0.1155],[-0.2694,1.5345,0.1644],[-0.2225,1.5356,0.21],[-0.1689,1.5381,0.2463],[-0.1107,1.5372,0.2669]],[[-0.0527,1.5595,0.0717],[-0.0312,1.5519,0.064],[-0.0105,1.5434,0.0539],[0.0086,1.5369,0.0438],[0.0253,1.5317,0.0321],[0.0391,1.5255,0.016],[0.0493,1.5179,-0.0058],[0.0556,1.5117,-0.0307],[0.0577,1.5113,-0.0541],[0.0556,1.5191,-0.0729],[0.0493,1.5328,-0.0883],[0.0391,1.5468,-0.104],[0.0253,1.5565,-0.123],[0.0086,1.561,-0.1437],[-0.0105,1.5633,-0.1613],[-0.0312,1.5671,-0.1705],[-0.0527,1.5727,-0.1697],[-0.0743,1.5786,-0.162],[-0.095,1.582,-0.1519],[-0.1141,1.581,-0.1418],[-0.1308,1.5774,-0.1301],[-0.1445,1.5747,-0.114],[-0.1547,1.5748,-0.0922],[-0.161,1.576,-0.0673],[-0.1631,1.5745,-0.0439],[-0.161,1.5685,-0.0251],[-0.1547,1.5599,-0.0097],[-0.1445,1.5533,0.006],[-0.1308,1.5525,0.025],[-0.1141,1.5569,0.0457],[-0.095,1.5621,0.0633],[-0.0743,1.5633,0.0725]],[[-0.0438,1.5428,-0.0287],[-0.0413,1.5342,-0.0355],[-0.0388,1.5239,-0.0407],[-0.0366,1.5154,-0.0417],[-0.0347,1.5082,-0.0402],[-0.0331,1.4997,-0.0404],[-0.0319,1.4891,-0.0447],[-0.0311,1.4797,-0.051],[-0.0309,1.4766,-0.0549],[-0.0311,1.4829,-0.0535],[-0.0319,1.4962,-0.0488],[-0.0331,1.5104,-0.0461],[-0.0347,1.5197,-0.0495],[-0.0366,1.523,-0.0586],[-0.0388,1.5238,-0.0681],[-0.0413,1.5265,-0.0723],[-0.0438,1.5319,-0.0693],[-0.0463,1.5385,-0.0625],[-0.0487,1.5429,-0.0573],[-0.0509,1.5426,-0.0563],[-0.0529,1.5393,-0.0578],[-0.0545,1.5374,-0.0576],[-0.0557,1.5391,-0.0533],[-0.0564,1.5427,-0.047],[-0.0566,1.5437,-0.0431],[-0.0564,1.5395,-0.0445],[-0.0557,1.5321,-0.0492],[-0.0545,1.5267,-0.0519],[-0.0529,1.5279,-0.0485],[-0.0509,1.535,-0.0394],[-0.0487,1.543,-0.0299],[-0.0463,1.5462,-0.0257]]],[],{}],["line","hat/felt",[[-0.078,1.4669120000000002,-0.049],[-0.071,1.5738320000000001,-0.049],[-0.019,1.641944,-0.04]],[0.051],{"smooth":true}]],"beanie":[["ball","hat/wool",[0,0.824,-0.078],[[1.171,0.896,1.103]],{}],["disk","band/rib",[0,0.691,-0.033],[1.228,0.432,0.168],{"pitch":0}],["ball","sun/wool",[0,1.652,-0.121],[0.184],{}]],"cap":[["ball","hat/drill",[0,0.721,-0.035],[[1.194,0.832,1.158]],{}],["ball","hat/drill",[0,0.574,0.827],[[1.163,0.143,0.807]],{"pitch":6}],["ball","milk/drill",[0,1.552,-0.036],[0.103],{}],["ball","milk/drill",[0,1.021,1.023],[[0.187,0.188,0.067]],{"pitch":-19}]],"wide-beanie":[["ball","hat/wool",[0,1.055,-0.078],[[1.311,0.665,1.1842]],{}],["disk","band/rib",[0,0.7792,-0.033],[1.3679999999999999,0.432,0.168],{"pitch":0}],["ball","sun/wool",[0,1.652,-0.121],[0.184],{}]],"wide-cap":[["ball","hat/drill",[0,0.9478,-0.035],[[1.334,0.6836,1.2489999999999999]],{}],["ball","hat/drill",[0,0.714,0.827],[[1.303,0.143,0.807]],{"pitch":6}],["ball","milk/drill",[0,1.622,-0.036],[0.103],{}],["ball","milk/drill",[0,1.2029999999999998,1.107],[[0.187,0.188,0.067]],{"pitch":-19}]],"bright-open":[["ball","eye",[-0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}],["ball","iris",[-0.432,-0.1,0.959194988961075],[[0.073,0.103,0.04]],{}],["ball","eye",[-0.432,-0.045,0.975194988961075],[[0.052,0.083,0.032]],{}],["ball","milk",[-0.456,-0.007000000000000006,1.002194988961075],[0.017],{}],["ball","eye",[0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}],["ball","iris",[0.432,-0.1,0.959194988961075],[[0.073,0.103,0.04]],{}],["ball","eye",[0.432,-0.045,0.975194988961075],[[0.052,0.083,0.032]],{}],["ball","milk",[0.408,-0.007000000000000006,1.002194988961075],[0.017],{}]],"bright-wink":[["line","eye",[[-0.541,-0.10900000000000001,0.8872890443575493],[-0.432,-0.04,0.9399453898755318],[-0.323,-0.10900000000000001,0.9788178077682272]],[0.036],{"smooth":true}],["ball","eye",[0.432,-0.066,0.922194988961075],[[0.081,0.136,0.065]],{}],["ball","iris",[0.432,-0.1,0.959194988961075],[[0.073,0.103,0.04]],{}],["ball","eye",[0.432,-0.045,0.975194988961075],[[0.052,0.083,0.032]],{}],["ball","milk",[0.408,-0.007000000000000006,1.002194988961075],[0.017],{}]],"long-airy":[["lock","hair",[-0.711,0.657152,0.6069351460000001],[[0.278,0.566152,0.315],{"axis":90,"scalp":false,"bend":0.19908,"twist":0.117,"offset":0.0,"count":10}],{"turn":19}],["lock","hair",[-0.37,0.79084,0.7447994],[[0.184,0.47884,0.315],{"axis":90,"scalp":false,"bend":0.10360000000000001,"twist":0.18431767878463173,"offset":0.92,"count":9,"streaks":[[-0.16,0.224]]}],{"turn":14}],["lock","hair",[-0.067,0.731944,0.794321114],[[0.175,0.578944,0.315],{"axis":90,"scalp":false,"bend":0.018760000000000002,"twist":0.18974379414605455,"offset":1.84,"count":8}],{"turn":-8}],["lock","hair",[0.214,0.752948,0.7788722960000001],[[0.159,0.537948,0.315],{"axis":90,"scalp":false,"bend":-0.05992000000000001,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":8}],{"turn":-14}],["lock","hair",[0.55,0.7641,0.682865],[[0.197,0.4811000000000001,0.315],{"axis":90,"scalp":false,"bend":-0.15400000000000003,"twist":0.056455800375365746,"offset":3.68,"count":9}],{"turn":-19}],["lock","hair",[0.78,0.6359600000000001,0.5684584],[[0.229,0.57796,0.315],{"axis":90,"scalp":false,"bend":-0.21840000000000004,"twist":0.04028605802694893,"offset":4.6000000000000005,"count":9}],{"turn":-18}]],"long-straight":[["lock","hair",[-0.8400000000000001,0.6919464368573838,0.5321056],[[0.209,0.5138135631426161,0.315],{"axis":90,"scalp":false,"bend":0.23520000000000005,"twist":0.117,"offset":0.0,"count":9}],{"turn":6}],["lock","hair",[-0.56,0.7334420434398043,0.6787136],[[0.209,0.5103979565601956,0.315],{"axis":90,"scalp":false,"bend":0.15680000000000002,"twist":0.18431767878463173,"offset":0.92,"count":9,"streaks":[[-0.16,0.224]]}],{"turn":4}],["lock","hair",[-0.28,0.7290800900407945,0.7666784],[[0.209,0.5528399099592053,0.315],{"axis":90,"scalp":false,"bend":0.07840000000000001,"twist":0.18974379414605455,"offset":1.84,"count":9}],{"turn":2}],["lock","hair",[0.0,0.772,0.796],[[0.209,0.548,0.315],{"axis":90,"scalp":false,"bend":-0.0,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":9}],{"turn":0}],["lock","hair",[0.28,0.7290800900407945,0.7666784],[[0.209,0.5528399099592053,0.315],{"axis":90,"scalp":false,"bend":-0.07840000000000001,"twist":0.056455800375365746,"offset":3.68,"count":9}],{"turn":-2}],["lock","hair",[0.56,0.7334420434398043,0.6787136],[[0.209,0.5103979565601956,0.315],{"axis":90,"scalp":false,"bend":-0.15680000000000002,"twist":0.04028605802694893,"offset":4.6000000000000005,"count":9}],{"turn":-4}],["lock","hair",[0.8400000000000001,0.6919464368573838,0.5321056],[[0.209,0.5138135631426161,0.315],{"axis":90,"scalp":false,"bend":-0.23520000000000005,"twist":0.09464676014408593,"offset":5.5200000000000005,"count":9}],{"turn":-6}]],"long-parted":[["lock","hair",[-0.402,0.782664,0.735560104],[[0.28,0.482664,0.315],{"axis":90,"scalp":false,"bend":0.11256000000000002,"twist":0.117,"offset":0.0,"count":10}],{"turn":36}],["lock","hair",[-0.799,0.652168,0.557238026],[[0.267,0.559168,0.315],{"axis":90,"scalp":false,"bend":0.22372000000000003,"twist":0.18431767878463173,"offset":0.92,"count":10,"streaks":[[-0.16,0.224]]}],{"turn":26}],["lock","hair",[0.402,0.782664,0.735560104],[[0.28,0.482664,0.315],{"axis":90,"scalp":false,"bend":-0.11256000000000002,"twist":0.18974379414605455,"offset":1.84,"count":10}],{"turn":-36}],["lock","hair",[0.799,0.652168,0.557238026],[[0.267,0.559168,0.315],{"axis":90,"scalp":false,"bend":-0.22372000000000003,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":10}],{"turn":-26}]],"short-airy":[["lock","hair",[-0.711,0.44165200000000004,0.6069351460000001],[[0.278,0.350652,0.272],{"axis":90,"scalp":false,"bend":0.19908,"twist":0.117,"offset":0.0,"count":10}],{"turn":14.25}],["lock","hair",[-0.37,0.57534,0.7447994],[[0.184,0.26333999999999996,0.272],{"axis":90,"scalp":false,"bend":0.10360000000000001,"twist":0.18431767878463173,"offset":0.92,"count":9,"streaks":[[-0.16,0.224]]}],{"turn":10.5}],["lock","hair",[-0.067,0.516444,0.794321114],[[0.175,0.363444,0.272],{"axis":90,"scalp":false,"bend":0.018760000000000002,"twist":0.18974379414605455,"offset":1.84,"count":8}],{"turn":-6.0}],["lock","hair",[0.214,0.537448,0.7788722960000001],[[0.159,0.322448,0.272],{"axis":90,"scalp":false,"bend":-0.05992000000000001,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":8}],{"turn":-10.5}],["lock","hair",[0.55,0.5486,0.682865],[[0.197,0.26560000000000006,0.272],{"axis":90,"scalp":false,"bend":-0.15400000000000003,"twist":0.056455800375365746,"offset":3.68,"count":9}],{"turn":-14.25}],["lock","hair",[0.78,0.42046,0.5684584],[[0.229,0.36246,0.272],{"axis":90,"scalp":false,"bend":-0.21840000000000004,"twist":0.04028605802694893,"offset":4.6000000000000005,"count":9}],{"turn":-13.5}]],"short-straight":[["lock","hair",[-0.8400000000000001,0.47644643685738386,0.5321056],[[0.209,0.2983135631426161,0.272],{"axis":90,"scalp":false,"bend":0.23520000000000005,"twist":0.117,"offset":0.0,"count":9}],{"turn":4.5}],["lock","hair",[-0.56,0.5179420434398043,0.6787136],[[0.209,0.2948979565601956,0.272],{"axis":90,"scalp":false,"bend":0.15680000000000002,"twist":0.18431767878463173,"offset":0.92,"count":9,"streaks":[[-0.16,0.224]]}],{"turn":3.0}],["lock","hair",[-0.28,0.5135800900407946,0.7666784],[[0.209,0.3373399099592053,0.272],{"axis":90,"scalp":false,"bend":0.07840000000000001,"twist":0.18974379414605455,"offset":1.84,"count":9}],{"turn":1.5}],["lock","hair",[0.0,0.5565,0.796],[[0.209,0.3325,0.272],{"axis":90,"scalp":false,"bend":-0.0,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":9}],{"turn":0.0}],["lock","hair",[0.28,0.5135800900407946,0.7666784],[[0.209,0.3373399099592053,0.272],{"axis":90,"scalp":false,"bend":-0.07840000000000001,"twist":0.056455800375365746,"offset":3.68,"count":9}],{"turn":-1.5}],["lock","hair",[0.56,0.5179420434398043,0.6787136],[[0.209,0.2948979565601956,0.272],{"axis":90,"scalp":false,"bend":-0.15680000000000002,"twist":0.04028605802694893,"offset":4.6000000000000005,"count":9}],{"turn":-3.0}],["lock","hair",[0.8400000000000001,0.47644643685738386,0.5321056],[[0.209,0.2983135631426161,0.272],{"axis":90,"scalp":false,"bend":-0.23520000000000005,"twist":0.09464676014408593,"offset":5.5200000000000005,"count":9}],{"turn":-4.5}]],"short-parted":[["lock","hair",[-0.402,0.567164,0.735560104],[[0.28,0.26716399999999996,0.272],{"axis":90,"scalp":false,"bend":0.11256000000000002,"twist":0.117,"offset":0.0,"count":10}],{"turn":27.0}],["lock","hair",[-0.799,0.43666800000000006,0.557238026],[[0.267,0.34366800000000003,0.272],{"axis":90,"scalp":false,"bend":0.22372000000000003,"twist":0.18431767878463173,"offset":0.92,"count":10,"streaks":[[-0.16,0.224]]}],{"turn":19.5}],["lock","hair",[0.402,0.567164,0.735560104],[[0.28,0.26716399999999996,0.272],{"axis":90,"scalp":false,"bend":-0.11256000000000002,"twist":0.18974379414605455,"offset":1.84,"count":10}],{"turn":-27.0}],["lock","hair",[0.799,0.43666800000000006,0.557238026],[[0.267,0.34366800000000003,0.272],{"axis":90,"scalp":false,"bend":-0.22372000000000003,"twist":0.1282896006447894,"offset":2.7600000000000002,"count":10}],{"turn":-19.5}]],"undercolor":[["lock","lining",[-0.821,-0.174,0.088],[[0.383,0.786,0.153],{"axis":90,"scalp":false,"bend":-0.14,"twist":0.2,"offset":-0.73,"count":11,"curl":0.16}],{"turn":-2}],["lock","lining",[-0.888,-0.143,0.14],[[0.221,0.803,0.168],{"axis":90,"scalp":false,"bend":-0.17,"twist":0.18,"offset":-0.32,"count":9,"curl":0.321}],{"turn":0}],["lock","lining",[-0.923,-0.155,0.257],[[0.126,0.761,0.157],{"axis":90,"scalp":false,"bend":-0.19,"twist":0.34,"offset":-0.42,"count":8,"curl":0.243}],{"turn":0}],["lock","lining",[0.821,-0.174,0.088],[[0.383,0.786,0.153],{"axis":90,"scalp":false,"bend":0.14,"twist":-0.2,"offset":0.73,"count":11,"curl":-0.16}],{"turn":2}],["lock","lining",[0.888,-0.143,0.14],[[0.221,0.803,0.168],{"axis":90,"scalp":false,"bend":0.17,"twist":-0.18,"offset":0.32,"count":9,"curl":-0.321}],{"turn":0}],["lock","lining",[0.923,-0.155,0.257],[[0.126,0.761,0.157],{"axis":90,"scalp":false,"bend":0.19,"twist":-0.34,"offset":0.42,"count":8,"curl":-0.243}],{"turn":0}]]});

export function avatarPixels(seed, {size=384, antialias, ...overrides}={}) {
  return renderPortrait(avatarScene(seed, overrides),size,antialias);
}

export function avatarURL(seed, {size=128, antialias, ...overrides}={}) {
  const pixels = avatarPixels(seed, {size,antialias,...overrides});
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.getContext("2d").putImageData(new ImageData(pixels,size,size),0,0);
  return canvas.toDataURL("image/png");
}
