"use client";

import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { Bell } from "@astrafoundry/design/icons/bell";
import { Bookmark } from "@astrafoundry/design/icons/bookmark";
import { Calendar } from "@astrafoundry/design/icons/calendar";
import { Camera } from "@astrafoundry/design/icons/camera";
import { Check } from "@astrafoundry/design/icons/check";
import { CircleCheck } from "@astrafoundry/design/icons/circle-check";
import { Clock } from "@astrafoundry/design/icons/clock";
import { Cloud } from "@astrafoundry/design/icons/cloud";
import { Code } from "@astrafoundry/design/icons/code";
import { ColorSwatch } from "@astrafoundry/design/icons/color-swatch";
import { Command } from "@astrafoundry/design/icons/command";
import { Compass } from "@astrafoundry/design/icons/compass";
import { Copy } from "@astrafoundry/design/icons/copy";
import { Download } from "@astrafoundry/design/icons/download";
import { Folder } from "@astrafoundry/design/icons/folder";
import { Globe } from "@astrafoundry/design/icons/globe";
import { Heart } from "@astrafoundry/design/icons/heart";
import { Key } from "@astrafoundry/design/icons/key";
import { Layers } from "@astrafoundry/design/icons/layers";
import { Moon } from "@astrafoundry/design/icons/moon";
import { Palette } from "@astrafoundry/design/icons/palette";
import { Search } from "@astrafoundry/design/icons/search";
import { Sliders } from "@astrafoundry/design/icons/sliders";
import { Sun } from "@astrafoundry/design/icons/sun";
import type { SunbeamIcon } from "@astrafoundry/design/icons/runtime";
import {
  Badge,
  Label,
  LinkButton,
  Slider,
  Switch,
  Tooltip,
  useToast,
} from "@astrafoundry/design/ui";
import Link from "next/link";
import { useState } from "react";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

const SAMPLE_ICONS: readonly { slug: string; name: string; Icon: SunbeamIcon }[] = [
  { slug: "search", name: "Search", Icon: Search },
  { slug: "command", name: "Command", Icon: Command },
  { slug: "layers", name: "Layers", Icon: Layers },
  { slug: "color-swatch", name: "ColorSwatch", Icon: ColorSwatch },
  { slug: "palette", name: "Palette", Icon: Palette },
  { slug: "sliders", name: "Sliders", Icon: Sliders },
  { slug: "sun", name: "Sun", Icon: Sun },
  { slug: "moon", name: "Moon", Icon: Moon },
  { slug: "bell", name: "Bell", Icon: Bell },
  { slug: "bookmark", name: "Bookmark", Icon: Bookmark },
  { slug: "calendar", name: "Calendar", Icon: Calendar },
  { slug: "camera", name: "Camera", Icon: Camera },
  { slug: "check", name: "Check", Icon: Check },
  { slug: "circle-check", name: "CircleCheck", Icon: CircleCheck },
  { slug: "clock", name: "Clock", Icon: Clock },
  { slug: "cloud", name: "Cloud", Icon: Cloud },
  { slug: "code", name: "Code", Icon: Code },
  { slug: "compass", name: "Compass", Icon: Compass },
  { slug: "copy", name: "Copy", Icon: Copy },
  { slug: "download", name: "Download", Icon: Download },
  { slug: "folder", name: "Folder", Icon: Folder },
  { slug: "globe", name: "Globe", Icon: Globe },
  { slug: "heart", name: "Heart", Icon: Heart },
  { slug: "key", name: "Key", Icon: Key },
];

const COPY = {
  zh: {
    hoverMotion: "悬停动效",
    copyImport: "复制导入语句",
    copiedImport: "已复制导入语句",
    countPill: "{icons} 图标 · {categories} 分类",
    hint: "点击任意图标复制按需导入代码。",
  },
  en: {
    hoverMotion: "Hover motion",
    copyImport: "Copy import",
    copiedImport: "Import copied",
    countPill: "{icons} icons · {categories} categories",
    hint: "Select any tile to copy its tree-shakeable import.",
  },
} as const;

/** Live preview grid of 24 Sunbeam icons with interactive strokeWeight and motion toggle. */
export function IconsPreviewBand({
  lang,
  iconCount,
  categoryCount,
}: {
  lang: DocsLang;
  iconCount: number;
  categoryCount: number;
}) {
  const ui = UI[lang];
  const t = COPY[lang];
  const toast = useToast();
  const locale = lang === "zh" ? "zh-CN" : "en-US";
  const [strokeWidth, setStrokeWidth] = useState(1.25);
  const [animated, setAnimated] = useState(true);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const countLabel = t.countPill
    .replace("{icons}", iconCount.toLocaleString(locale))
    .replace("{categories}", categoryCount.toLocaleString(locale));

  async function onCopyIcon(slug: string, name: string) {
    const snippet = `import { ${name} } from "@astrafoundry/design/icons/${slug}";`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedSlug(slug);
      toast.add({ title: t.copiedImport, description: snippet, type: "success" });
      setTimeout(() => {
        setCopiedSlug((prev) => (prev === slug ? null : prev));
      }, 1600);
    } catch {
      toast.add({ title: t.copyImport, description: snippet, type: "info" });
    }
  }

  return (
    <div className="mt-10 flex flex-col gap-6 border-t border-border pt-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="outline" className="font-mono tabular-nums">
            {countLabel}
          </Badge>
          <span className="text-sm text-muted-foreground">{t.hint}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              {ui.iconsStrokeLabel}
            </span>
            <Slider
              aria-label={ui.iconsStrokeLabel}
              value={strokeWidth}
              min={0.85}
              max={1.5}
              step={0.05}
              className="w-28"
              onValueChange={(value) => {
                const next = Array.isArray(value) ? value[0] : value;
                if (typeof next === "number") setStrokeWidth(next);
              }}
            />
            <span className="w-8 font-mono text-xs text-foreground tabular-nums">
              {strokeWidth.toFixed(2)}
            </span>
          </div>
          <Label htmlFor="home-icons-animated" className="cursor-pointer gap-2 text-xs">
            <Switch
              id="home-icons-animated"
              size="sm"
              checked={animated}
              onCheckedChange={setAnimated}
            />
            {t.hoverMotion}
          </Label>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {SAMPLE_ICONS.map(({ slug, name, Icon }) => {
          const isCopied = copiedSlug === slug;
          return (
            <Tooltip key={slug} content={`${slug} · ${t.copyImport}`}>
              <button
                type="button"
                onClick={() => onCopyIcon(slug, name)}
                aria-label={`${slug}: ${t.copyImport}`}
                className="group flex flex-col items-center justify-center gap-2 rounded-continuous-xl border border-border bg-card px-2 py-4 text-foreground transition-[background-color,border-color,scale] duration-(--duration-press) ease-out hover:border-foreground/30 hover:bg-flat-face-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {isCopied ? (
                  <Check aria-hidden className="size-5 text-success" />
                ) : (
                  <Icon
                    aria-hidden
                    size={22}
                    strokeWidth={strokeWidth}
                    animated={animated}
                  />
                )}
                <span className="max-w-full truncate font-mono text-xs text-muted-foreground group-hover:text-foreground">
                  {slug}
                </span>
              </button>
            </Tooltip>
          );
        })}
      </div>

      <div className="flex justify-start">
        <LinkButton
          as={Link}
          href={`/${lang}/icons/`}
          prefetch={false}
          variant="secondary"
        >
          {ui.homeBrowseIcons}
          <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
        </LinkButton>
      </div>
    </div>
  );
}
