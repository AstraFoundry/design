import type { DocsLang } from "./lang";
import { source } from "./source";

export interface LinkPreviewMeta {
  title: string;
  description?: string;
  site?: string;
  favicon?: string;
  external?: boolean;
}

const STATIC_INTERNAL: Record<string, Record<DocsLang, LinkPreviewMeta>> = {
  "/avatars": {
    zh: {
      title: "头像",
      description: "输入种子即可稳定复现的头像工具，支持定制细节、复制配方与导出 PNG。",
      site: "Sunbeam",
      favicon: "/icon.svg",
    },
    en: {
      title: "Avatars",
      description:
        "Deterministic portrait studio: generate from a seed, customize traits, and export PNGs.",
      site: "Sunbeam",
      favicon: "/icon.svg",
    },
  },
  "/icons": {
    zh: {
      title: "图标库",
      description:
        "16px 网格单色线性图标，支持检索、动效预览，以及 React、Go 与 SVG 按需复制。",
      site: "Sunbeam",
      favicon: "/icon.svg",
    },
    en: {
      title: "Icons",
      description:
        "Monochrome stroke icons on a 16px grid with tree-shakeable React, Go, and SVG exports.",
      site: "Sunbeam",
      favicon: "/icon.svg",
    },
  },
};

const BASE_UI_NAMES: Record<string, string> = {
  avatar: "Avatar",
  button: "Button",
  checkbox: "Checkbox",
  combobox: "Combobox",
  dialog: "Dialog",
  drawer: "Drawer",
  field: "Field",
  input: "Input",
  "number-field": "Number Field",
  "otp-field": "OTP Field",
  progress: "Progress",
  select: "Select",
  slider: "Slider",
  switch: "Switch",
  tabs: "Tabs",
  toast: "Toast",
  toggle: "Toggle",
  "toggle-group": "Toggle Group",
  toolbar: "Toolbar",
  tooltip: "Tooltip",
};

const EXTERNAL_PREVIEWS: Record<string, Record<DocsLang, Omit<LinkPreviewMeta, "external">>> = {
  "https://base-ui.com": {
    zh: {
      title: "Base UI",
      description: "无样式、可访问的 React UI 基础组件库。",
      site: "base-ui.com",
    },
    en: {
      title: "Base UI",
      description: "Unstyled, accessible React UI primitives for web apps.",
      site: "base-ui.com",
    },
  },
  "https://beui.dev": {
    zh: {
      title: "beUI",
      description: "面向 Agent 与文字交互的动效组件库。",
      site: "beui.dev",
    },
    en: {
      title: "beUI",
      description: "Motion and agent UI components for React.",
      site: "beui.dev",
    },
  },
  "https://coss.com/ui": {
    zh: {
      title: "coss ui",
      description: "基于 Base UI 构建的组件参考实现。",
      site: "coss.com",
    },
    en: {
      title: "coss ui",
      description: "Component library reference built on Base UI.",
      site: "coss.com",
    },
  },
  "https://github.com/egoist/mygo": {
    zh: {
      title: "egoist/mygo",
      description: "与 Web 共享 Sunbeam 令牌和设计语言的 MyGo 桌面应用框架。",
      site: "github.com",
    },
    en: {
      title: "egoist/mygo",
      description: "Desktop framework sharing Sunbeam tokens and design language with the web.",
      site: "github.com",
    },
  },
  "https://github.com/vercel-labs/ui": {
    zh: {
      title: "vercel-labs/ui",
      description: "现代 React 组件与交互模式参考。",
      site: "github.com",
    },
    en: {
      title: "vercel-labs/ui",
      description: "Reference React UI components and interaction patterns.",
      site: "github.com",
    },
  },
  "https://github.com/AstraFoundry/design/tree/main/packages/web/skills/sunbeam": {
    zh: {
      title: "Sunbeam Skill",
      description: "包含完整设计规范与审查清单的 Agent Skill。",
      site: "github.com",
    },
    en: {
      title: "Sunbeam Skill",
      description: "Agent skill with the full Sunbeam design spec and review checklist.",
      site: "github.com",
    },
  },
};

function titleCaseSlug(slug: string): string {
  return (
    BASE_UI_NAMES[slug] ??
    slug
      .split("-")
      .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
      .join(" ")
  );
}

/**
 * Resolve build-time metadata for links inside docs MDX prose so hovering any
 * internal docs link or referenced external link opens Sunbeam's LinkPreview
 * card with zero network calls.
 */
export function resolveLinkPreview(
  href: string,
  lang: DocsLang = "zh",
): LinkPreviewMeta | null {
  if (!href || href.startsWith("#")) return null;

  // Exact external URL matches
  const normalizedExt = href.replace(/\/$/, "");
  const exact = EXTERNAL_PREVIEWS[normalizedExt];
  if (exact) {
    return { ...exact[lang], external: true };
  }

  // Base UI component API docs
  const baseUiMatch = /^https:\/\/base-ui\.com\/react\/components\/([a-z0-9-]+)\/?$/i.exec(
    href,
  );
  if (baseUiMatch) {
    const name = titleCaseSlug(baseUiMatch[1]);
    return {
      title: `Base UI · ${name}`,
      description:
        lang === "zh"
          ? `${name} 无样式组件 API、键盘交互与无障碍属性说明。`
          : `${name} primitive API, keyboard behavior, and accessibility notes.`,
      site: "base-ui.com",
      external: true,
    };
  }

  // Internal localized routes: /zh/..., /en/...
  if (href.startsWith("/")) {
    const clean = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    const match = /^\/(zh|en)(\/.*)?$/.exec(clean);
    const targetLang = (match?.[1] as DocsLang | undefined) ?? lang;
    const subPath = match?.[2] || "/";

    const staticMeta = STATIC_INTERNAL[subPath];
    if (staticMeta) {
      return { ...staticMeta[targetLang], external: false };
    }

    if (subPath === "/docs" || subPath.startsWith("/docs/")) {
      const rest = subPath.slice("/docs".length).replace(/^\/+/, "");
      const slugs = rest ? rest.split("/") : [];
      const page = source.getPage(slugs, targetLang);
      if (page) {
        return {
          title: page.data.title,
          description: page.data.description,
          site: "Sunbeam",
          favicon: "/icon.svg",
          external: false,
        };
      }
    }
  }

  return null;
}
