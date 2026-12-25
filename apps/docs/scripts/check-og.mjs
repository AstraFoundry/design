#!/usr/bin/env node
// Pure-Node CI verification script run during `pnpm check`.
// Enforces all 8 automated OG image and OG Info quality gates from
// docs/ryugi/specs/2026-12-25-sunbeam-og-design.md with zero npm dependencies.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const scriptsDir = fileURLToPath(new URL("./", import.meta.url));
const docsRoot = fileURLToPath(new URL("../", import.meta.url));
const ogRoot = join(docsRoot, "public", "og");
const contentRoot = join(docsRoot, "content", "docs");
const fontsDir = join(scriptsDir, "og-fonts");
const specimensDir = join(scriptsDir, "og_specimens");
const buildOgPath = join(scriptsDir, "build-og.py");

const MIN_BYTES = 15_360; // 15 KB
const MAX_BYTES = 225_280; // 220 KB
const EXPECTED_WIDTH = 1200;
const EXPECTED_HEIGHT = 630;

const REQUIRED_FONTS = [
  "fraunces-400.woff2",
  "ibm-plex-sans-400.woff2",
  "ibm-plex-sans-500.woff2",
  "jetbrains-mono-400.woff2",
];

const BANNED_GENERATOR_PATTERNS = [
  { label: 'import-code pill ("import {")', re: /import\s*\{/ },
  { label: 'telemetry bar ("living-ascii · 16fps")', re: /living-ascii\s*·\s*16fps/i },
  { label: 'count stat ("5,964")', re: /5,964/ },
  { label: 'version badge ("v0.3.0")', re: /\bv0\.3\.0\b/i },
];

const COUNT_STAT_RE =
  /\b\d[\d,]*\+?\s*(icons?|components?|categories|foundations?|pages|avatars?|个图标|个分类|个组件|个基础)/i;
const VERSION_BADGE_RE = /\bv\d+\.\d+(?:\.\d+)?\b/i;
const EN_BUZZWORD_RE =
  /\b(modern|beautiful|seamless|next-gen|blazing-fast|effortless|all-in-one|elevate)\b/i;
const ZH_BUZZWORD_RE = /(优雅|极致|一站式|全方位)/;
const ZH_ENGLISH_SLOP_RE = /\b(vendored|sheet|spring|focus)\b/i;
const ALT_BOILERPLATE_RE =
  /^(image of|og image for|preview of|screenshot of|open graph|这是|一张|该图)/i;

const problems = [];
const fail = (gate, msg) => problems.push(`[Gate ${gate}] ${msg}`);

/** List sorted `.mdx` base slugs (excluding `.en.mdx`) in a docs section. */
function slugsIn(dir) {
  return readdirSync(join(contentRoot, dir))
    .filter((f) => f.endsWith(".mdx") && !f.endsWith(".en.mdx"))
    .map((f) => f.slice(0, -4))
    .sort();
}

/** Recursively list all files under a directory as posix-relative paths. */
function walkFiles(dir, base = dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, base));
    } else if (entry.isFile()) {
      out.push(relative(base, full).replaceAll("\\", "/"));
    }
  }
  return out.sort();
}

/**
 * Inspect JPEG SOI/EOI markers, SOF0/SOF1/SOF2 dimensions, and SOS scan payload.
 */
function inspectJpeg(buf) {
  if (buf.length < 16) return { validSoi: false, validEoi: false };
  const validSoi = buf[0] === 0xff && buf[1] === 0xd8;
  const validEoi = buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9;
  if (!validSoi) return { validSoi, validEoi };

  let width = null;
  let height = null;
  let sosDataOffset = null;
  let i = 2;

  while (i < buf.length - 4) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    // Skip any 0xFF fill bytes before the marker code
    while (i < buf.length - 1 && buf[i + 1] === 0xff) i += 1;
    if (i >= buf.length - 1) break;

    const marker = buf[i + 1];
    // Standalone markers without a length field
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    if (i + 3 >= buf.length) break;
    const len = buf.readUInt16BE(i + 2);
    if (len < 2) break;

    if ((marker === 0xc0 || marker === 0xc1 || marker === 0xc2) && i + 8 < buf.length) {
      height = buf.readUInt16BE(i + 5);
      width = buf.readUInt16BE(i + 7);
    } else if (marker === 0xda) {
      sosDataOffset = i + 2 + len;
      break;
    }
    i += 2 + len;
  }

  let scanBytes = 0;
  let uniqueScanByteValues = 0;
  if (sosDataOffset !== null && sosDataOffset < buf.length - 2) {
    const end = buf.length - 2;
    scanBytes = end - sosDataOffset;
    const seen = new Uint8Array(256);
    for (let j = sosDataOffset; j < end; j += 1) {
      seen[buf[j]] = 1;
    }
    for (let b = 0; b < 256; b += 1) {
      uniqueScanByteValues += seen[b];
    }
  }

  return { validSoi, validEoi, width, height, scanBytes, uniqueScanByteValues };
}

/** Extract a top-level `{ ... }` block following a key like `zh:` or `en:`. */
function extractBraceBlock(source, keyRegex) {
  const match = keyRegex.exec(source);
  if (!match) return null;
  const openIdx = source.indexOf("{", match.index + match[0].length - 1);
  if (openIdx === -1) return null;

  let depth = 0;
  let inQuote = null;
  for (let i = openIdx; i < source.length; i += 1) {
    const ch = source[i];
    if (inQuote) {
      if (ch === "\\") {
        i += 1;
        continue;
      }
      if (ch === inQuote) inQuote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inQuote = ch;
    } else if (ch === "{") {
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openIdx + 1, i);
      }
    }
  }
  return null;
}

/** Parse flat `key: "string"` properties inside a TS object block. */
function parseStringFields(block) {
  const map = new Map();
  const re =
    /(?:^|[,\n{]\s*)(?:"([^"]+)"|'([^']+)'|([A-Za-z_$][\w$-]*))\s*:\s*"((?:\\.|[^"\\])*)"/g;
  for (const m of block.matchAll(re)) {
    const key = m[1] ?? m[2] ?? m[3];
    const val = JSON.parse(`"${m[4]}"`);
    map.set(key, val);
  }
  return map;
}

/** Parse `OG_IMAGE_ALT` from `apps/docs/lib/og-meta.ts`. */
function parseOgImageAltMap(tsSource) {
  const rootBlock = extractBraceBlock(tsSource, /export\s+const\s+OG_IMAGE_ALT\s*=\s*\{/);
  if (!rootBlock) return null;

  const result = new Map();
  const entryRe = /(?:"([^"]+)"|([A-Za-z_$][\w$-]*))\s*:\s*\{([^}]+)\}/g;
  for (const m of rootBlock.matchAll(entryRe)) {
    const key = m[1] ?? m[2];
    const langs = parseStringFields(m[3]);
    result.set(key, {
      zh: langs.get("zh") ?? "",
      en: langs.get("en") ?? "",
    });
  }
  return result;
}

/** Parse YAML frontmatter fields from an MDX file (pure Node). */
function parseMdxFrontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  if (!m) return null;

  const lines = m[1].split(/\r?\n/);
  const data = {};
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].trim();

    if (val === ">" || val === "|" || val === ">-" || val === "|-") {
      const chunks = [];
      while (i + 1 < lines.length && /^\s+/.test(lines[i + 1])) {
        i += 1;
        chunks.push(lines[i].trim());
      }
      data[key] = chunks.join(" ");
      continue;
    }

    if (val.startsWith('"') && val.endsWith('"') && val.length >= 2) {
      data[key] = JSON.parse(val);
    } else if (val.startsWith("'") && val.endsWith("'") && val.length >= 2) {
      data[key] = val.slice(1, -1).replaceAll("''", "'");
    } else {
      data[key] = val;
    }
  }
  return data;
}

/** Approximate CJK-em width (1 CJK char = 1.0, 1 Latin/ASCII char = 0.55). */
function cjkEmWidth(str) {
  let em = 0;
  for (const ch of str) {
    if (/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/.test(ch)) {
      em += 1.0;
    } else {
      em += 0.55;
    }
  }
  return em;
}

/** Parse Python builder dict mappings (`"slug": builder_fn`) from a module. */
function parsePythonBuilderDict(source, dictName) {
  const re = new RegExp(`${dictName}\\s*(?::[^=]+)?=\\s*\\{([\\s\\S]*?)\\n\\}`, "m");
  const m = re.exec(source);
  if (!m) return null;
  const entries = new Map();
  for (const pair of m[1].matchAll(/["']([^"']+)["']\s*:\s*([A-Za-z_]\w*)/g)) {
    entries.set(pair[1], pair[2]);
  }
  return entries;
}

// ============================================================================
// Route Discovery
// ============================================================================
const foundationSlugs = slugsIn("foundations");
const componentSlugs = slugsIn("components");

const routeKeys = [
  "home",
  "icons",
  "avatars",
  "docs/index",
  ...foundationSlugs.map((s) => `docs/foundations/${s}`),
  ...componentSlugs.map((s) => `docs/components/${s}`),
];

const expectedImages = [];
for (const lang of ["zh", "en"]) {
  for (const key of routeKeys) {
    expectedImages.push(`${lang}/${key}.jpg`);
  }
}
const expectedSet = new Set(expectedImages);

// ============================================================================
// Gates 1, 2, 3: Dimensions, Format, File Size Budget, Non-Blank / Non-Clone
// ============================================================================
let minBytes = Infinity;
let maxBytes = 0;
let totalBytes = 0;
const componentHashesByLang = { zh: new Map(), en: new Map() };

for (const rel of expectedImages) {
  const full = join(ogRoot, rel);
  if (!existsSync(full)) {
    fail(1, `missing OG image: public/og/${rel}`);
    continue;
  }

  const buf = readFileSync(full);
  const bytes = buf.length;
  minBytes = Math.min(minBytes, bytes);
  maxBytes = Math.max(maxBytes, bytes);
  totalBytes += bytes;

  const jpg = inspectJpeg(buf);
  if (!jpg.validSoi || !jpg.validEoi) {
    fail(
      1,
      `invalid JPEG markers for public/og/${rel} (SOI=${jpg.validSoi}, EOI=${jpg.validEoi})`,
    );
  }
  if (jpg.width !== EXPECTED_WIDTH || jpg.height !== EXPECTED_HEIGHT) {
    fail(
      1,
      `invalid OG dimensions for public/og/${rel}: ${
        jpg.width && jpg.height ? `${jpg.width}x${jpg.height}` : "unreadable SOF"
      } (expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT})`,
    );
  }

  if (bytes < MIN_BYTES || bytes > MAX_BYTES) {
    fail(
      2,
      `file size out of budget for public/og/${rel}: ${(bytes / 1024).toFixed(1)} KB (required 15.0–220.0 KB)`,
    );
  }

  if (jpg.scanBytes < 8_000 || jpg.uniqueScanByteValues < 200) {
    fail(
      3,
      `degenerate/blank JPEG entropy for public/og/${rel} (scanBytes=${jpg.scanBytes}, uniqueBytes=${jpg.uniqueScanByteValues})`,
    );
  }

  const compMatch = /^(zh|en)\/docs\/components\/([^/]+)\.jpg$/.exec(rel);
  if (compMatch) {
    const [, lang, slug] = compMatch;
    const digest = createHash("sha256").update(buf).digest("hex");
    const prev = componentHashesByLang[lang].get(digest);
    if (prev) {
      fail(
        3,
        `byte-identical component OG images in ${lang}: ${prev} and ${slug}`,
      );
    } else {
      componentHashesByLang[lang].set(digest, slug);
    }
  }
}

// Optional fast Pillow visual check (pixel variance, edge separation, specimen perceptual hash)
let pillowChecked = false;
{
  const pyCheck = `
import json, pathlib, sys
from PIL import Image, ImageStat

og_root = pathlib.Path(sys.argv[1])
expected = json.loads(sys.argv[2])
comp_slugs = json.loads(sys.argv[3])
errors = []

for rel in expected:
    p = og_root / rel
    if not p.exists():
        continue
    im = Image.open(p).convert("RGB")
    std = ImageStat.Stat(im.convert("L")).stddev[0]
    if std < 5.0:
        errors.append(f"low luminance variance ({std:.2f}) on public/og/{rel}")
    w, h = im.size
    edges = [
        im.crop((0, 0, w, 2)),
        im.crop((0, h - 2, w, h)),
        im.crop((0, 0, 2, h)),
        im.crop((w - 2, 0, w, h)),
    ]
    means = [ImageStat.Stat(e).mean for e in edges]
    all_pure_white = all(all(c >= 254.5 for c in m) for m in means)
    all_pure_black = all(all(c <= 0.5 for c in m) for m in means)
    if all_pure_white:
        errors.append(f"pure #FFFFFF edge melt on public/og/{rel}")
    if all_pure_black:
        errors.append(f"pure #000000 edge melt on public/og/{rel}")

def specimen_dhash(path):
    im = Image.open(path).convert("L").crop((480, 0, 1200, 630))
    im = im.resize((17, 16), Image.Resampling.BILINEAR)
    px = im.tobytes()
    bits = 0
    for y in range(16):
        row = y * 17
        for x in range(16):
            bits = (bits << 1) | (1 if px[row + x] > px[row + x + 1] else 0)
    return bits

for lang in ("zh", "en"):
    hashes = []
    for slug in comp_slugs:
        p = og_root / lang / "docs" / "components" / f"{slug}.jpg"
        if p.exists():
            hashes.append((slug, specimen_dhash(p)))
    for i in range(len(hashes)):
        s1, h1 = hashes[i]
        for j in range(i + 1, len(hashes)):
            s2, h2 = hashes[j]
            dist = (h1 ^ h2).bit_count()
            if dist <= 6:
                errors.append(f"cloned component specimen in {lang}: {s1} vs {s2} (dHash dist={dist}/256)")

print(json.dumps(errors))
`;
  const res = spawnSync(
    "python3",
    ["-c", pyCheck, ogRoot, JSON.stringify(expectedImages), JSON.stringify(componentSlugs)],
    { encoding: "utf8", timeout: 30_000 },
  );
  if (res.status === 0 && res.stdout.trim()) {
    pillowChecked = true;
    const pyErrors = JSON.parse(res.stdout.trim());
    for (const err of pyErrors) fail(3, err);
  }
}

// ============================================================================
// Gate 4: Deterministic Fonts & Token Source
// ============================================================================
if (!existsSync(fontsDir)) {
  fail(4, "missing vendored fonts directory: apps/docs/scripts/og-fonts/");
} else {
  for (const fname of REQUIRED_FONTS) {
    const fpath = join(fontsDir, fname);
    if (!existsSync(fpath)) {
      fail(4, `missing vendored font: apps/docs/scripts/og-fonts/${fname}`);
      continue;
    }
    const buf = readFileSync(fpath);
    const magic = buf.subarray(0, 4).toString("ascii");
    if (buf.length < 1_000 || magic !== "wOF2") {
      fail(
        4,
        `invalid WOFF2 font file apps/docs/scripts/og-fonts/${fname} (bytes=${buf.length}, magic=${JSON.stringify(magic)})`,
      );
    }
  }
}

const generatorFiles = [buildOgPath];
if (existsSync(specimensDir)) {
  for (const rel of walkFiles(specimensDir)) {
    if (rel.endsWith(".py")) generatorFiles.push(join(specimensDir, rel));
  }
}

let allGeneratorSource = "";
for (const file of generatorFiles) {
  if (!existsSync(file)) {
    fail(4, `missing generator file: ${relative(docsRoot, file)}`);
    continue;
  }
  const src = readFileSync(file, "utf8");
  allGeneratorSource += `\n# --- ${relative(docsRoot, file)} ---\n${src}`;

  if (src.includes(".next/static/media")) {
    fail(4, `${relative(docsRoot, file)} references forbidden ".next/static/media"`);
  }
  if (/font-weight\s*:\s*100\s+900/.test(src)) {
    fail(4, `${relative(docsRoot, file)} uses synthetic "font-weight: 100 900" range`);
  }
}

if (!allGeneratorSource.includes("sunbeam.json")) {
  fail(4, "OG generator does not load tokens from packages/web/tokens/sunbeam.json");
}
if (!allGeneratorSource.includes("document.fonts.check")) {
  fail(4, "build-og.py is missing document.fonts.check() assertion");
}

// ============================================================================
// Gate 5: Bespoke Specimens & Zero Slop Patterns in Generator
// ============================================================================
const foundationPyPath = join(specimensDir, "foundations.py");
if (!existsSync(foundationPyPath)) {
  fail(5, "missing apps/docs/scripts/og_specimens/foundations.py");
} else {
  const fBuilders = parsePythonBuilderDict(
    readFileSync(foundationPyPath, "utf8"),
    "FOUNDATION_BUILDERS",
  );
  if (!fBuilders) {
    fail(5, "could not parse FOUNDATION_BUILDERS in og_specimens/foundations.py");
  } else {
    const usedFn = new Map();
    for (const slug of foundationSlugs) {
      const fn = fBuilders.get(slug);
      if (!fn) {
        fail(5, `missing bespoke foundation specimen builder for "${slug}"`);
      } else if (usedFn.has(fn)) {
        fail(
          5,
          `cloned foundation specimen builder "${fn}" shared by "${usedFn.get(fn)}" and "${slug}"`,
        );
      } else {
        usedFn.set(fn, slug);
      }
    }
  }
}

const componentBuilderFiles = [
  ["components_actions.py", "ACTION_BUILDERS"],
  ["components_forms.py", "FORM_BUILDERS"],
  ["components_overlays.py", "OVERLAY_BUILDERS"],
  ["components_nav.py", "NAV_BUILDERS"],
  ["components_display.py", "DISPLAY_BUILDERS"],
];
const registeredComponents = new Map();
for (const [fname, dictName] of componentBuilderFiles) {
  const fpath = join(specimensDir, fname);
  if (!existsSync(fpath)) {
    fail(5, `missing component specimen module: og_specimens/${fname}`);
    continue;
  }
  const dict = parsePythonBuilderDict(readFileSync(fpath, "utf8"), dictName);
  if (!dict) {
    fail(5, `could not parse ${dictName} in og_specimens/${fname}`);
    continue;
  }
  for (const [slug, fn] of dict.entries()) {
    if (registeredComponents.has(slug)) {
      fail(5, `duplicate component specimen registration for "${slug}"`);
    }
    registeredComponents.set(slug, `${fname}:${fn}`);
  }
}

const usedCompFn = new Map();
for (const slug of componentSlugs) {
  const fn = registeredComponents.get(slug);
  if (!fn) {
    fail(5, `missing bespoke component specimen builder for "${slug}"`);
  } else if (usedCompFn.has(fn)) {
    fail(
      5,
      `cloned component specimen builder "${fn}" shared by "${usedCompFn.get(fn)}" and "${slug}"`,
    );
  } else {
    usedCompFn.set(fn, slug);
  }
}

if (!/<html\s+lang=/.test(allGeneratorSource)) {
  fail(5, 'generator template missing explicit "<html lang=" attribute');
}
if (!/:lang\(zh\)[\s\S]{0,200}letter-spacing\s*:\s*0\s*;/.test(allGeneratorSource)) {
  fail(5, 'generator CSS missing ":lang(zh)" with "letter-spacing: 0;"');
}
for (const file of generatorFiles) {
  if (!existsSync(file)) continue;
  const src = readFileSync(file, "utf8");
  for (const { label, re } of BANNED_GENERATOR_PATTERNS) {
    if (re.test(src)) {
      fail(5, `banned slop artifact ${label} found in ${relative(docsRoot, file)}`);
    }
  }
}

// ============================================================================
// Gate 6: No Stray / Orphan OG Files
// ============================================================================
for (const rel of walkFiles(ogRoot)) {
  if (!expectedSet.has(rel)) {
    fail(6, `stray/orphan file under public/og/: public/og/${rel}`);
  }
}

// ============================================================================
// Gates 7 & 8: Static OG Info Audit across ALL 136 Routes
// ============================================================================
const seoSrc = readFileSync(join(docsRoot, "lib", "seo.ts"), "utf8");
if (/socialTitle\s*=\s*[^;\n]*·\s*\$\{siteName\}/.test(seoSrc) || /·\s*Sunbeam/.test(seoSrc.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""))) {
  fail(8, 'apps/docs/lib/seo.ts still appends "· Sunbeam" to social title');
}
if (!/ogImageAlt\s*:\s*string/.test(seoSrc)) {
  fail(8, "apps/docs/lib/seo.ts does not require ogImageAlt: string");
}
if (/alt\s*:\s*(socialTitle|siteName)\b/.test(seoSrc)) {
  fail(8, "apps/docs/lib/seo.ts falls back image alt to socialTitle or siteName");
}

const iconsPageSrc = readFileSync(
  join(docsRoot, "app", "[lang]", "(home)", "icons", "page.tsx"),
  "utf8",
);
if (/iconsCountFormat|\bcounts\b/.test(iconsPageSrc)) {
  fail(8, "icons/page.tsx still concatenates icon counts into metadata");
}

const ogMetaSrc = readFileSync(join(docsRoot, "lib", "og-meta.ts"), "utf8");
const ogAltMap = parseOgImageAltMap(ogMetaSrc);
if (!ogAltMap) {
  fail(8, "could not parse OG_IMAGE_ALT in apps/docs/lib/og-meta.ts");
} else {
  for (const key of routeKeys) {
    if (!ogAltMap.has(key)) {
      fail(8, `OG_IMAGE_ALT missing canonical route key "${key}"`);
    }
  }
  const canonicalKeySet = new Set(routeKeys);
  for (const key of ogAltMap.keys()) {
    if (!canonicalKeySet.has(key)) {
      fail(8, `OG_IMAGE_ALT has orphan route key "${key}"`);
    }
  }
}

const uiSrc = readFileSync(join(docsRoot, "lib", "i18n-ui.ts"), "utf8");
const uiZhBlock = extractBraceBlock(uiSrc, /\bzh\s*:\s*\{/);
const uiEnBlock = extractBraceBlock(uiSrc, /\ben\s*:\s*\{/);
const uiFields = {
  zh: uiZhBlock ? parseStringFields(uiZhBlock) : new Map(),
  en: uiEnBlock ? parseStringFields(uiEnBlock) : new Map(),
};

const avatarsCopySrc = readFileSync(
  join(docsRoot, "app", "[lang]", "(home)", "avatars", "copy.ts"),
  "utf8",
);
const avatarsCopyBody = extractBraceBlock(avatarsCopySrc, /export\s+const\s+COPY\b[^=]*=\s*\{/) ?? "";
const avatarsZhBlock = extractBraceBlock(avatarsCopyBody, /\bzh\s*:\s*\{/);
const avatarsEnBlock = extractBraceBlock(avatarsCopyBody, /\ben\s*:\s*\{/);
const avatarsFields = {
  zh: avatarsZhBlock ? parseStringFields(avatarsZhBlock) : new Map(),
  en: avatarsEnBlock ? parseStringFields(avatarsEnBlock) : new Map(),
};

/** Resolve and validate OG Info (title, description, alt) for a single route. */
function auditRouteOgInfo({ routeId, routeKey, lang, title, description, alt }) {
  const isHome = routeKey === "home";
  const isDocsIndex = routeKey === "docs/index";

  // 1. og:title checks
  if (!title || !title.trim()) {
    fail(8, `${routeId}: missing og:title`);
  } else {
    if (!isHome && /(?:·|\||-|—)\s*Sunbeam\s*$/.test(title)) {
      fail(8, `${routeId}: subpage og:title must not end with "· Sunbeam" (got ${JSON.stringify(title)})`);
    }
    if (isHome && title.trim() === "Sunbeam") {
      fail(8, `${routeId}: home og:title must not be bare "Sunbeam"`);
    }
    if (isDocsIndex && (title.trim() === "Introduction" || title.trim() === "介绍")) {
      fail(8, `${routeId}: docs/index og:title must not be generic ${JSON.stringify(title)}`);
    }
    const maxTitle = lang === "en" ? 48 : 24;
    if (title.length > maxTitle) {
      fail(8, `${routeId}: og:title length ${title.length} exceeds ${lang.toUpperCase()} budget <= ${maxTitle} (${JSON.stringify(title)})`);
    }
    if (COUNT_STAT_RE.test(title) || VERSION_BADGE_RE.test(title)) {
      fail(8, `${routeId}: og:title contains banned count/version stat (${JSON.stringify(title)})`);
    }
    if (lang === "zh" && ZH_ENGLISH_SLOP_RE.test(title)) {
      fail(8, `${routeId}: ZH og:title contains untranslated English slop (${JSON.stringify(title)})`);
    }
  }

  // 2. og:description checks
  if (!description || !description.trim()) {
    fail(8, `${routeId}: missing effective og:description`);
  } else {
    if (lang === "en") {
      if (description.length < 55 || description.length > 120) {
        fail(
          8,
          `${routeId}: EN og:description length ${description.length} outside 55–120 chars (${JSON.stringify(description)})`,
        );
      }
      if (EN_BUZZWORD_RE.test(description)) {
        fail(8, `${routeId}: EN og:description contains marketing buzzword (${JSON.stringify(description)})`);
      }
    } else {
      const hasLatinProperNoun = /[A-Za-z]{2,}/.test(description);
      const maxZhLen = hasLatinProperNoun ? 55 : 48;
      if (description.length < 22 || description.length > maxZhLen) {
        fail(
          8,
          `${routeId}: ZH og:description length ${description.length} outside 22–${maxZhLen} chars (${JSON.stringify(description)})`,
        );
      }
      if (cjkEmWidth(description) > 42.5) {
        fail(
          8,
          `${routeId}: ZH og:description visual width ${cjkEmWidth(description).toFixed(1)} CJK-em exceeds 42 (${JSON.stringify(description)})`,
        );
      }
      if (ZH_BUZZWORD_RE.test(description)) {
        fail(8, `${routeId}: ZH og:description contains marketing buzzword (${JSON.stringify(description)})`);
      }
      if (ZH_ENGLISH_SLOP_RE.test(description)) {
        fail(
          8,
          `${routeId}: ZH og:description contains untranslated English slop (${JSON.stringify(description)})`,
        );
      }
    }

    if (COUNT_STAT_RE.test(description) || VERSION_BADGE_RE.test(description)) {
      fail(8, `${routeId}: og:description contains banned count/version stat (${JSON.stringify(description)})`);
    }
  }

  // 3. og:image:alt checks
  if (!alt || !alt.trim()) {
    fail(7, `${routeId}: missing og:image:alt`);
  } else {
    if (alt.trim() === title?.trim() || alt.trim() === "Sunbeam") {
      fail(7, `${routeId}: og:image:alt must not equal title or "Sunbeam" (${JSON.stringify(alt)})`);
    }
    if (ALT_BOILERPLATE_RE.test(alt.trim())) {
      fail(7, `${routeId}: og:image:alt has banned boilerplate prefix (${JSON.stringify(alt)})`);
    }
    if (lang === "en") {
      if (alt.length < 40 || alt.length > 125) {
        fail(7, `${routeId}: EN og:image:alt length ${alt.length} outside 40–125 chars (${JSON.stringify(alt)})`);
      }
    } else {
      if (alt.length < 18 || alt.length > 60) {
        fail(7, `${routeId}: ZH og:image:alt length ${alt.length} outside 18–60 chars (${JSON.stringify(alt)})`);
      }
      if (!/[\u4e00-\u9fff]/.test(alt)) {
        fail(7, `${routeId}: ZH og:image:alt is not localized in Chinese (${JSON.stringify(alt)})`);
      }
      if (ZH_ENGLISH_SLOP_RE.test(alt)) {
        fail(7, `${routeId}: ZH og:image:alt contains untranslated English slop (${JSON.stringify(alt)})`);
      }
    }
  }
}

let auditedRoutes = 0;

for (const lang of ["zh", "en"]) {
  // Fixed routes: home, icons, avatars
  const ui = uiFields[lang];
  const av = avatarsFields[lang];

  const homeAlt = ogAltMap?.get("home")?.[lang] ?? "";
  if (ui.get("homeOgImageAlt") !== homeAlt) {
    fail(7, `${lang}/home: UI.${lang}.homeOgImageAlt out of sync with OG_IMAGE_ALT.home.${lang}`);
  }
  auditRouteOgInfo({
    routeId: `${lang}/home`,
    routeKey: "home",
    lang,
    title: ui.get("homeTitle") ?? "",
    description: ui.get("metaDescription") ?? "",
    alt: homeAlt,
  });
  auditedRoutes += 1;

  const iconsAlt = ogAltMap?.get("icons")?.[lang] ?? "";
  if (ui.get("iconsOgImageAlt") !== iconsAlt) {
    fail(7, `${lang}/icons: UI.${lang}.iconsOgImageAlt out of sync with OG_IMAGE_ALT.icons.${lang}`);
  }
  auditRouteOgInfo({
    routeId: `${lang}/icons`,
    routeKey: "icons",
    lang,
    title: ui.get("iconsMetaTitle") ?? "",
    description: ui.get("iconsMetaDescription") ?? "",
    alt: iconsAlt,
  });
  auditedRoutes += 1;

  const avatarsAlt = ogAltMap?.get("avatars")?.[lang] ?? "";
  if (av.get("ogImageAlt") !== avatarsAlt) {
    fail(7, `${lang}/avatars: COPY.${lang}.ogImageAlt out of sync with OG_IMAGE_ALT.avatars.${lang}`);
  }
  auditRouteOgInfo({
    routeId: `${lang}/avatars`,
    routeKey: "avatars",
    lang,
    title: av.get("title") ?? "",
    description: av.get("ogDescription") ?? av.get("description") ?? "",
    alt: avatarsAlt,
  });
  auditedRoutes += 1;

  // Docs routes: index + foundations + components (130 MDX files total)
  const mdxEntries = [
    { routeKey: "docs/index", mdxPath: join(contentRoot, lang === "en" ? "index.en.mdx" : "index.mdx") },
    ...foundationSlugs.map((slug) => ({
      routeKey: `docs/foundations/${slug}`,
      mdxPath: join(contentRoot, "foundations", lang === "en" ? `${slug}.en.mdx` : `${slug}.mdx`),
    })),
    ...componentSlugs.map((slug) => ({
      routeKey: `docs/components/${slug}`,
      mdxPath: join(contentRoot, "components", lang === "en" ? `${slug}.en.mdx` : `${slug}.mdx`),
    })),
  ];

  for (const { routeKey, mdxPath } of mdxEntries) {
    const routeId = `${lang}/${routeKey}`;
    if (!existsSync(mdxPath)) {
      fail(8, `${routeId}: missing MDX file ${relative(docsRoot, mdxPath)}`);
      continue;
    }
    const fm = parseMdxFrontmatter(readFileSync(mdxPath, "utf8"));
    if (!fm) {
      fail(8, `${routeId}: missing YAML frontmatter in ${relative(docsRoot, mdxPath)}`);
      continue;
    }
    const effectiveTitle = fm.ogTitle ?? fm.title ?? "";
    const effectiveDesc = fm.ogDescription ?? fm.description ?? "";
    const effectiveAlt = fm.ogImageAlt ?? ogAltMap?.get(routeKey)?.[lang] ?? "";

    auditRouteOgInfo({
      routeId,
      routeKey,
      lang,
      title: effectiveTitle,
      description: effectiveDesc,
      alt: effectiveAlt,
    });
    auditedRoutes += 1;
  }
}

if (auditedRoutes !== expectedImages.length) {
  fail(8, `audited ${auditedRoutes} OG Info routes, expected ${expectedImages.length}`);
}

// ============================================================================
// Final Report
// ============================================================================
if (problems.length > 0) {
  console.error(`OG verification failed with ${problems.length} error(s):\n`);
  for (const p of problems) {
    console.error(`  - ${p}`);
  }
  process.exit(1);
}

const avgKb = (totalBytes / expectedImages.length / 1024).toFixed(1);
console.log(
  `OG check passed (8/8 gates): ${expectedImages.length} images (1200x630 JPEG, ${(minBytes / 1024).toFixed(1)}–${(maxBytes / 1024).toFixed(1)} KB, avg ${avgKb} KB), ${REQUIRED_FONTS.length} vendored fonts, ${foundationSlugs.length}+${componentSlugs.length} bespoke specimens, ${auditedRoutes} OG Info routes verified${pillowChecked ? " (+ Pillow pixel/edge/clone audit)" : ""}.`,
);

