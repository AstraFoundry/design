import * as engine from "./engine.mjs";
import type {
  AvatarOverrides,
  AvatarPalettes,
  AvatarOptions,
  AvatarRenderOptions,
  AvatarScene,
  AvatarSceneRenderer,
  AvatarStyle,
  AvatarTraits,
  ParsedAvatarCode,
  TraitKey,
} from "./engine";

export type {
  AvatarEyeColor,
  AvatarSkin,
  AvatarHair,
  AvatarHighlights,
  AvatarGlassesColor,
  AvatarTop,
  AvatarHatColor,
  AvatarBackground,
  AvatarStyle,
  AvatarHat,
  AvatarOutfit,
  AvatarFringe,
  AvatarDye,
  AvatarFrame,
  AvatarPose,
  AvatarEyes,
  AvatarMouth,
  AvatarCheeks,
  AvatarGlasses,
  AvatarEarrings,
  AvatarPalettes,
  AvatarTraits,
  TraitKey,
  PaletteKey,
  AvatarOverrides,
  AvatarOptions,
  AvatarSceneColors,
  AvatarScene,
  ParsedAvatarCode,
  AvatarRenderOptions,
  AvatarSceneRenderer,
} from "./engine";

export const palettes = engine.palettes as unknown as AvatarPalettes;
export const options = engine.options as unknown as AvatarOptions;

export const avatarTraits: (
  seed: string,
  overrides?: AvatarOverrides,
) => AvatarTraits = engine.avatarTraits as (
  seed: string,
  overrides?: AvatarOverrides,
) => AvatarTraits;

export const randomSeed: () => string = engine.randomSeed;

export const hidesEars: (style: AvatarStyle) => boolean = engine.hidesEars;

export const avatarScene: (
  seed: string,
  overrides?: AvatarOverrides,
) => AvatarScene = engine.avatarScene as (
  seed: string,
  overrides?: AvatarOverrides,
) => AvatarScene;

export const avatarCode: (
  seed: string,
  overrides?: AvatarOverrides,
) => string = engine.avatarCode as (
  seed: string,
  overrides?: AvatarOverrides,
) => string;

export const isAvatarCode: (input: string) => boolean = engine.isAvatarCode;

export const parseAvatarCode: (input: string) => ParsedAvatarCode =
  engine.parseAvatarCode as (input: string) => ParsedAvatarCode;

export const createRenderer: (
  parts: Record<string, unknown>,
) => AvatarSceneRenderer = engine.createRenderer as unknown as (
  parts: Record<string, unknown>,
) => AvatarSceneRenderer;

export const avatarPixels: (
  seed: string,
  options?: AvatarRenderOptions,
) => Uint8ClampedArray<ArrayBuffer> = engine.avatarPixels as unknown as (
  seed: string,
  options?: AvatarRenderOptions,
) => Uint8ClampedArray<ArrayBuffer>;

export const avatarURL: (
  seed: string,
  options?: AvatarRenderOptions,
) => string = engine.avatarURL as unknown as (
  seed: string,
  options?: AvatarRenderOptions,
) => string;

export interface BilingualLabel {
  readonly zh: string;
  readonly en: string;
}

export const AVATAR_SAMPLES = [
  "初夏",
  "知禾",
  "蓝山",
  "月心",
  "小雨",
  "南瓜",
  "青希",
  "薄茶",
] as const;

export const TRAIT_GROUPS = {
  style: ["style", "fringe", "hat", "hatColor", "pose"],
  face: ["eyes", "eyeColor", "mouth", "cheeks", "skin"],
  outfit: ["outfit", "top", "glasses", "frame", "glassesColor", "earrings"],
  color: ["hair", "highlights", "dye", "background"],
} as const satisfies Record<string, readonly TraitKey[]>;

export type TraitGroupKey = keyof typeof TRAIT_GROUPS;

export const GROUP_LABELS: Record<TraitGroupKey, BilingualLabel> = {
  style: { zh: "造型", en: "Style" },
  face: { zh: "面容", en: "Face" },
  outfit: { zh: "穿搭", en: "Outfit" },
  color: { zh: "配色", en: "Color" },
};

export const TRAIT_LABELS: Record<TraitKey, BilingualLabel> = {
  style: { zh: "发型", en: "Hair" },
  fringe: { zh: "刘海", en: "Fringe" },
  hat: { zh: "帽子", en: "Hat" },
  hatColor: { zh: "帽色", en: "Hat Color" },
  pose: { zh: "姿态", en: "Pose" },
  eyes: { zh: "眼睛", en: "Eyes" },
  eyeColor: { zh: "瞳色", en: "Eye Color" },
  mouth: { zh: "嘴型", en: "Mouth" },
  cheeks: { zh: "脸颊", en: "Cheeks" },
  skin: { zh: "肤色", en: "Skin" },
  outfit: { zh: "服装", en: "Outfit" },
  top: { zh: "衣色", en: "Top Color" },
  glasses: { zh: "眼镜", en: "Glasses" },
  frame: { zh: "框型", en: "Frame" },
  glassesColor: { zh: "镜色", en: "Frame Color" },
  earrings: { zh: "耳饰", en: "Earrings" },
  hair: { zh: "发色", en: "Hair Color" },
  highlights: { zh: "挑染", en: "Highlights" },
  dye: { zh: "染法", en: "Dye Style" },
  background: { zh: "背景", en: "Background" },
};

const CLOTHING_COLOR_LABELS = {
  poppy: { zh: "朱红", en: "Poppy" },
  sun: { zh: "明黄", en: "Sun" },
  jade: { zh: "松绿", en: "Jade" },
  sky: { zh: "天蓝", en: "Sky" },
  iris: { zh: "鸢尾", en: "Iris" },
  navy: { zh: "藏青", en: "Navy" },
  cream: { zh: "奶油", en: "Cream" },
  pink: { zh: "莓粉", en: "Pink" },
} as const satisfies Record<string, BilingualLabel>;

export const OPTION_LABELS: {
  readonly [K in TraitKey]: Readonly<Record<AvatarTraits[K], BilingualLabel>>;
} = {
  style: {
    bob: { zh: "波波头", en: "Bob" },
    bobCut: { zh: "齐切波波", en: "Blunt Bob" },
    curls: { zh: "卷发", en: "Curls" },
    bun: { zh: "发髻", en: "Bun" },
    twins: { zh: "双丸子", en: "Twin Buns" },
    parted: { zh: "侧分", en: "Parted" },
    wave: { zh: "波浪", en: "Waves" },
    braids: { zh: "双辫", en: "Braids" },
    phones: { zh: "耳机", en: "Headphones" },
    base: { zh: "短发", en: "Short" },
  },
  hat: {
    none: { zh: "无", en: "None" },
    beret: { zh: "贝雷帽", en: "Beret" },
    cap: { zh: "棒球帽", en: "Cap" },
    beanie: { zh: "针织帽", en: "Beanie" },
  },
  outfit: {
    knit: { zh: "高领毛衣", en: "Turtleneck" },
    hoodie: { zh: "连帽卫衣", en: "Hoodie" },
    crew: { zh: "圆领衫", en: "Crewneck" },
    polo: { zh: "翻领衫", en: "Polo" },
  },
  fringe: {
    swept: { zh: "斜分", en: "Swept" },
    airy: { zh: "空气刘海", en: "Airy" },
    straight: { zh: "齐刘海", en: "Straight" },
    parted: { zh: "中分", en: "Parted" },
  },
  dye: {
    streaks: { zh: "发束挑染", en: "Streaks" },
    inner: { zh: "内层染", en: "Inner" },
    both: { zh: "内层与发束", en: "Both" },
  },
  frame: {
    classic: { zh: "经典框", en: "Classic" },
    fine: { zh: "细框", en: "Fine" },
  },
  pose: {
    left: { zh: "向左", en: "Left" },
    right: { zh: "向右", en: "Right" },
    center: { zh: "正面", en: "Center" },
    glance: { zh: "微侧", en: "Glance" },
    tilt: { zh: "歪头", en: "Tilt" },
  },
  eyes: {
    open: { zh: "睁眼", en: "Open" },
    happy: { zh: "笑眼", en: "Happy" },
    wink: { zh: "眨眼", en: "Wink" },
  },
  mouth: {
    smile: { zh: "微笑", en: "Smile" },
    grin: { zh: "张嘴", en: "Grin" },
    quiet: { zh: "抿嘴", en: "Quiet" },
    moustache: { zh: "小胡子", en: "Moustache" },
  },
  cheeks: {
    none: { zh: "无", en: "None" },
    freckles: { zh: "雀斑", en: "Freckles" },
    blush: { zh: "腮红", en: "Blush" },
  },
  glasses: {
    none: { zh: "无", en: "None" },
    round: { zh: "圆框", en: "Round" },
    square: { zh: "方框", en: "Square" },
  },
  earrings: {
    none: { zh: "无", en: "None" },
    studs: { zh: "金豆", en: "Studs" },
    drops: { zh: "珍珠", en: "Drops" },
  },
  eyeColor: {
    dark: { zh: "墨黑", en: "Dark" },
    ocean: { zh: "海蓝", en: "Ocean" },
    hazel: { zh: "榛棕", en: "Hazel" },
    jade: { zh: "松绿", en: "Jade" },
    honey: { zh: "琥珀", en: "Honey" },
    lilac: { zh: "紫罗兰", en: "Lilac" },
    rose: { zh: "玫瑰", en: "Rose" },
    slate: { zh: "灰蓝", en: "Slate" },
  },
  skin: {
    porcelain: { zh: "瓷白", en: "Porcelain" },
    peach: { zh: "蜜桃", en: "Peach" },
    apricot: { zh: "浅杏", en: "Apricot" },
    honey: { zh: "蜂蜜", en: "Honey" },
    sienna: { zh: "赭石", en: "Sienna" },
    cocoa: { zh: "可可", en: "Cocoa" },
    espresso: { zh: "深棕", en: "Espresso" },
    ivory: { zh: "象牙白", en: "Ivory" },
  },
  hair: {
    ink: { zh: "墨黑", en: "Ink" },
    coffee: { zh: "咖啡", en: "Coffee" },
    chestnut: { zh: "栗棕", en: "Chestnut" },
    ginger: { zh: "姜橘", en: "Ginger" },
    wheat: { zh: "麦金", en: "Wheat" },
    silver: { zh: "银白", en: "Silver" },
    plum: { zh: "梅紫", en: "Plum" },
    ocean: { zh: "深海", en: "Ocean" },
    frost: { zh: "霜白", en: "Frost" },
    sakura: { zh: "樱粉", en: "Sakura" },
  },
  highlights: {
    none: { zh: "无", en: "None" },
    honey: { zh: "蜜糖金", en: "Honey" },
    pearl: { zh: "珍珠白", en: "Pearl" },
    rose: { zh: "樱花粉", en: "Rose" },
    cherry: { zh: "樱红", en: "Cherry" },
    lilac: { zh: "薰衣草", en: "Lilac" },
    sky: { zh: "晴空蓝", en: "Sky" },
    mint: { zh: "薄荷绿", en: "Mint" },
  },
  glassesColor: {
    black: { zh: "曜黑", en: "Black" },
    amber: { zh: "琥珀棕", en: "Amber" },
    gold: { zh: "金色", en: "Gold" },
    silver: { zh: "银色", en: "Silver" },
    rose: { zh: "蔷薇粉", en: "Rose" },
    wine: { zh: "酒红", en: "Wine" },
    jade: { zh: "松绿", en: "Jade" },
    navy: { zh: "藏蓝", en: "Navy" },
  },
  top: {
    ...CLOTHING_COLOR_LABELS,
    snow: { zh: "雪白", en: "Snow" },
    ink: { zh: "墨黑", en: "Ink" },
  },
  hatColor: {
    match: { zh: "随衣", en: "Match" },
    ...CLOTHING_COLOR_LABELS,
    ink: { zh: "墨黑", en: "Ink" },
    midnight: { zh: "午夜蓝", en: "Midnight" },
    coral: { zh: "珊瑚橘", en: "Coral" },
    wine: { zh: "酒红", en: "Wine" },
    camel: { zh: "焦糖", en: "Camel" },
    sage: { zh: "鼠尾草", en: "Sage" },
  },
  background: {
    butter: { zh: "奶黄", en: "Butter" },
    peach: { zh: "杏橙", en: "Peach" },
    rose: { zh: "蔷薇", en: "Rose" },
    lilac: { zh: "丁香", en: "Lilac" },
    mist: { zh: "晴空", en: "Mist" },
    mint: { zh: "薄荷", en: "Mint" },
    lime: { zh: "青柠", en: "Lime" },
    oat: { zh: "燕麦", en: "Oat" },
  },
};

export function isTraitAvailable(key: TraitKey, traits: AvatarTraits): boolean {
  switch (key) {
    case "fringe":
      return traits.style === "bobCut";
    case "dye":
      return traits.style === "bobCut" && traits.highlights !== "none";
    case "frame":
    case "glassesColor":
      return traits.glasses !== "none";
    case "hatColor":
      return traits.hat !== "none";
    case "earrings":
      return !hidesEars(traits.style);
    default:
      return true;
  }
}

export function renderPortraitToCanvas(
  canvas: HTMLCanvasElement,
  seed: string,
  overrides: AvatarOverrides = {},
  size = 384,
  antialias?: boolean,
): void {
  const safeSize = Math.max(16, Math.min(1024, Math.round(Number.isFinite(size) ? size : 384)));
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  if (canvas.width !== safeSize) canvas.width = safeSize;
  if (canvas.height !== safeSize) canvas.height = safeSize;
  const pixels = avatarPixels(seed, { ...overrides, size: safeSize, antialias });
  ctx.putImageData(new ImageData(pixels, safeSize, safeSize), 0, 0);
}
