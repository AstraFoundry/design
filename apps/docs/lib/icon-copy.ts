import type { DocsLang } from "@/lib/lang";
import { gitHubUrl } from "@/lib/site";

/** The icon pages' own words, in both languages. */
export const ICON_COPY = {
  zh: {
    icons: "图标",
    lead: "Sunbeam 的双色实心图标：React、MyGo 与 SVG。",
    search: "搜索图标",
    placeholder: "folder、设置、theme…",
    all: "全部",
    categories: "分类",
    size: "尺寸",
    surface: "背景",
    display: "显示设置",
    flat: "平面",
    raised: "浮起",
    dark: "暗色",
    none: "没有找到图标",
    clear: "清除搜索",
    spec: "规范",
    preview: "预览",
    copySvg: "复制 SVG",
    copied: "已复制",
    usage: "使用",
    words: "搜索词",
    source: "源文件",
    report: "报告问题",
  },
  en: {
    icons: "Icons",
    lead: "Sunbeam's two-tone solid icons, for React, MyGo and SVG.",
    search: "Search icons",
    placeholder: "folder, 设置, theme…",
    all: "All",
    categories: "Categories",
    size: "Size",
    surface: "Surface",
    display: "Display",
    flat: "Flat",
    raised: "Raised",
    dark: "Dark",
    none: "No icons found",
    clear: "Clear search",
    spec: "Guidelines",
    preview: "Preview",
    copySvg: "Copy SVG",
    copied: "Copied",
    usage: "Usage",
    words: "Search words",
    source: "Source",
    report: "Report a problem",
  },
} as const;

export type IconCopy = (typeof ICON_COPY)[DocsLang];

export const iconSourceUrl = (name: string) =>
  `${gitHubUrl}/blob/main/packages/web/icons/src/${name}.mjs`;

export const iconIssueUrl = (name: string) =>
  `${gitHubUrl}/issues/new?title=${encodeURIComponent(`Icon: ${name}`)}`;

const pascal = (name: string) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

export const reactName = (name: string) => `${pascal(name)}Icon`;
export const goName = (name: string) => `Icon${pascal(name)}`;
