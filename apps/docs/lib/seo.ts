import type { Metadata } from "next";
import type { DocsLang } from "@/lib/lang";
import { siteName, siteUrl } from "@/lib/site";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const OG_TYPE = "image/jpeg";

/** Normalize a site-relative route path with leading and trailing slashes. */
function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/** Build an absolute canonical URL on `siteUrl`. */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${normalizePath(path)}`;
}

/** Resolve the generated static OG image path for a route key. */
export function getOgImagePath(lang: DocsLang, key: string): string {
  const clean = key.replace(/^\/+|\/+$/g, "");
  return `/og/${lang}/${clean}.jpg`;
}

/** Resolve the OG image key from docs `slugs` (`[]`, `["foundations", "color"]`, etc.). */
export function getDocsOgKey(slugs: readonly string[]): string {
  if (slugs.length === 0) return "docs/index";
  return `docs/${slugs.join("/")}`;
}

export type PageMetadataInput = {
  lang: DocsLang;
  /** Route path relative to `/<lang>`, e.g. `"/"`, `"/icons/"`, `"/docs/components/button/"`. */
  path: string;
  /** Page title without the `· Sunbeam` suffix (or `"Sunbeam"` for home). */
  title: string;
  /** Plain, reader-facing summary used for meta description, OG, and Twitter. */
  description: string;
  /** Relative OG key under `/og/<lang>/`, e.g. `"home"`, `"icons"`, `"docs/components/button"`. */
  ogKey: string;
  /** Open Graph content type. Defaults to `"website"`. */
  type?: "website" | "article";
  /** Optional article section (e.g. `"Components · Actions"`). */
  section?: string;
  /** Set true on the home page so `<title>` stays `"Sunbeam"` without repeating the suffix. */
  isHome?: boolean;
};

/** Build consistent canonical, hreflang, Open Graph, and Twitter metadata for any docs route. */
export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  ogKey,
  type = "website",
  section,
  isHome = false,
}: PageMetadataInput): Metadata {
  const rel = normalizePath(path);
  const zhPath = rel === "/" ? "/zh/" : `/zh${rel}`;
  const enPath = rel === "/" ? "/en/" : `/en${rel}`;
  const canonicalPath = lang === "zh" ? zhPath : enPath;
  const canonical = absoluteUrl(canonicalPath);
  const socialTitle = isHome ? siteName : `${title} · ${siteName}`;
  const ogPath = getOgImagePath(lang, ogKey);
  const ogUrl = `${siteUrl}${ogPath}`;

  return {
    title: isHome ? { absolute: siteName } : title,
    description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl(zhPath),
        en: absoluteUrl(enPath),
        "x-default": absoluteUrl(zhPath),
      },
    },
    openGraph: {
      type,
      siteName,
      locale: lang === "zh" ? "zh_CN" : "en_US",
      alternateLocale: [lang === "zh" ? "en_US" : "zh_CN"],
      url: canonical,
      title: socialTitle,
      description,
      ...(type === "article" && section ? { section } : {}),
      images: [
        {
          url: ogUrl,
          width: OG_WIDTH,
          height: OG_HEIGHT,
          alt: socialTitle,
          type: OG_TYPE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: ogUrl, alt: socialTitle }],
    },
  };
}
