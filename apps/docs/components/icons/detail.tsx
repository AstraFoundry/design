"use client";

import { Button, Panel, Segmented } from "@astrafoundry/design/ui";
import { iconCatalog, iconCategories } from "@astrafoundry/design/icons/catalog";
import {
  CheckIcon,
  ChevronRightIcon,
  CopyIcon,
  DownloadIcon,
} from "@astrafoundry/design/icons";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useDocsLang } from "@/components/lang";
import { ICON_COPY, iconIssueUrl, iconSourceUrl } from "@/lib/icon-copy";
import { IconGrid, IconTile } from "./tile";

const SIZES = ["16", "20", "24", "48"] as const;
type Size = (typeof SIZES)[number];
type Surface = "flat" | "raised" | "dark";
type Lang = "react" | "go" | "svg";

function useFlash() {
  const [on, setOn] = useState<string | null>(null);
  return [
    on,
    (key: string) => {
      setOn(key);
      setTimeout(() => setOn((now) => (now === key ? null : now)), 1200);
    },
  ] as const;
}

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * An icon's page: a large preview on a chosen surface and size, copy and
 * download, its code for React, MyGo and SVG, its search words, and the
 * icons of its category.
 */
export function IconDetail({
  name,
  svg,
  code,
}: {
  name: string;
  svg: string;
  /** Each snippet, highlighted on the server. */
  code: Record<Lang, ReactNode>;
}) {
  const lang = useDocsLang();
  const t = ICON_COPY[lang];
  const icon = iconCatalog.find((each) => each.name === name)!;
  const { Icon } = icon;
  const [size, setSize] = useState<Size>("48");
  const [surface, setSurface] = useState<Surface>("raised");
  const [snippet, setSnippet] = useState<Lang>("react");
  const [flash, setFlash] = useFlash();
  const stage = useRef<HTMLDivElement>(null);
  const category = iconCategories[icon.category];
  const related = iconCatalog.filter(
    (other) => other.category === icon.category && other.name !== name,
  );

  const copy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setFlash(key);
  };

  // The PNG is drawn in the stage's text color, at 256px.
  const downloadPng = () => {
    const color = stage.current ? getComputedStyle(stage.current).color : "rgb(0, 0, 0)";
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      canvas.getContext("2d")!.drawImage(image, 0, 0, 256, 256);
      canvas.toBlob((blob) => blob && download(`${name}.png`, blob), "image/png");
    };
    const colored = svg
      .replace('fill="currentColor"', `fill="${color}"`)
      .replace('width="24" height="24"', 'width="256" height="256"');
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(colored)}`;
  };

  const preview = (
    <div
      ref={stage}
      className="relative flex min-h-80 flex-col items-center justify-center gap-10 p-6 pt-16 sm:min-h-96"
    >
      <div className="grid size-28 place-items-center">
        <Icon size={Number(size)} aria-hidden />
      </div>
      <div className="flex items-end gap-6 text-muted-foreground">
        {[16, 18, 20, 24].map((px) => (
          <div key={px} className="flex flex-col items-center gap-2">
            <Icon size={px} aria-hidden className="text-foreground" />
            <span className="text-[11px] tabular-nums">{px}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <main id="content" className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <nav
        aria-label={t.icons}
        className="flex items-center gap-1 text-sm text-muted-foreground"
      >
        <Link href={`/${lang}/icons/`} className="rounded hover:text-foreground">
          {t.icons}
        </Link>
        <ChevronRightIcon aria-hidden size={14} />
        <Link
          href={`/${lang}/icons/?category=${icon.category}`}
          className="rounded hover:text-foreground"
        >
          {category[lang]}
        </Link>
      </nav>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl tracking-tight sm:text-4xl">
          {name}
          <span className="ml-3 font-sans text-base text-muted-foreground">
            {icon.zh}
          </span>
        </h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => copy("svg", svg)}>
            {flash === "svg" ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
            {flash === "svg" ? t.copied : t.copySvg}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() =>
              download(`${name}.svg`, new Blob([svg], { type: "image/svg+xml" }))
            }
          >
            <DownloadIcon aria-hidden />
            SVG
          </Button>
          <Button variant="secondary" size="sm" onClick={downloadPng}>
            <DownloadIcon aria-hidden />
            PNG
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <section aria-label={t.preview} className="relative min-w-0">
          {surface === "flat" ? (
            <div className="rounded-continuous-2xl border border-border">{preview}</div>
          ) : (
            <Panel
              material={surface === "raised" ? "raised" : "flat"}
              scheme={surface === "dark" ? "dark" : undefined}
              className="rounded-continuous-2xl"
            >
              {preview}
            </Panel>
          )}
          <div className="absolute top-3 right-3 left-3 flex flex-wrap justify-between gap-2">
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
        </section>

        <section className="flex min-w-0 flex-col gap-4">
          <Segmented
            label={t.usage}
            value={snippet}
            onValueChange={setSnippet}
            options={[
              { value: "react", label: "React" },
              { value: "go", label: "MyGo" },
              { value: "svg", label: "SVG" },
            ]}
          />
          <div className="[&>div]:my-0">{code[snippet]}</div>
          <ul aria-label={t.words} className="flex flex-wrap gap-1.5">
            {icon.tags.map((word) => (
              <li key={word}>
                <Link
                  href={`/${lang}/icons/?q=${encodeURIComponent(word)}`}
                  className="inline-flex rounded-full bg-flat-face px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-(--duration-press) hover:bg-flat-face-pressed hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {word}
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex gap-4 text-xs text-muted-foreground">
            <a href={iconSourceUrl(name)} className="hover:text-foreground">
              {t.source} ↗
            </a>
            <a href={iconIssueUrl(name)} className="hover:text-foreground">
              {t.report} ↗
            </a>
          </p>
        </section>
      </div>

      {related.length ? (
        <section aria-labelledby="related" className="mt-14">
          <div className="flex items-baseline justify-between gap-3 px-1">
            <h2 id="related" className="text-sm font-medium">
              {category[lang]}
            </h2>
            <Link
              href={`/${lang}/icons/`}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {t.all} →
            </Link>
          </div>
          <div className="mt-3">
            <IconGrid>
              {related.map((other) => (
                <IconTile key={other.name} icon={other} lang={lang} size={20} />
              ))}
            </IconGrid>
          </div>
        </section>
      ) : null}
    </main>
  );
}
