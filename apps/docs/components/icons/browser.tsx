"use client";

import { IconButton, Input, Panel, Segmented } from "@astrafoundry/design/ui";
import {
  iconCatalog,
  iconCategories,
  type IconCategory,
} from "@astrafoundry/design/icons/catalog";
import { SearchIcon, XIcon } from "@astrafoundry/design/icons";
import { useEffect, useMemo, useState } from "react";
import { useDocsLang } from "@/components/lang";
import { ICON_COPY } from "@/lib/icon-copy";
import { IconGrid, IconTile } from "./tile";

const SIZES = ["16", "20", "24", "32"] as const;
type Size = (typeof SIZES)[number];
type Surface = "flat" | "raised" | "dark";
type Filter = IconCategory | "all";

const FILTERS: Filter[] = ["all", ...(Object.keys(iconCategories) as IconCategory[])];

const matches = (words: string, icon: (typeof iconCatalog)[number]) =>
  !words ||
  [icon.name, icon.zh, ...icon.tags].some((word) => word.toLowerCase().includes(words));

/**
 * The icon browser: a search, a row of categories, size and surface, and
 * the icons. The search and category stay in the URL (?q=…&category=…), so
 * an icon's page can link back to them.
 */
export function IconBrowser() {
  const lang = useDocsLang();
  const t = ICON_COPY[lang];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("all");
  const [size, setSize] = useState<Size>("24");
  const [surface, setSurface] = useState<Surface>("flat");

  // Read the URL once, after hydration; the page itself is static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const c = params.get("category");
    if (q) setQuery(q);
    if (c && c in iconCategories) setCategory(c as IconCategory);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category !== "all") params.set("category", category);
    const search = params.size ? `?${params}` : "";
    if (search !== window.location.search) {
      window.history.replaceState(null, "", `${window.location.pathname}${search}`);
    }
  }, [query, category]);

  const words = query.trim().toLowerCase();
  const found = useMemo(
    () => iconCatalog.filter((icon) => matches(words, icon)),
    [words],
  );
  const count = (key: Filter) =>
    key === "all" ? found.length : found.filter((icon) => icon.category === key).length;
  const shown = found.filter((icon) => category === "all" || icon.category === category);

  const grid = shown.length ? (
    <IconGrid>
      {shown.map((icon) => (
        <IconTile key={icon.name} icon={icon} lang={lang} size={Number(size)} />
      ))}
    </IconGrid>
  ) : (
    <p className="py-16 text-center text-sm text-muted-foreground">{t.none}</p>
  );

  return (
    <main id="content" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">
          {t.icons}
          <span className="ml-3 font-sans text-base text-muted-foreground tabular-nums">
            {iconCatalog.length}
          </span>
        </h1>
        <a
          href={`/${lang}/docs/foundations/icons/`}
          className="shrink-0 text-sm text-muted-foreground hover:text-foreground"
        >
          {t.spec} →
        </a>
      </div>

      <div className="z-10 -mx-1 mt-6 flex flex-col gap-3 bg-background/90 px-1 py-3 supports-[backdrop-filter]:bg-background/80 supports-[backdrop-filter]:backdrop-blur sm:sticky sm:top-14">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 flex-1 basis-64">
            <SearchIcon
              aria-hidden
              size={16}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label={t.search}
              placeholder={t.placeholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full pl-9 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <IconButton
                label={t.clear}
                variant="ghost"
                size="sm"
                className="absolute top-1/2 right-1 size-7 -translate-y-1/2"
                onClick={() => setQuery("")}
              >
                <XIcon aria-hidden />
              </IconButton>
            ) : null}
          </div>
          <Segmented
            label={t.size}
            value={size}
            onValueChange={setSize}
            options={SIZES.map((value) => ({ value, label: value }))}
          />
          <Segmented
            label={t.surface}
            value={surface}
            onValueChange={setSurface}
            options={[
              { value: "flat", label: t.flat },
              { value: "raised", label: t.raised },
              { value: "dark", label: t.dark },
            ]}
          />
        </div>
        <div
          role="group"
          aria-label={t.categories}
          className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none]"
        >
          {FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-sm whitespace-nowrap text-muted-foreground transition-colors duration-(--duration-press) hover:bg-flat-face hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground"
            >
              {key === "all" ? t.all : iconCategories[key][lang]}
              <span className="text-xs tabular-nums opacity-60">{count(key)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        {surface === "flat" ? (
          grid
        ) : (
          <Panel
            material={surface === "raised" ? "raised" : "flat"}
            scheme={surface === "dark" ? "dark" : undefined}
            className="rounded-continuous-2xl p-3"
          >
            {grid}
          </Panel>
        )}
      </div>
    </main>
  );
}
