"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  categories,
  items,
  loadPage,
  filterIcons,
  downloadSVG,
  type Drawing,
} from "@astrafoundry/design/icons/_catalog";
import { Search } from "@astrafoundry/design/icons/search";
import { Download } from "@astrafoundry/design/icons/download";
import { Copy } from "@astrafoundry/design/icons/copy";
import { ChevronLeft } from "@astrafoundry/design/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/design/icons/chevron-right";
import { Button } from "@astrafoundry/design/ui";
import type { DocsLang } from "@/lib/lang";

const count = 42;
const control = "min-w-0 rounded-full bg-muted px-4 py-2.5 text-sm text-foreground";
const load = async (pages: number[]) =>
  new Map((await Promise.all(pages.map(loadPage))).flat().map((row) => [row.name, row]));

export function IconGallery({ lang }: { lang: DocsLang }) {
  const inspector = useRef<HTMLElement>(null);
  const zh = lang === "zh";
  const [query, search] = useState(""),
    [category, selectCategory] = useState(""),
    [kind, setKind] = useState("");
  const [page, go] = useState(0),
    [selection, select] = useState("globe");
  const [drawings, setDrawings] = useState(new Map<string, Drawing>());
  const [retry, refresh] = useState(0),
    [failed, fail] = useState(false);
  const [weight, stroke] = useState(1.25),
    [size, resize] = useState(32),
    [color, tint] = useState("");
  const [target, language] = useState("React"),
    [status, notify] = useState("");
  const [replay, play] = useState(0);
  useEffect(() => {
    if (!replay) return;
    const t = setTimeout(() => play(0), 3000);
    return () => clearTimeout(t);
  }, [replay]);
  const results = useMemo(
    () => filterIcons(items, { query, category, kind }),
    [query, category, kind],
  );
  const total = Math.ceil(results.length / count);
  const rows = useMemo(
    () => results.slice(page * count, (page + 1) * count),
    [results, page],
  );
  const current = rows.find((r) => r.name === selection) ?? rows[0];
  useEffect(() => {
    let cancelled = false;
    fail(false);
    load([...new Set(rows.map((r) => r.page))]).then(
      (data) => {
        if (!cancelled) setDrawings(data);
      },
      () => {
        if (!cancelled) fail(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [rows, retry]);
  useEffect(() => {
    if (!status) return;
    const t = setTimeout(() => notify(""), 1800);
    return () => clearTimeout(t);
  }, [status]);
  const chosen = current && drawings.get(current.name);
  const tintCode = color
    ? `.TextColor(ui.RGB(${color
        .slice(1)
        .match(/../g)
        ?.map((n) => parseInt(n, 16))
        .join(", ")}))`
    : "";
  const snippet = current
    ? target === "React"
      ? `import { ${current.symbol} } from "@astrafoundry/design/icons/${current.name}";\n\n<${current.symbol} size={${size}} strokeWidth={${weight}}${color ? ' color="' + color + '"' : ""} animated />`
      : `import "github.com/AstraFoundry/design/packages/mygo/icons"\n\nui.Icon(c, icons.${current.symbol}.SVG(${weight})).Size(${size}, ${size})${tintCode}`
    : "";
  const reset = () => {
    search("");
    selectCategory("");
    setKind("");
    go(0);
  };
  function save() {
    if (!chosen) return;
    const a = document.createElement("a");
    const url = URL.createObjectURL(
      new Blob([downloadSVG(chosen, size, weight, color)], { type: "image/svg+xml" }),
    );
    a.href = url;
    a.download = chosen.name + ".svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const pages = total > 1 && (
    <div className="flex items-center gap-2">
      <button
        className="rounded-full p-2 hover:bg-muted disabled:opacity-30"
        aria-label={zh ? "上一页" : "Previous"}
        disabled={!page}
        onClick={() => go(page - 1)}
      >
        <ChevronLeft />
      </button>
      <input
        key={page}
        aria-label={zh ? "跳页" : "Page"}
        type="number"
        className="w-16 rounded-lg border border-border bg-background p-1 text-center"
        min={1}
        max={total}
        defaultValue={page + 1}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        onBlur={(e) => {
          const el = e.currentTarget;
          if (el.value && el.validity.valid) go(+el.value - 1);
          else el.value = String(page + 1);
        }}
      />{" "}
      / {total}
      <button
        className="rounded-full p-2 hover:bg-muted disabled:opacity-30"
        aria-label={zh ? "下一页" : "Next"}
        disabled={page + 1 >= total}
        onClick={() => go(page + 1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
  return (
    <main id="content" className="mx-auto w-full max-w-7xl px-4 py-9 sm:px-8 sm:py-14">
      <div className="mb-7 flex flex-wrap items-baseline gap-x-5 gap-y-2">
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          {zh ? "图标" : "Icons"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {zh
            ? "5,964 个图标 · 26 个分类 · 悬停或轻触预览动效"
            : "5,964 icons · 26 categories · Hover or tap to preview motion"}
        </p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <label
              className={control + " flex grow basis-full items-center gap-3 sm:basis-48"}
            >
              <Search size={18} />
              <input
                type="search"
                className="min-w-0 grow bg-transparent"
                value={query}
                aria-label={zh ? "搜索图标" : "Search icons"}
                placeholder={zh ? "搜索名称、用途或形状" : "Search by name, use or shape"}
                onChange={(e) => {
                  search(e.target.value);
                  go(0);
                }}
              />
            </label>
            <select
              className={control + " flex-1 sm:max-w-52"}
              value={category}
              aria-label={zh ? "分类" : "Category"}
              onChange={(e) => {
                selectCategory(e.target.value);
                go(0);
              }}
            >
              <option value="">{zh ? "全部分类" : "All categories"}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c[lang]}
                </option>
              ))}
            </select>
            <select
              className={control}
              aria-label={zh ? "类型" : "Type"}
              value={kind}
              onChange={(e) => {
                setKind(e.target.value);
                go(0);
              }}
            >
              <option value="">{zh ? "全部类型" : "All types"}</option>
              <option value="base">{zh ? "基础" : "Base"}</option>
              <option value="variants">{zh ? "变体" : "Variants"}</option>
            </select>
          </div>
          <div className="my-3 flex items-center justify-between text-sm text-muted-foreground">
            <span role="status">
              {results.length.toLocaleString("en")} {zh ? "项" : "results"}
            </span>
            {pages}
          </div>
          {failed ? (
            <Button onClick={() => refresh(retry + 1)}>
              {zh ? "重新加载" : "Retry"}
            </Button>
          ) : !rows.length ? (
            <Button onClick={reset}>{zh ? "清空筛选" : "Clear filters"}</Button>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2">
              {rows.map((row) => {
                const Icon = drawings.get(row.name)?.Icon;
                return (
                  <button
                    key={row.name}
                    disabled={!Icon}
                    title={row.zh || row.name}
                    aria-pressed={current.name === row.name}
                    onClick={() => {
                      select(row.name);
                      play(replay + 1);
                      if (!window.matchMedia("(min-width: 64rem)").matches)
                        inspector.current?.scrollIntoView({ block: "nearest" });
                    }}
                    className="flex h-28 min-w-0 flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card hover:bg-muted aria-pressed:border-foreground"
                  >
                    <span className="grid h-12 place-items-center">
                      {Icon && (
                        <Icon
                          size={size}
                          color={color || undefined}
                          strokeWidth={weight}
                        />
                      )}
                    </span>
                    <span className="line-clamp-2 w-full px-1 font-mono text-[10px] leading-3 break-all">
                      {row.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>
        {chosen && (
          <section
            ref={inspector}
            className="min-w-0 scroll-mt-16 rounded-3xl border border-border bg-card p-5 lg:sticky lg:top-20"
          >
            <button
              className="flex h-40 w-full items-center justify-center rounded-2xl bg-muted"
              aria-label={zh ? "重播" : "Replay"}
              onClick={() => play(replay + 1)}
            >
              <chosen.Icon
                key={replay}
                size={94}
                strokeWidth={weight}
                color={color || undefined}
                active={!!replay}
              />
            </button>
            <h2 className="mt-4 mb-5 text-lg font-medium break-all">{chosen.name}</h2>
            <div className="grid gap-4 text-sm">
              <label className="flex items-center gap-3">
                {zh ? "线宽" : "Stroke"}
                <input
                  className="min-w-0 flex-1 accent-current"
                  type="range"
                  min=".85"
                  max="1.5"
                  step="any"
                  value={weight}
                  onChange={(e) => stroke(+e.target.valueAsNumber.toFixed(3))}
                />
                <output className="w-12 text-right tabular-nums">{weight}</output>
              </label>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  {zh ? "颜色" : "Color"}
                  <input
                    type="color"
                    value={color || "#14120e"}
                    onChange={(e) => tint(e.target.value)}
                    className="size-7 cursor-pointer"
                  />
                  {color || (zh ? "自动" : "Auto")}
                </label>
                <button
                  className="text-muted-foreground underline"
                  onClick={() => {
                    tint("");
                    stroke(1.25);
                    resize(32);
                  }}
                >
                  {zh ? "重置" : "Reset"}
                </button>
              </div>
              <div className="flex items-center justify-between">
                {zh ? "尺寸" : "Size"}
                {[16, 24, 32, 40, 48].map((v) => (
                  <button
                    key={v}
                    className="rounded-full px-2.5 py-1 aria-pressed:bg-muted"
                    aria-pressed={v === size}
                    onClick={() => resize(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <Button onClick={save}>
                <Download /> {zh ? "下载 SVG" : "Download SVG"}
              </Button>
              <div className="flex items-center gap-3">
                {["React", "MyGO"].map((t) => (
                  <button
                    key={t}
                    aria-pressed={target === t}
                    onClick={() => language(t)}
                    className="text-muted-foreground aria-pressed:text-foreground aria-pressed:underline"
                  >
                    {t}
                  </button>
                ))}
                <button
                  className="ml-auto flex items-center gap-1"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(snippet);
                      notify(zh ? "已复制" : "Copied");
                    } catch {
                      notify(zh ? "请手动复制" : "Select code");
                    }
                  }}
                >
                  <Copy />
                  {status || (zh ? "复制" : "Copy")}
                </button>
              </div>
              <pre className="rounded-xl bg-muted p-3 font-mono text-xs break-all whitespace-pre-wrap">
                {snippet}
              </pre>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
