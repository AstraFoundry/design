"use client";

import {
  Command,
  CommandItem,
  CommandList,
  IconButton,
  Kbd,
  Spinner,
} from "@astrafoundry/design/ui";
import { AlignLeft } from "@astrafoundry/icons/align-left";
import { BookOpen } from "@astrafoundry/icons/book-open";
import { FileText } from "@astrafoundry/icons/file-text";
import { Hash } from "@astrafoundry/icons/hash";
import { Layers } from "@astrafoundry/icons/layers";
import { LayoutGrid } from "@astrafoundry/icons/layout-grid";
import { Move } from "@astrafoundry/icons/move";
import { Palette } from "@astrafoundry/icons/palette";
import { Search as SearchIcon } from "@astrafoundry/icons/search";
import { Shapes } from "@astrafoundry/icons/shapes";
import { Smile } from "@astrafoundry/icons/smile";
import { Type } from "@astrafoundry/icons/type";
import { useStaticSearch } from "fumadocs-core/search/client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang, type DocsLang } from "../lang";

type EntryKind = "page" | "heading" | "text" | "quick";

interface SearchEntry {
  id: string;
  url: string;
  type: EntryKind;
  content: string;
  hint?: string;
  iconKey?:
    | "intro"
    | "color"
    | "material"
    | "motion"
    | "typography"
    | "component"
    | "icons"
    | "avatars"
    | "page"
    | "heading"
    | "text";
}

const ICONS = {
  intro: BookOpen,
  color: Palette,
  material: Layers,
  motion: Move,
  typography: Type,
  component: LayoutGrid,
  icons: Shapes,
  avatars: Smile,
  page: FileText,
  heading: Hash,
  text: AlignLeft,
} as const;

/** Text of a search hit: its markup stripped, for the list and for matching. */
const plain = (value: unknown) =>
  typeof value === "string" ? value.replace(/<[^>]+>/g, "") : String(value ?? "");

function getQuickLinks(lang: DocsLang): SearchEntry[] {
  const zh = lang === "zh";
  const f = zh ? "基础" : "Foundations";
  const c = zh ? "组件" : "Components";
  return [
    {
      id: "quick-intro",
      url: `/${lang}/docs/`,
      type: "quick",
      content: zh ? "介绍" : "Introduction",
      hint: zh ? "文档" : "Docs",
      iconKey: "intro",
    },
    {
      id: "quick-color",
      url: `/${lang}/docs/foundations/color/`,
      type: "quick",
      content: zh ? "颜色" : "Color",
      hint: f,
      iconKey: "color",
    },
    {
      id: "quick-material",
      url: `/${lang}/docs/foundations/material/`,
      type: "quick",
      content: zh ? "材质" : "Material",
      hint: f,
      iconKey: "material",
    },
    {
      id: "quick-motion",
      url: `/${lang}/docs/foundations/motion/`,
      type: "quick",
      content: zh ? "动效" : "Motion",
      hint: f,
      iconKey: "motion",
    },
    {
      id: "quick-typography",
      url: `/${lang}/docs/foundations/typography/`,
      type: "quick",
      content: zh ? "字体" : "Typography",
      hint: f,
      iconKey: "typography",
    },
    {
      id: "quick-button",
      url: `/${lang}/docs/components/button/`,
      type: "quick",
      content: "Button",
      hint: c,
      iconKey: "component",
    },
    {
      id: "quick-dialog",
      url: `/${lang}/docs/components/dialog/`,
      type: "quick",
      content: "Dialog",
      hint: c,
      iconKey: "component",
    },
    {
      id: "quick-select",
      url: `/${lang}/docs/components/select/`,
      type: "quick",
      content: "Select",
      hint: c,
      iconKey: "component",
    },
    {
      id: "quick-table",
      url: `/${lang}/docs/components/table/`,
      type: "quick",
      content: "Table",
      hint: c,
      iconKey: "component",
    },
    {
      id: "quick-icons",
      url: `/${lang}/icons/`,
      type: "quick",
      content: UI[lang].icons,
      hint: zh ? "图标库" : "Library",
      iconKey: "icons",
    },
    {
      id: "quick-avatars",
      url: `/${lang}/avatars/`,
      type: "quick",
      content: UI[lang].avatars,
      hint: zh ? "头像工坊" : "Studio",
      iconKey: "avatars",
    },
  ];
}

export interface DocsSearchTriggerProps {
  onClick: () => void;
  compact?: boolean;
  className?: string;
}

/** Trigger button for the shared DocsSearch dialog. */
export function DocsSearchTrigger({
  onClick,
  compact = false,
  className,
}: DocsSearchTriggerProps) {
  const t = UI[useDocsLang()];
  if (compact) {
    return (
      <IconButton
        label={t.searchDocs}
        variant="ghost"
        size="sm"
        onClick={onClick}
        className={className}
      >
        <SearchIcon aria-hidden />
      </IconButton>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t.searchDocs}
      className={
        "material-field flex h-9 w-full min-w-0 items-center gap-2 rounded-full px-3 text-sm text-muted-foreground " +
        "transition-colors duration-(--duration-press) hover:text-foreground " +
        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring " +
        (className ?? "")
      }
    >
      <SearchIcon aria-hidden className="size-4 shrink-0" />
      <span className="flex-1 truncate text-start">{t.search}</span>
      <span className="flex shrink-0 items-center gap-0.5">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}

export interface DocsSearchProps {
  className?: string;
  /** Render only the icon button trigger when uncontrolled. */
  compact?: boolean;
  /** Controlled open state so multiple triggers share one dialog & hotkey. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Hide built-in trigger when triggers are rendered separately. */
  hideTrigger?: boolean;
  /** Register the global ⌘K / Ctrl+K shortcut listener. Defaults to true. */
  enableHotkey?: boolean;
}

/**
 * The docs search: Sunbeam's Command palette backed by Fumadocs' static
 * multilingual search index, with curated quick links when the query is empty.
 */
export function DocsSearch({
  className,
  compact = false,
  open: controlledOpen,
  onOpenChange,
  hideTrigger = false,
  enableHotkey = true,
}: DocsSearchProps) {
  const lang = useDocsLang();
  const t = UI[lang];
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    if (controlledOpen === undefined) setInternalOpen(resolved);
    onOpenChange?.(resolved);
  };

  const { search, setSearch, query } = useDocsSearchState(lang);
  const trimmed = search.trim();
  const isEmpty = trimmed.length === 0;

  const toggleRef = useRef<() => void>(() => {});
  toggleRef.current = () => {
    const next = !open;
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!enableHotkey) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enableHotkey]);

  const quickLinks = useMemo(() => getQuickLinks(lang), [lang]);

  // Rows of tables are left out so the palette stays scannable.
  const hits: SearchEntry[] = useMemo(() => {
    if (isEmpty) return [];
    return (query.data?.items ?? [])
      .filter((item): item is Extract<typeof item, { url: string }> => "url" in item)
      .map((item) => ({
        id: item.id,
        url: item.url,
        type: item.type,
        content: plain(item.content),
        iconKey: item.type,
      }))
      .filter((hit) => hit.content.trim().length > 0);
  }, [isEmpty, query.data?.items]);

  const entries: SearchEntry[] = isEmpty ? quickLinks : hits;

  const handleSelect = (entry: SearchEntry) => {
    setOpen(false);
    setSearch("");
    router.push(entry.url);
  };

  return (
    <>
      {hideTrigger ? null : (
        <DocsSearchTrigger
          compact={compact}
          className={className}
          onClick={() => setOpen(true)}
        />
      )}
      <Command
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setSearch("");
        }}
        items={entries}
        label={t.searchDocs}
        placeholder={t.searchPlaceholder}
        empty={
          !isEmpty && query.isLoading ? (
            <span className="inline-flex items-center gap-2">
              <Spinner size="sm" />
              <span>{t.search}</span>
            </span>
          ) : !isEmpty ? (
            t.noResults
          ) : undefined
        }
        value={search}
        onValueChange={(value: string) => setSearch(value)}
        filter={null}
        itemToStringValue={(item: SearchEntry) => item.content}
        footer={
          <>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span>{t.run}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>Esc</Kbd>
              <span>{t.close}</span>
            </span>
            <span className="ms-auto hidden items-center gap-1.5 sm:flex">
              <span className="text-muted-foreground">{t.searchHints}</span>
            </span>
          </>
        }
      >
        {isEmpty ? (
          <p className="mb-1.5 px-4 pt-2.5 pb-1 text-xs font-medium text-muted-foreground">
            {t.quickLinks}
          </p>
        ) : null}
        <CommandList className="px-2 py-1.5">
          {(entry: SearchEntry) => {
            const Icon = ICONS[entry.iconKey ?? "page"];
            const indented = entry.type === "heading" || entry.type === "text";
            return (
              <CommandItem
                key={entry.id}
                value={entry}
                onClick={() => handleSelect(entry)}
                className={
                  indented
                    ? "rounded-continuous-md ps-7 pe-2"
                    : entry.type === "page"
                      ? "rounded-continuous-md px-2 font-medium"
                      : "rounded-continuous-md px-2"
                }
              >
                <Icon aria-hidden className="shrink-0 text-muted-foreground" />
                <span className="truncate">{entry.content}</span>
                {entry.hint ? (
                  <span className="ms-auto shrink-0 ps-4 text-xs text-muted-foreground">
                    {entry.hint}
                  </span>
                ) : null}
              </CommandItem>
            );
          }}
        </CommandList>
      </Command>
    </>
  );
}

function useDocsSearchState(locale: string) {
  const query = useStaticSearch({ locale });
  return { search: query.search, setSearch: query.onSearchChange, query };
}
