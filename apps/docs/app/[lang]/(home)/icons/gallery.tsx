"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  categories,
  downloadSVG,
  filterIcons,
  items,
  loadPage,
  type Drawing,
} from "@astrafoundry/design/icons/_catalog";
import { Check } from "@astrafoundry/design/icons/check";
import { ChevronLeft } from "@astrafoundry/design/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/design/icons/chevron-right";
import { Copy } from "@astrafoundry/design/icons/copy";
import { Download } from "@astrafoundry/design/icons/download";
import { Moon } from "@astrafoundry/design/icons/moon";
import { RotateCcw } from "@astrafoundry/design/icons/rotate-ccw";
import { Search } from "@astrafoundry/design/icons/search";
import { Sun } from "@astrafoundry/design/icons/sun";
import { TriangleAlert } from "@astrafoundry/design/icons/triangle-alert";
import { X } from "@astrafoundry/design/icons/x";
import {
  Alert,
  AlertTitle,
  Badge,
  Button,
  Card,
  Container,
  cn,
  Drawer,
  DrawerDescription,
  DrawerPopup,
  DrawerTitle,
  Empty,
  IconButton,
  Input,
  InputGroup,
  InputGroupAddon,
  Panel,
  Segmented,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Slider,
  Tooltip,
  useReducedMotion,
} from "@astrafoundry/design";
import { CodeBlock } from "@/components/code-block";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

const PAGE_SIZE = 48;
const ALL = "__all__";
const DEFAULT_SIZE = 24;
const DEFAULT_WEIGHT = 1.25;

type CodeTarget = "React" | "Go" | "SVG";
type PreviewScheme = "light" | "dark";
type CopySlot = "code" | "name" | "code-error" | "name-error" | null;

const COLOR_SWATCHES = [
  { value: "", key: "auto" },
  { value: "#14110f", key: "#14110f" },
  { value: "#6c6660", key: "#6c6660" },
  { value: "#faf8f5", key: "#faf8f5" },
  { value: "#ffcc00", key: "#ffcc00" },
  { value: "#1f9e5e", key: "#1f9e5e" },
  { value: "#335ddb", key: "#335ddb" },
  { value: "#e03f1f", key: "#e03f1f" },
] as const;

function normalizeHex(raw: string): string | null {
  const cleaned = raw.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const [r, g, b] = cleaned;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return null;
}

function formatRgbCall(hex: string): string {
  const normalized = normalizeHex(hex);
  if (!normalized) return "";
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return `.TextColor(ui.RGB(${r}, ${g}, ${b}))`;
}

export function IconGallery({ lang }: { lang: DocsLang }) {
  const t = UI[lang];
  const locale = lang === "zh" ? "zh-CN" : "en-US";
  const reducedMotion = useReducedMotion();

  const nf = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.id, c[lang]])),
    [lang],
  );
  const categoryItems = useMemo(() => {
    const record: Record<string, string> = { [ALL]: t.iconsAllCategories };
    for (const c of categories) {
      record[c.id] = c[lang];
    }
    return record;
  }, [lang, t.iconsAllCategories]);
  const kindItems = useMemo<Record<string, string>>(
    () => ({
      [ALL]: t.iconsAllTypes,
      base: t.iconsTypeBase,
      variants: t.iconsTypeVariants,
    }),
    [t.iconsAllTypes, t.iconsTypeBase, t.iconsTypeVariants],
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [kind, setKind] = useState("");
  const [page, setPage] = useState(0);
  const [selection, setSelection] = useState("globe");
  const [hovered, setHovered] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cacheRef = useRef(new Map<number, Drawing[]>());
  const [drawings, setDrawings] = useState(() => new Map<string, Drawing>());
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  const [weight, setWeight] = useState(DEFAULT_WEIGHT);
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [color, setColor] = useState("");
  const [hexDraft, setHexDraft] = useState("");
  const [previewScheme, setPreviewScheme] = useState<PreviewScheme>("light");
  const schemeTouchedRef = useRef(false);

  const [target, setTarget] = useState<CodeTarget>("React");
  const [copySlot, setCopySlot] = useState<CopySlot>(null);
  const [replay, setReplay] = useState(0);

  // Sync preview stage with initial page color scheme without hydration mismatch.
  useEffect(() => {
    if (!schemeTouchedRef.current && document.documentElement.classList.contains("dark")) {
      setPreviewScheme("dark");
    }
  }, []);

  useEffect(() => {
    if (!replay) return;
    const timer = window.setTimeout(() => setReplay(0), 2200);
    return () => window.clearTimeout(timer);
  }, [replay]);

  useEffect(() => {
    if (!copySlot) return;
    const timer = window.setTimeout(() => setCopySlot(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copySlot]);

  const results = useMemo(
    () => filterIcons(items, { query, category, kind }),
    [query, category, kind],
  );
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const rows = useMemo(
    () => results.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE),
    [results, safePage],
  );
  const neededPages = useMemo(
    () => [...new Set(rows.map((r) => r.page))],
    [rows],
  );
  const current = rows.find((r) => r.name === selection) ?? rows[0];
  const hasActiveFilters = Boolean(query || category || kind);

  useEffect(() => {
    if (neededPages.length === 0) {
      setLoading(false);
      setFailed(false);
      return;
    }

    const collectFromCache = () => {
      const next = new Map<string, Drawing>();
      for (const p of neededPages) {
        for (const row of cacheRef.current.get(p) ?? []) {
          next.set(row.name, row);
        }
      }
      return next;
    };

    const missing = neededPages.filter((p) => !cacheRef.current.has(p));
    if (missing.length === 0) {
      setDrawings(collectFromCache());
      setLoading(false);
      setFailed(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFailed(false);

    Promise.all(
      missing.map(async (p) => {
        const entries = await loadPage(p);
        return [p, entries] as const;
      }),
    )
      .then((loaded) => {
        if (cancelled) return;
        for (const [p, entries] of loaded) {
          cacheRef.current.set(p, entries);
        }
        setDrawings(collectFromCache());
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setFailed(true);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [neededPages, retry]);

  const chosen = current ? drawings.get(current.name) : undefined;
  const activeCountText = t.iconsCountFormat
    .replace("{icons}", nf.format(items.length))
    .replace("{categories}", nf.format(categories.length));
  const pageStatusText = t.iconsPageLabel
    .replace("{page}", nf.format(safePage + 1))
    .replace("{total}", nf.format(totalPages));

  const snippet = useMemo(() => {
    if (!current) return "";
    if (target === "React") {
      const colorProp = color ? ` color="${color}"` : "";
      return `import { ${current.symbol} } from "@astrafoundry/design/icons/${current.name}";\n\n<${current.symbol} size={${size}} strokeWidth={${weight}}${colorProp} animated />`;
    }
    if (target === "Go") {
      const tintCode = color ? formatRgbCall(color) : "";
      return `import "github.com/AstraFoundry/design/packages/mygo/icons"\n\nui.Icon(c, icons.${current.symbol}.SVG(${weight})).Size(${size}, ${size})${tintCode}`;
    }
    return chosen ? downloadSVG(chosen, size, weight, color) : "";
  }, [current, chosen, target, size, weight, color]);

  const copyLabel =
    copySlot === "code"
      ? t.copied
      : copySlot === "code-error"
        ? t.iconsManualCopy
        : target === "React"
          ? t.iconsCopyReact
          : target === "Go"
            ? t.iconsCopyGo
            : t.iconsCopySvg;

  const copyNameLabel =
    copySlot === "name"
      ? t.copied
      : copySlot === "name-error"
        ? t.iconsManualCopy
        : t.iconsCopyName;

  async function copyText(text: string, kindSlot: "code" | "name") {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopySlot(kindSlot);
    } catch {
      setCopySlot(kindSlot === "code" ? "code-error" : "name-error");
    }
  }

  function resetFilters() {
    setQuery("");
    setCategory("");
    setKind("");
    setPage(0);
  }

  function resetInspector() {
    setColor("");
    setHexDraft("");
    setWeight(DEFAULT_WEIGHT);
    setSize(DEFAULT_SIZE);
  }

  function retryLoad() {
    for (const p of neededPages) {
      cacheRef.current.delete(p);
    }
    setRetry((n) => n + 1);
  }

  function saveSvg() {
    if (!chosen) return;
    const svg = downloadSVG(chosen, size, weight, color);
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${chosen.name}.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const codeOptions = useMemo(
    () => [
      { value: "React" as const, label: "React" },
      { value: "Go" as const, label: "Go" },
      { value: "SVG" as const, label: "SVG" },
    ],
    [],
  );
  const schemeOptions = useMemo(
    () => [
      {
        value: "light" as const,
        label: t.iconsPreviewLight,
        icon: <Sun aria-hidden />,
      },
      {
        value: "dark" as const,
        label: t.iconsPreviewDark,
        icon: <Moon aria-hidden />,
      },
    ],
    [t.iconsPreviewLight, t.iconsPreviewDark],
  );

  const stageSize = Math.min(84, Math.max(48, size * 2));

  const renderInspectorBody = (inDrawer: boolean) => {
    if (!current || !chosen) return null;
    const categoryLabel = categoryMap.get(current.category) ?? current.category;
    return (
      <div className="flex flex-col gap-3">
        <div className={cn("flex items-start justify-between gap-2", inDrawer && "pe-10")}>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              {inDrawer ? (
                <DrawerTitle className="truncate pr-0 font-mono text-base font-medium text-foreground">
                  {chosen.name}
                </DrawerTitle>
              ) : (
                <h2 className="truncate font-mono text-base font-medium text-foreground">
                  {chosen.name}
                </h2>
              )}
              <Tooltip content={copyNameLabel}>
                <IconButton
                  label={copyNameLabel}
                  variant="ghost"
                  size="sm"
                  className="shrink-0"
                  onClick={() => void copyText(current.name, "name")}
                >
                  {copySlot === "name" ? <Check aria-hidden /> : <Copy aria-hidden />}
                </IconButton>
              </Tooltip>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <Badge variant="soft">{categoryLabel}</Badge>
              {current.zh && lang === "zh" ? (
                inDrawer ? (
                  <DrawerDescription className="text-xs text-muted-foreground">
                    {current.zh}
                  </DrawerDescription>
                ) : (
                  <span className="text-xs text-muted-foreground">{current.zh}</span>
                )
              ) : inDrawer ? (
                <DrawerDescription className="sr-only">
                  {t.iconsSubtitle}
                </DrawerDescription>
              ) : null}
            </div>
          </div>
          {!inDrawer ? (
            <Tooltip content={t.iconsReplay}>
              <IconButton
                label={t.iconsReplay}
                variant="ghost"
                size="sm"
                className="-me-2 shrink-0"
                onClick={() => setReplay((n) => n + 1)}
              >
                <RotateCcw aria-hidden />
              </IconButton>
            </Tooltip>
          ) : null}
        </div>

        <div
          className={cn(
            "relative flex h-32 w-full flex-col items-center justify-center overflow-hidden rounded-continuous-xl text-foreground",
            previewScheme === "dark" ? "dark bg-background" : "light bg-background",
          )}
        >
          <div className="material-well flex size-full items-center justify-center p-3">
            <button
              type="button"
              aria-label={t.iconsReplay}
              onClick={() => setReplay((n) => n + 1)}
              className="flex size-full items-center justify-center rounded-continuous-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <chosen.Icon
                key={`${chosen.name}-${replay}`}
                size={stageSize}
                strokeWidth={weight}
                color={color || undefined}
                animated={!reducedMotion}
                active={Boolean(replay)}
              />
            </button>
          </div>
          <div className="absolute bottom-2 end-2 flex items-center gap-1.5">
            {inDrawer ? (
              <Tooltip content={t.iconsReplay}>
                <IconButton
                  label={t.iconsReplay}
                  variant="secondary"
                  size="md"
                  onClick={() => setReplay((n) => n + 1)}
                >
                  <RotateCcw aria-hidden />
                </IconButton>
              </Tooltip>
            ) : null}
            <Segmented
              label={t.theme}
              options={schemeOptions}
              value={previewScheme}
              iconOnly
              onValueChange={(next) => {
                schemeTouchedRef.current = true;
                setPreviewScheme(next);
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-foreground">{t.iconsStrokeLabel}</span>
              <output className="font-mono text-xs text-muted-foreground tabular-nums">
                {weight.toFixed(2)}
              </output>
            </div>
            <Slider
              aria-label={t.iconsStrokeLabel}
              min={0.85}
              max={1.5}
              step={0.05}
              value={weight}
              onValueChange={(next) => {
                const val = Array.isArray(next) ? next[0] : next;
                if (typeof val === "number" && Number.isFinite(val)) {
                  setWeight(Number(val.toFixed(2)));
                }
              }}
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-foreground">{t.iconsSizeLabel}</span>
              <output className="font-mono text-xs text-muted-foreground tabular-nums">
                {nf.format(size)}px
              </output>
            </div>
            <Slider
              aria-label={t.iconsSizeLabel}
              min={16}
              max={48}
              step={4}
              value={size}
              onValueChange={(next) => {
                const val = Array.isArray(next) ? next[0] : next;
                if (typeof val === "number" && Number.isFinite(val)) {
                  setSize(Math.round(val));
                }
              }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium text-foreground">{t.iconsColorLabel}</span>
              <Button
                variant="ghost"
                size="sm"
                className="-me-3"
                onClick={resetInspector}
              >
                {t.iconsReset}
              </Button>
            </div>
            <div
              role="radiogroup"
              aria-label={t.iconsColorLabel}
              className="-ms-1 flex flex-wrap items-center gap-0.5"
            >
              {COLOR_SWATCHES.map((swatch) => {
                const active = color === swatch.value;
                const label = swatch.value ? swatch.value : t.iconsColorAuto;
                return (
                  <Tooltip key={swatch.key} content={label}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={label}
                      onClick={() => {
                        setColor(swatch.value);
                        setHexDraft(swatch.value ? swatch.value.slice(1) : "");
                      }}
                      className={cn(
                        "relative flex size-8 items-center justify-center rounded-full outline-none",
                        "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full transition-[box-shadow] duration-(--duration-press)",
                          active && "ring-[1.5px] ring-foreground",
                        )}
                      >
                        {swatch.value ? (
                          <span
                            className="size-4 rounded-full shadow-[inset_0_0_0_1px_var(--image-outline)]"
                            style={{ backgroundColor: swatch.value }}
                          />
                        ) : (
                          <span className="size-4 rounded-full border border-border bg-foreground" />
                        )}
                      </span>
                    </button>
                  </Tooltip>
                );
              })}
            </div>
            <InputGroup size="sm">
              <InputGroupAddon className="font-mono">#</InputGroupAddon>
              <Input
                aria-label={t.iconsColorLabel}
                placeholder={t.iconsColorAuto}
                value={hexDraft}
                maxLength={7}
                className="font-mono text-xs"
                onChange={(e) => {
                  const val = e.target.value.replace(/^#/, "");
                  setHexDraft(val);
                  if (!val.trim()) {
                    setColor("");
                    return;
                  }
                  const normalized = normalizeHex(val);
                  if (normalized) setColor(normalized);
                }}
              />
            </InputGroup>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <Segmented
              label={t.iconsCodeTargetLabel}
              options={codeOptions}
              value={target}
              onValueChange={setTarget}
            />
            <div className="flex shrink-0 items-center gap-1.5">
              <Tooltip content={copyLabel}>
                <IconButton
                  label={copyLabel}
                  variant="secondary"
                  size="md"
                  onClick={() => void copyText(snippet, "code")}
                >
                  {copySlot === "code" ? <Check aria-hidden /> : <Copy aria-hidden />}
                </IconButton>
              </Tooltip>
              <Tooltip content={t.iconsDownloadSvg}>
                <IconButton
                  label={t.iconsDownloadSvg}
                  variant="primary"
                  size="md"
                  onClick={saveSvg}
                >
                  <Download aria-hidden />
                </IconButton>
              </Tooltip>
            </div>
          </div>

          <div className="material-well max-h-24 overflow-auto rounded-continuous-xl">
            <CodeBlock
              variant="flush"
              actions="none"
              className="px-3 py-2.5 text-[11px] leading-relaxed"
            >
              <code>{snippet}</code>
            </CodeBlock>
          </div>
        </div>
      </div>
    );
  };

  const pager = totalPages > 1 ? (
    <div className="flex items-center justify-end gap-1.5">
      <IconButton
        label={t.previous}
        variant="ghost"
        size="sm"
        disabled={safePage <= 0}
        onClick={() => setPage(safePage - 1)}
      >
        <ChevronLeft aria-hidden className="rtl:rotate-180" />
      </IconButton>
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
        <Input
          key={safePage}
          size="sm"
          type="text"
          inputMode="numeric"
          aria-label={pageStatusText}
          defaultValue={String(safePage + 1)}
          className="w-12 px-1.5 text-center text-foreground tabular-nums"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.currentTarget.blur();
            } else if (e.key === "Escape") {
              e.currentTarget.value = String(safePage + 1);
              e.currentTarget.blur();
            }
          }}
          onBlur={(e) => {
            const parsed = Number.parseInt(e.currentTarget.value.trim(), 10);
            if (!Number.isFinite(parsed)) {
              e.currentTarget.value = String(safePage + 1);
              return;
            }
            const clamped = Math.min(totalPages, Math.max(1, parsed));
            e.currentTarget.value = String(clamped);
            if (clamped - 1 !== safePage) setPage(clamped - 1);
          }}
        />
        <span aria-hidden className="text-muted-foreground/70">
          /
        </span>
        <span className="min-w-8 text-start">{nf.format(totalPages)}</span>
      </div>
      <IconButton
        label={t.next}
        variant="ghost"
        size="sm"
        disabled={safePage + 1 >= totalPages}
        onClick={() => setPage(safePage + 1)}
      >
        <ChevronRight aria-hidden className="rtl:rotate-180" />
      </IconButton>
    </div>
  ) : null;

  return (
    <Container as="main" id="content" size="wide" className="py-9 sm:py-14">
      <header className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <h1 className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            {t.icons}
          </h1>
          <p className="text-sm text-muted-foreground">{activeCountText}</p>
        </div>
        {chosen ? (
          <Button
            variant="secondary"
            size="sm"
            className="lg:hidden"
            onClick={() => setDrawerOpen(true)}
          >
            <chosen.Icon
              size={16}
              strokeWidth={weight}
              color={color || undefined}
              animated={!reducedMotion}
            />
            <span className="max-w-36 truncate font-mono text-xs">{chosen.name}</span>
          </Button>
        ) : null}
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <InputGroup className="min-w-0 grow basis-full sm:basis-56">
              <InputGroupAddon>
                <Search aria-hidden />
              </InputGroupAddon>
              <Input
                type="search"
                value={query}
                aria-label={t.iconsSearchLabel}
                placeholder={t.iconsSearchPlaceholder}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
              />
              {query ? (
                <IconButton
                  label={t.iconsResetFilters}
                  variant="ghost"
                  size="sm"
                  className="-me-1.5 size-7"
                  onClick={() => {
                    setQuery("");
                    setPage(0);
                  }}
                >
                  <X aria-hidden className="size-3.5" />
                </IconButton>
              ) : null}
            </InputGroup>

            <Select
              items={categoryItems}
              value={category || ALL}
              onValueChange={(value) => {
                setCategory(value === ALL ? "" : (value ?? ""));
                setPage(0);
              }}
            >
              <SelectTrigger
                aria-label={t.iconsCategoryLabel}
                className="min-w-40 flex-1 sm:max-w-52"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                <SelectItem value={ALL}>{t.iconsAllCategories}</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c[lang]}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>

            <Select
              items={kindItems}
              value={kind || ALL}
              onValueChange={(value) => {
                setKind(value === ALL ? "" : (value ?? ""));
                setPage(0);
              }}
            >
              <SelectTrigger
                aria-label={t.iconsTypeLabel}
                className="min-w-36 sm:max-w-40"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectPopup>
                <SelectItem value={ALL}>{t.iconsAllTypes}</SelectItem>
                <SelectItem value="base">{t.iconsTypeBase}</SelectItem>
                <SelectItem value="variants">{t.iconsTypeVariants}</SelectItem>
              </SelectPopup>
            </Select>

            {hasActiveFilters ? (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                {t.iconsResetFilters}
              </Button>
            ) : null}
          </div>

          <div className="my-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span role="status" className="tabular-nums">
              {nf.format(results.length)} {t.iconsResultsLabel}
            </span>
            {pager}
          </div>

          {failed ? (
            <Alert
              tone="danger"
              icon={<TriangleAlert aria-hidden className="text-danger" />}
            >
              <AlertTitle>{t.iconsLoadError}</AlertTitle>
              <div className="mt-2">
                <Button variant="secondary" size="sm" onClick={retryLoad}>
                  {t.iconsRetry}
                </Button>
              </div>
            </Alert>
          ) : !rows.length ? (
            <Card emphasis="quiet" className="border-border bg-card">
              <Empty
                icon={<Search aria-hidden />}
                title={t.iconsEmptyTitle}
                description={t.iconsEmptyBody}
                action={
                  <Button variant="secondary" size="sm" onClick={resetFilters}>
                    {t.iconsResetFilters}
                  </Button>
                }
              />
            </Card>
          ) : loading ? (
            <div
              aria-busy="true"
              className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-6"
            >
              {Array.from({ length: rows.length }, (_, idx) => (
                <Skeleton key={idx} className="h-28 rounded-continuous-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 xl:grid-cols-6">
              {rows.map((row) => {
                const Icon = drawings.get(row.name)?.Icon;
                const isSelected = current?.name === row.name;
                return (
                  <button
                    key={row.name}
                    type="button"
                    disabled={!Icon}
                    title={row.zh && lang === "zh" ? `${row.name} (${row.zh})` : row.name}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHovered(row.name)}
                    onMouseLeave={() =>
                      setHovered((prev) => (prev === row.name ? null : prev))
                    }
                    onFocus={() => setHovered(row.name)}
                    onBlur={() =>
                      setHovered((prev) => (prev === row.name ? null : prev))
                    }
                    onClick={() => {
                      setSelection(row.name);
                      setReplay((n) => n + 1);
                      if (!window.matchMedia("(min-width: 64rem)").matches) {
                        setDrawerOpen(true);
                      }
                    }}
                    className="group flex h-28 min-w-0 flex-col items-center justify-start gap-1.5 rounded-continuous-2xl border border-border bg-card px-1.5 pt-5 pb-2 text-foreground transition-[background-color,border-color,box-shadow] duration-(--duration-press) ease-out outline-none hover:bg-flat-face-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-transparent aria-pressed:bg-flat-face-pressed disabled:opacity-50"
                  >
                    <span className="grid h-12 shrink-0 place-items-center">
                      {Icon ? (
                        <Icon
                          size={size}
                          color={color || undefined}
                          strokeWidth={weight}
                          animated={!reducedMotion}
                          active={
                            hovered === row.name || (isSelected && Boolean(replay)) || undefined
                          }
                        />
                      ) : (
                        <Skeleton className="size-6 rounded-md" />
                      )}
                    </span>
                    <span className="line-clamp-2 w-full break-words text-center font-mono text-xs leading-tight text-muted-foreground group-hover:text-foreground group-aria-pressed:text-foreground">
                      {row.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {totalPages > 1 && !failed && rows.length > 0 ? (
            <div className="mt-5 flex justify-end">{pager}</div>
          ) : null}
        </section>

        {chosen ? (
          <aside className="hidden min-w-0 lg:sticky lg:top-[4.5rem] lg:block">
            <Panel
              material="raised"
              className="max-h-[calc(100svh-5.5rem)] overflow-y-auto rounded-continuous-3xl p-4"
            >
              {renderInspectorBody(false)}
            </Panel>
          </aside>
        ) : null}
      </div>

      {chosen ? (
        <Drawer side="bottom" open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerPopup closeLabel={t.closeMenu} className="lg:hidden">
            {renderInspectorBody(true)}
          </DrawerPopup>
        </Drawer>
      ) : null}
    </Container>
  );
}
