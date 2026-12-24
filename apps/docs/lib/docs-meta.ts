import type { DocsLang } from "@/lib/lang";
import componentsMetaEn from "@/content/docs/components/meta.en.json";
import componentsMetaZh from "@/content/docs/components/meta.json";

/** Parse Fumadocs `---Group---` separators from a `meta.json` pages array. */
function buildGroupMap(pages: readonly string[]): Record<string, string> {
  const map: Record<string, string> = {};
  let current = "";
  for (const entry of pages) {
    const match = /^---(.+)---$/.exec(entry);
    if (match) {
      current = match[1].trim();
      continue;
    }
    if (current) map[entry] = current;
  }
  return map;
}

const COMPONENT_GROUPS: Record<DocsLang, Record<string, string>> = {
  zh: buildGroupMap(componentsMetaZh.pages),
  en: buildGroupMap(componentsMetaEn.pages),
};

/** Return the localized component group label (e.g. `"操作"` / `"Actions"`) for a slug. */
export function getComponentGroup(slug: string, lang: DocsLang): string | undefined {
  return COMPONENT_GROUPS[lang][slug];
}

/** Return the localized Open Graph `article:section` string for a docs page. */
export function getDocsSection(
  slugs: readonly string[],
  lang: DocsLang,
): string | undefined {
  const [section, name] = slugs;
  if (section === "foundations") {
    return lang === "zh" ? "基础规范" : "Foundations";
  }
  if (section === "components") {
    const group = name ? getComponentGroup(name, lang) : undefined;
    const base = lang === "zh" ? "组件" : "Components";
    return group ? `${base} · ${group}` : base;
  }
  return undefined;
}
