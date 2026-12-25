import type { Metadata } from "next";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";
import { getOgImageAlt } from "@/lib/og-meta";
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

/** Localized document and social title for the home page (never bare `"Sunbeam"`). */
export function getHomeTitle(lang: DocsLang): string {
  return UI[lang].homeTitle;
}

export type PageMetadataInput = {
  lang: DocsLang;
  /** Route path relative to `/<lang>`, e.g. `"/"`, `"/icons/"`, `"/docs/components/button/"`. */
  path: string;
  /** Page title without the `· Sunbeam` suffix (or home title when `isHome` is true). */
  title: string;
  /** Plain, reader-facing summary used for `<meta name="description">` and as fallback for social cards. */
  description: string;
  /** Optional social-card title override for `og:title` and `twitter:title`. Defaults to `title` without appending `· Sunbeam`. */
  ogTitle?: string;
  /** Optional social-card summary override for `og:description` and `twitter:description`. Defaults to `description`. */
  ogDescription?: string;
  /** Required visual description of the 1200×630 OG card for `og:image:alt` and `twitter:image:alt`. */
  ogImageAlt: string;
  /** Relative OG key under `/og/<lang>/`, e.g. `"home"`, `"icons"`, `"docs/components/button"`. */
  ogKey: string;
  /** Open Graph content type. Defaults to `"website"`. */
  type?: "website" | "article";
  /** Optional article section (e.g. `"Components · Actions"`). */
  section?: string;
  /** Set true on the home page so `<title>` uses `{ absolute: getHomeTitle(lang) }` without template suffix. */
  isHome?: boolean;
};

/** Build consistent canonical, hreflang, Open Graph, and Twitter metadata for any docs route. */
export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  ogImageAlt,
  ogKey,
  type = "website",
  section,
  isHome = false,
}: PageMetadataInput): Metadata {
  const alt = ogImageAlt.trim();
  if (!alt) {
    throw new Error(`Missing non-empty ogImageAlt for route "${ogKey}" (${lang})`);
  }

  const rel = normalizePath(path);
  const zhPath = rel === "/" ? "/zh/" : `/zh${rel}`;
  const enPath = rel === "/" ? "/en/" : `/en${rel}`;
  const canonicalPath = lang === "zh" ? zhPath : enPath;
  const canonical = absoluteUrl(canonicalPath);
  const homeTitle = getHomeTitle(lang);
  const socialTitle = ogTitle ?? (isHome ? homeTitle : title);
  const socialDescription = ogDescription ?? description;
  const ogPath = getOgImagePath(lang, ogKey);
  const ogUrl = `${siteUrl}${ogPath}`;

  return {
    title: isHome ? { absolute: homeTitle } : title,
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
      description: socialDescription,
      ...(type === "article" && section ? { section } : {}),
      images: [
        {
          url: ogUrl,
          width: OG_WIDTH,
          height: OG_HEIGHT,
          alt,
          type: OG_TYPE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [{ url: ogUrl, alt }],
    },
  };
}

/**
 * Single source of truth for Home and language-layout default metadata,
 * including `metadataBase`, `openGraph.url`, localized home title, and visual `ogImageAlt`.
 */
export function buildHomeMetadata(lang: DocsLang): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    ...buildPageMetadata({
      lang,
      path: "/",
      title: getHomeTitle(lang),
      description: UI[lang].metaDescription,
      ogImageAlt: getOgImageAlt("home", lang),
      ogKey: "home",
      type: "website",
      isHome: true,
    }),
  };
}
