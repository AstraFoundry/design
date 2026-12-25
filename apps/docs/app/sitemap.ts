import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { source } from "@/lib/source";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const pushPair = (rel: string, priority: number) => {
    const key = rel === "/" ? "/" : rel;
    if (seen.has(key)) return;
    seen.add(key);
    const zh = absoluteUrl(rel === "/" ? "/zh/" : `/zh${rel}`);
    const en = absoluteUrl(rel === "/" ? "/en/" : `/en${rel}`);
    entries.push({
      url: zh,
      priority,
      alternates: { languages: { "zh-CN": zh, en, "x-default": zh } },
    });
    entries.push({
      url: en,
      priority,
      alternates: { languages: { "zh-CN": zh, en, "x-default": zh } },
    });
  };

  pushPair("/", 1.0);
  pushPair("/icons/", 0.9);
  pushPair("/avatars/", 0.9);
  pushPair("/docs/", 0.9);

  for (const page of source.getPages("zh")) {
    if (page.slugs.length === 0) continue;
    const rel = `/docs/${page.slugs.join("/")}/`;
    const priority = page.slugs[0] === "foundations" ? 0.8 : 0.7;
    pushPair(rel, priority);
  }

  return entries;
}
