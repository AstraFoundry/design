import type { DocsLang } from "@/lib/lang";

export interface AvatarStudioCopy {
  title: string;
  description: string;
  ogDescription: string;
  ogImageAlt: string;
  defaultSeed: string;
  seed: string;
  seedPlaceholder: string;
  randomize: string;
  allLocked: string;
  invalidRecipe: string;
  shape: string;
  shapeCircle: string;
  shapeRounded: string;
  shapeSquare: string;
  sizeStrip: string;
  samples: string;
  features: string;
  categories: string;
  reset: string;
  hiddenOverrides: (count: number) => string;
  lock: string;
  unlock: string;
  previous: string;
  next: string;
  recipe: string;
  copyRecipe: string;
  copied: string;
  copyFailed: string;
  exportPng: string;
  exporting: string;
  exportFailed: string;
  previewAlt: string;
  modeLabel: string;
  modeCustomize: string;
  modePick: string;
  cloudLabel: string;
  shuffleSet: string;
  customizeSeed: string;
}

export const COPY: Record<DocsLang, AvatarStudioCopy> = {
  zh: {
    title: "头像",
    description: "输入种子即可稳定复现的头像工具，支持定制细节、复制配方与导出 PNG。",
    ogDescription:
      "输入种子即可稳定复现的头像工具，支持定制细节、复制配方与导出 PNG。",
    ogImageAlt: "暖浅底面上整齐排布的圆角 Sunbeam 人物头像阵列。",
    defaultSeed: "初夏",
    seed: "种子",
    seedPlaceholder: "输入种子或粘贴配方",
    randomize: "随机",
    allLocked: "全部细节已锁定",
    invalidRecipe: "配方格式无效",
    shape: "形状",
    shapeCircle: "圆形",
    shapeRounded: "圆角",
    shapeSquare: "方形",
    sizeStrip: "实际尺寸预览",
    samples: "示例种子",
    features: "细节",
    categories: "分组",
    reset: "按种子还原",
    hiddenOverrides: (count) => `${count} 项隐藏覆盖`,
    lock: "锁定",
    unlock: "解锁",
    previous: "上一项",
    next: "下一项",
    recipe: "配方",
    copyRecipe: "复制配方",
    copied: "已复制",
    copyFailed: "复制失败",
    exportPng: "导出 PNG",
    exporting: "导出中",
    exportFailed: "导出失败",
    previewAlt: "头像预览",
    modeLabel: "视图",
    modeCustomize: "定制",
    modePick: "挑一个",
    cloudLabel: "头像集合，点击或拖动选择",
    shuffleSet: "换一批",
    customizeSeed: "微调",
  },
  en: {
    title: "Avatars",
    description:
      "Deterministic portrait studio: generate from a seed, customize traits, and export PNGs.",
    ogDescription:
      "Deterministic portrait studio: generate from a seed, customize traits, and export PNGs.",
    ogImageAlt:
      "Grid of rounded Sunbeam portrait avatars arranged on a warm stone surface.",
    defaultSeed: "mina",
    seed: "Seed",
    seedPlaceholder: "Seed or paste recipe",
    randomize: "Randomize",
    allLocked: "All traits locked",
    invalidRecipe: "Invalid recipe",
    shape: "Shape",
    shapeCircle: "Circle",
    shapeRounded: "Rounded",
    shapeSquare: "Square",
    sizeStrip: "Scale preview",
    samples: "Sample seeds",
    features: "Features",
    categories: "Categories",
    reset: "Reset",
    hiddenOverrides: (count) =>
      count === 1 ? "1 hidden override" : `${count} hidden overrides`,
    lock: "Lock",
    unlock: "Unlock",
    previous: "Previous",
    next: "Next",
    recipe: "Recipe",
    copyRecipe: "Copy recipe",
    copied: "Copied",
    copyFailed: "Copy failed",
    exportPng: "Export PNG",
    exporting: "Exporting",
    exportFailed: "Export failed",
    previewAlt: "Portrait preview",
    modeLabel: "Mode",
    modeCustomize: "Customize",
    modePick: "Pick",
    cloudLabel: "Avatar collection, click or drag to choose",
    shuffleSet: "Shuffle",
    customizeSeed: "Customize",
  },
};
