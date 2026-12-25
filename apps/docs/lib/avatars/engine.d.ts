export type AvatarEyeColor =
  | "dark"
  | "ocean"
  | "hazel"
  | "jade"
  | "honey"
  | "lilac"
  | "rose"
  | "slate";

export type AvatarSkin =
  | "porcelain"
  | "peach"
  | "apricot"
  | "honey"
  | "sienna"
  | "cocoa"
  | "espresso"
  | "ivory";

export type AvatarHair =
  | "ink"
  | "coffee"
  | "chestnut"
  | "ginger"
  | "wheat"
  | "silver"
  | "plum"
  | "ocean"
  | "frost"
  | "sakura";

export type AvatarHighlights =
  | "none"
  | "honey"
  | "pearl"
  | "rose"
  | "cherry"
  | "lilac"
  | "sky"
  | "mint";

export type AvatarGlassesColor =
  | "black"
  | "amber"
  | "gold"
  | "silver"
  | "rose"
  | "wine"
  | "jade"
  | "navy";

export type AvatarTop =
  | "poppy"
  | "sun"
  | "jade"
  | "sky"
  | "iris"
  | "navy"
  | "cream"
  | "pink"
  | "snow"
  | "ink";

export type AvatarHatColor =
  | "match"
  | "poppy"
  | "sun"
  | "jade"
  | "sky"
  | "iris"
  | "navy"
  | "cream"
  | "pink"
  | "ink"
  | "midnight"
  | "coral"
  | "wine"
  | "camel"
  | "sage";

export type AvatarBackground =
  | "butter"
  | "peach"
  | "rose"
  | "lilac"
  | "mist"
  | "mint"
  | "lime"
  | "oat";

export type AvatarStyle =
  | "bob"
  | "bobCut"
  | "curls"
  | "bun"
  | "twins"
  | "parted"
  | "wave"
  | "braids"
  | "phones"
  | "base";

export type AvatarHat = "none" | "beret" | "cap" | "beanie";
export type AvatarOutfit = "knit" | "hoodie" | "crew" | "polo";
export type AvatarFringe = "swept" | "airy" | "straight" | "parted";
export type AvatarDye = "streaks" | "inner" | "both";
export type AvatarFrame = "classic" | "fine";
export type AvatarPose = "left" | "right" | "center" | "glance" | "tilt";
export type AvatarEyes = "open" | "happy" | "wink";
export type AvatarMouth = "smile" | "grin" | "quiet" | "moustache";
export type AvatarCheeks = "none" | "freckles" | "blush";
export type AvatarGlasses = "none" | "round" | "square";
export type AvatarEarrings = "none" | "studs" | "drops";

export interface AvatarPalettes {
  readonly eyeColor: Readonly<Record<AvatarEyeColor, string>>;
  readonly skin: Readonly<Record<AvatarSkin, string>>;
  readonly hair: Readonly<Record<AvatarHair, string>>;
  readonly highlights: Readonly<Record<AvatarHighlights, string | null>>;
  readonly glassesColor: Readonly<Record<AvatarGlassesColor, string>>;
  readonly top: Readonly<Record<AvatarTop, string>>;
  readonly hatColor: Readonly<Record<AvatarHatColor, string | null>>;
  readonly background: Readonly<Record<AvatarBackground, string>>;
}

export interface AvatarTraits {
  style: AvatarStyle;
  hat: AvatarHat;
  outfit: AvatarOutfit;
  fringe: AvatarFringe;
  dye: AvatarDye;
  frame: AvatarFrame;
  pose: AvatarPose;
  eyes: AvatarEyes;
  mouth: AvatarMouth;
  cheeks: AvatarCheeks;
  glasses: AvatarGlasses;
  earrings: AvatarEarrings;
  eyeColor: AvatarEyeColor;
  skin: AvatarSkin;
  hair: AvatarHair;
  highlights: AvatarHighlights;
  glassesColor: AvatarGlassesColor;
  top: AvatarTop;
  hatColor: AvatarHatColor;
  background: AvatarBackground;
}

export type TraitKey = keyof AvatarTraits;
export type PaletteKey = keyof AvatarPalettes;
export type AvatarOverrides = Partial<AvatarTraits>;

export type AvatarOptions = {
  readonly [K in TraitKey]: readonly AvatarTraits[K][];
};

export interface AvatarSceneColors {
  iris: string;
  lining: string;
  hair: string;
  top: string;
  skin: string;
  milk: string;
  sun: string;
  lip: string;
  eye: string;
  gold: string;
  rim: string;
  highlights: string | null;
  rose: string;
  freckle: string;
  brow: string;
  accent: string;
  hat: string;
  band: string;
}

export interface AvatarScene {
  colors: AvatarSceneColors;
  showScalpHighlights: boolean;
  rimMetal: boolean;
  background: string;
  pose: [number, number];
  head: string[];
  body: ["shoulders", AvatarOutfit];
}

export interface ParsedAvatarCode {
  seed: string;
  overrides: AvatarOverrides;
}

export interface AvatarRenderOptions extends AvatarOverrides {
  size?: number;
  antialias?: boolean;
}

export type AvatarSceneRenderer = (
  scene: AvatarScene,
  size?: number,
  antialias?: boolean,
) => Uint8ClampedArray<ArrayBuffer>;

export const palettes: AvatarPalettes;
export const options: AvatarOptions;

export function avatarTraits(
  seed: string,
  overrides?: AvatarOverrides,
): AvatarTraits;
export function randomSeed(): string;
export function hidesEars(style: AvatarStyle): boolean;
export function avatarScene(
  seed: string,
  overrides?: AvatarOverrides,
): AvatarScene;
export function avatarCode(seed: string, overrides?: AvatarOverrides): string;
export function isAvatarCode(input: string): boolean;
export function parseAvatarCode(input: string): ParsedAvatarCode;
export function createRenderer(parts: Record<string, unknown>): AvatarSceneRenderer;
export function avatarPixels(
  seed: string,
  options?: AvatarRenderOptions,
): Uint8ClampedArray<ArrayBuffer>;
export function avatarURL(seed: string, options?: AvatarRenderOptions): string;
