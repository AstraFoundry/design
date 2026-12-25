"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "@astrafoundry/icons/check";
import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { Circle } from "@astrafoundry/icons/circle";
import { Copy } from "@astrafoundry/icons/copy";
import { Download } from "@astrafoundry/icons/download";
import { Lock } from "@astrafoundry/icons/lock";
import { LockOpen } from "@astrafoundry/icons/lock-open";
import { RotateCcw } from "@astrafoundry/icons/rotate-ccw";
import { Shuffle } from "@astrafoundry/icons/shuffle";
import { Square } from "@astrafoundry/icons/square";
import { Squircle } from "@astrafoundry/icons/squircle";
import {
  Button,
  Container,
  IconButton,
  Input,
  Panel,
  Segmented,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Separator,
  Tooltip,
  cn,
  useReducedMotion,
} from "@astrafoundry/design";
import {
  AVATAR_SAMPLES,
  GROUP_LABELS,
  OPTION_LABELS,
  TRAIT_GROUPS,
  TRAIT_LABELS,
  avatarCode,
  avatarTraits,
  avatarURL,
  isAvatarCode,
  isTraitAvailable,
  options,
  palettes,
  parseAvatarCode,
  randomSeed,
  renderPortraitToCanvas,
  type AvatarOverrides,
  type AvatarTraits,
  type PaletteKey,
  type TraitGroupKey,
  type TraitKey,
} from "@/lib/avatars";
import type { DocsLang } from "@/lib/lang";
import { AvatarCloud } from "./avatar-cloud";
import { COPY } from "./copy";
import { SwatchGroup, type SwatchOption } from "./swatches";

type Shape = "circle" | "rounded" | "square";
type CopyState = "idle" | "copied" | "error";
type StudioMode = "customize" | "pick";

const GROUP_KEYS: readonly TraitGroupKey[] = ["style", "face", "outfit", "color"];
const SCALE_SIZES = [20, 32, 48, 64] as const;
const ALL_TRAIT_KEYS = Object.keys(options) as TraitKey[];
const TOTAL_TRAIT_COUNT = ALL_TRAIT_KEYS.length;

const SHAPE_CLASS: Record<Shape, string> = {
  circle: "rounded-full",
  rounded: "rounded-[26%]",
  square: "rounded-none",
};

const COMPACT_SEGMENT_TRAITS = new Set<TraitKey>([
  "frame",
  "dye",
  "eyes",
  "cheeks",
  "glasses",
  "earrings",
]);

function isPaletteKey(key: TraitKey): key is PaletteKey {
  return key in palettes;
}

function isTraitVisible(key: TraitKey, traits: AvatarTraits): boolean {
  if (!isTraitAvailable(key, traits)) return false;
  if (key === "eyeColor" && traits.eyes === "happy") return false;
  return true;
}

function getOptionValues<K extends TraitKey>(key: K): readonly AvatarTraits[K][] {
  return options[key];
}

function getOptionLabel<K extends TraitKey>(
  key: K,
  value: AvatarTraits[K],
  lang: DocsLang,
): string {
  const labels = OPTION_LABELS[key] as Readonly<
    Record<string, { readonly zh: string; readonly en: string }>
  >;
  return labels[value]?.[lang] ?? value;
}

function getSwatchOptions(key: PaletteKey, lang: DocsLang): SwatchOption[] {
  const palette = palettes[key] as Readonly<Record<string, string | null>>;
  return getOptionValues(key).map((value) => ({
    value,
    label: getOptionLabel(key, value, lang),
    hex: palette[value] ?? null,
  }));
}

function sanitizeFilename(seed: string): string {
  const cleaned = seed
    .trim()
    .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned ? `avatar-${cleaned}.png` : "avatar.png";
}

function scheduleIdle(callback: () => void, delayMs = 160): () => void {
  if (typeof window === "undefined") return () => {};
  const idleWindow = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  let cleanup = () => {};
  const timer = window.setTimeout(() => {
    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(callback, { timeout: 600 });
      cleanup = () => idleWindow.cancelIdleCallback?.(id);
    } else {
      const id = window.requestAnimationFrame(callback);
      cleanup = () => window.cancelAnimationFrame(id);
    }
  }, delayMs);
  cleanup = () => window.clearTimeout(timer);
  return () => cleanup();
}

export function AvatarStudio({ lang }: { lang: DocsLang }) {
  const t = COPY[lang];
  const reducedMotion = useReducedMotion();

  const [mode, setMode] = useState<StudioMode>("customize");
  const [seed, setSeed] = useState<string>(t.defaultSeed);
  const [seedDraft, setSeedDraft] = useState<string>(t.defaultSeed);
  const [overrides, setOverrides] = useState<AvatarOverrides>({});
  const [activeGroup, setActiveGroup] = useState<TraitGroupKey>("style");
  const [shape, setShape] = useState<Shape>("circle");
  const [recipeError, setRecipeError] = useState(false);
  const [allLockedNotice, setAllLockedNotice] = useState(false);
  const [lockPulse, setLockPulse] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState(false);

  const typingDebounceRef = useRef<number | null>(null);
  const lastRenderWasTypingRef = useRef(false);
  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scaleCanvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const sampleCanvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  const traits = useMemo(() => avatarTraits(seed, overrides), [seed, overrides]);
  const recipe = useMemo(() => avatarCode(seed, overrides), [seed, overrides]);

  const overrideKeys = useMemo(
    () => Object.keys(overrides) as TraitKey[],
    [overrides],
  );
  const overrideCount = overrideKeys.length;
  const allLocked = overrideCount >= TOTAL_TRAIT_COUNT;

  const hiddenOverrideCount = useMemo(
    () => overrideKeys.filter((key) => !isTraitVisible(key, traits)).length,
    [overrideKeys, traits],
  );

  const visibleGroupTraits = useMemo(
    () => TRAIT_GROUPS[activeGroup].filter((key) => isTraitVisible(key, traits)),
    [activeGroup, traits],
  );

  // Clear transient status states on timer.
  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 1800);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  useEffect(() => {
    if (!allLockedNotice) return;
    const timer = window.setTimeout(() => setAllLockedNotice(false), 2400);
    return () => window.clearTimeout(timer);
  }, [allLockedNotice]);

  useEffect(() => {
    if (!lockPulse) return;
    const timer = window.setTimeout(() => setLockPulse(false), 520);
    return () => window.clearTimeout(timer);
  }, [lockPulse]);

  useEffect(() => {
    if (!exportError) return;
    const timer = window.setTimeout(() => setExportError(false), 2600);
    return () => window.clearTimeout(timer);
  }, [exportError]);

  useEffect(() => {
    return () => {
      if (typingDebounceRef.current !== null) {
        window.clearTimeout(typingDebounceRef.current);
      }
    };
  }, []);

  // Render the 8 pure-seed sample thumbnails when Customize view mounts.
  useEffect(() => {
    if (mode !== "customize") return;
    let cancelled = false;
    let index = 0;
    let timer = 0;

    const renderNext = () => {
      if (cancelled || index >= AVATAR_SAMPLES.length) return;
      const sampleSeed = AVATAR_SAMPLES[index];
      const canvas = sampleCanvasRefs.current[index];
      index += 1;
      if (canvas && sampleSeed) {
        renderPortraitToCanvas(canvas, sampleSeed, {}, 112, true);
      }
      if (index < AVATAR_SAMPLES.length) {
        timer = window.setTimeout(renderNext, 16);
      }
    };

    timer = window.setTimeout(renderNext, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mode]);

  // Render main preview canvas (fast draft first, then crisp 512×512 AA) and staggered real-scale strip.
  useEffect(() => {
    if (mode !== "customize") return;
    let cancelled = false;
    let cancelIdle: (() => void) | null = null;
    const scaleTimers: number[] = [];

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const mainCanvas = mainCanvasRef.current;
      if (mainCanvas) {
        renderPortraitToCanvas(mainCanvas, seed, overrides, 256, false);
      }

      const startRefineDelay = lastRenderWasTypingRef.current ? 240 : 120;
      lastRenderWasTypingRef.current = false;

      cancelIdle = scheduleIdle(() => {
        if (cancelled) return;
        const refineCanvas = mainCanvasRef.current;
        if (refineCanvas) {
          renderPortraitToCanvas(refineCanvas, seed, overrides, 512, true);
        }

        SCALE_SIZES.forEach((px, idx) => {
          const timer = window.setTimeout(() => {
            if (cancelled) return;
            const scaleCanvas = scaleCanvasRefs.current[idx];
            if (scaleCanvas) {
              renderPortraitToCanvas(scaleCanvas, seed, overrides, px * 2, true);
            }
          }, idx * 16);
          scaleTimers.push(timer);
        });
      }, startRefineDelay);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      cancelIdle?.();
      for (const timer of scaleTimers) window.clearTimeout(timer);
    };
  }, [mode, seed, overrides]);

  function handleSeedInputChange(nextRaw: string) {
    setSeedDraft(nextRaw);
    setAllLockedNotice(false);

    if (typingDebounceRef.current !== null) {
      window.clearTimeout(typingDebounceRef.current);
      typingDebounceRef.current = null;
    }

    const trimmed = nextRaw.trim();
    if (!trimmed) {
      setRecipeError(false);
      return;
    }

    if (isAvatarCode(trimmed)) {
      try {
        const parsed = parseAvatarCode(trimmed);
        lastRenderWasTypingRef.current = false;
        setRecipeError(false);
        setSeed(parsed.seed);
        setOverrides(parsed.overrides);
        setSeedDraft(parsed.seed);
      } catch {
        setRecipeError(true);
      }
      return;
    }

    setRecipeError(false);
    typingDebounceRef.current = window.setTimeout(() => {
      try {
        avatarTraits(nextRaw);
        lastRenderWasTypingRef.current = true;
        setSeed(nextRaw);
      } catch {
        // Ignore invalid intermediate strings while keeping last valid portrait.
      }
    }, 90);
  }

  function handleRandomize() {
    if (allLocked) {
      setAllLockedNotice(true);
      if (!reducedMotion) setLockPulse(true);
      return;
    }
    const nextSeed = randomSeed();
    lastRenderWasTypingRef.current = false;
    setRecipeError(false);
    setAllLockedNotice(false);
    setSeed(nextSeed);
    setSeedDraft(nextSeed);
  }

  function handleSelectSample(sampleSeed: string) {
    lastRenderWasTypingRef.current = false;
    setRecipeError(false);
    setAllLockedNotice(false);
    setSeed(sampleSeed);
    setSeedDraft(sampleSeed);
    setOverrides({});
  }

  function handleReset() {
    lastRenderWasTypingRef.current = false;
    setAllLockedNotice(false);
    setOverrides({});
  }

  function handleTraitChange<K extends TraitKey>(key: K, value: AvatarTraits[K]) {
    lastRenderWasTypingRef.current = false;
    setAllLockedNotice(false);
    setOverrides((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleToggleLock(key: TraitKey) {
    lastRenderWasTypingRef.current = false;
    setAllLockedNotice(false);
    setOverrides((prev) => {
      const next = { ...prev };
      if (Object.hasOwn(next, key)) {
        delete next[key];
      } else {
        (next as Record<TraitKey, AvatarTraits[TraitKey]>)[key] = traits[key];
      }
      return next;
    });
  }

  async function handleCopyRecipe() {
    try {
      await navigator.clipboard.writeText(recipe);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  function handleExportPng(targetSeed = seed, targetOverrides = overrides) {
    if (exporting) return;
    setExportError(false);
    setExporting(true);

    // Yield one frame so the button loading indicator renders before the 768×768 AA pass.
    window.setTimeout(() => {
      try {
        const dataUrl = avatarURL(targetSeed, {
          size: 768,
          antialias: true,
          ...targetOverrides,
        });
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = sanitizeFilename(targetSeed);
        link.click();
      } catch {
        setExportError(true);
      } finally {
        setExporting(false);
      }
    }, 24);
  }

  const shapeOptions = useMemo(
    () => [
      { value: "circle" as const, label: t.shapeCircle, icon: <Circle aria-hidden /> },
      { value: "rounded" as const, label: t.shapeRounded, icon: <Squircle aria-hidden /> },
      { value: "square" as const, label: t.shapeSquare, icon: <Square aria-hidden /> },
    ],
    [t.shapeCircle, t.shapeRounded, t.shapeSquare],
  );

  const groupOptions = useMemo(
    () =>
      GROUP_KEYS.map((key) => ({
        value: key,
        label: GROUP_LABELS[key][lang],
      })),
    [lang],
  );

  const renderTraitControl = (key: TraitKey) => {
    const traitLabel = TRAIT_LABELS[key][lang];
    const currentValue = traits[key];

    if (isPaletteKey(key)) {
      return (
        <SwatchGroup
          label={traitLabel}
          options={getSwatchOptions(key, lang)}
          value={currentValue}
          onValueChange={(next) =>
            handleTraitChange(key, next as AvatarTraits[typeof key])
          }
        />
      );
    }

    const values = getOptionValues(key);

    if (COMPACT_SEGMENT_TRAITS.has(key) && values.length <= 3) {
      return (
        <Segmented
          label={traitLabel}
          value={currentValue}
          options={values.map((val) => ({
            value: val,
            label: getOptionLabel(key, val, lang),
          }))}
          onValueChange={(next) =>
            handleTraitChange(key, next as AvatarTraits[typeof key])
          }
          className="max-w-full"
        />
      );
    }

    const currentIndex = Math.max(0, values.indexOf(currentValue as never));
    const selectItems: Record<string, string> = {};
    for (const val of values) {
      selectItems[val] = getOptionLabel(key, val, lang);
    }

    const stepOption = (delta: number) => {
      const nextIndex = (currentIndex + delta + values.length) % values.length;
      const nextValue = values[nextIndex];
      if (nextValue !== undefined) {
        handleTraitChange(key, nextValue as AvatarTraits[typeof key]);
      }
    };

    return (
      <div className="flex min-w-0 items-center gap-1">
        <IconButton
          label={`${t.previous} ${traitLabel}`}
          variant="ghost"
          size="sm"
          className="shrink-0"
          onClick={() => stepOption(-1)}
        >
          <ChevronLeft aria-hidden className="rtl:rotate-180" />
        </IconButton>

        <Select
          items={selectItems}
          value={currentValue}
          onValueChange={(next) => {
            if (next !== null) {
              handleTraitChange(key, next as AvatarTraits[typeof key]);
            }
          }}
        >
          <SelectTrigger
            size="sm"
            aria-label={traitLabel}
            className="min-w-0 flex-1"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {values.map((val) => (
              <SelectItem key={val} value={val}>
                {getOptionLabel(key, val, lang)}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>

        <IconButton
          label={`${t.next} ${traitLabel}`}
          variant="ghost"
          size="sm"
          className="shrink-0"
          onClick={() => stepOption(1)}
        >
          <ChevronRight aria-hidden className="rtl:rotate-180" />
        </IconButton>
      </div>
    );
  };

  return (
    <Container as="main" id="content" size="wide" className="py-8 sm:py-10">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            {t.title}
          </h1>
          <p className="text-sm text-muted-foreground">{t.description}</p>
        </div>

        <Segmented
          label={t.modeLabel}
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "customize", label: t.modeCustomize },
            { value: "pick", label: t.modePick },
          ]}
        />
      </header>

      {mode === "pick" ? (
        <AvatarCloud
          initialSeed={seed}
          copy={t}
          exporting={exporting}
          exportError={exportError}
          onSelectSeed={(picked) => {
            setSeed(picked);
            setSeedDraft(picked);
            setOverrides({});
            setRecipeError(false);
            setAllLockedNotice(false);
          }}
          onCustomize={(picked) => {
            setSeed(picked);
            setSeedDraft(picked);
            setOverrides({});
            setRecipeError(false);
            setAllLockedNotice(false);
            setMode("customize");
          }}
          onExportPng={(picked) => handleExportPng(picked, {})}
        />
      ) : (
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]">
        {/* Left column: Preview stage, scale strip, seed input, sample seeds */}
        <Panel material="raised" className="flex flex-col gap-4 p-3 sm:p-4">
          <div className="material-well relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-continuous-2xl p-5 lg:aspect-auto lg:h-[280px]">
            <canvas
              ref={mainCanvasRef}
              width={512}
              height={512}
              role="img"
              aria-label={t.previewAlt}
              className={cn(
                "aspect-square w-full max-w-[260px] bg-muted/40 shadow-[0_0_0_1px_var(--image-outline)] lg:h-full lg:w-auto lg:max-h-[240px] lg:max-w-[240px]",
                !reducedMotion &&
                  "transition-[border-radius] duration-(--duration-toggle) ease-out",
                SHAPE_CLASS[shape],
              )}
            />
          </div>

          <div className="flex flex-col gap-4 px-2 pb-2">
            {/* Shape toggle + quiet real-scale size strip */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Segmented
                label={t.shape}
                options={shapeOptions}
                value={shape}
                iconOnly
                onValueChange={setShape}
              />

              <div
                aria-label={t.sizeStrip}
                className="flex items-end gap-1.5 sm:gap-2.5"
              >
                {SCALE_SIZES.map((px, idx) => (
                  <div key={px} className="flex flex-col items-center gap-1">
                    <canvas
                      ref={(node) => {
                        scaleCanvasRefs.current[idx] = node;
                      }}
                      width={px * 2}
                      height={px * 2}
                      aria-hidden
                      className={cn(
                        "block shrink-0 bg-muted/40 shadow-[0_0_0_1px_var(--image-outline)]",
                        !reducedMotion &&
                          "transition-[border-radius] duration-(--duration-toggle) ease-out",
                        SHAPE_CLASS[shape],
                      )}
                      style={{ width: px, height: px }}
                    />
                    <span className="font-mono text-[11px] leading-none text-muted-foreground tabular-nums">
                      {px}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Seed / Recipe row */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="avatar-seed-input"
                  className="w-10 shrink-0 text-sm font-medium whitespace-nowrap text-foreground"
                >
                  {t.seed}
                </label>
                <Input
                  id="avatar-seed-input"
                  value={seedDraft}
                  placeholder={t.seedPlaceholder}
                  aria-invalid={recipeError || undefined}
                  spellCheck={false}
                  autoComplete="off"
                  className="min-w-0 flex-1"
                  onChange={(e) => handleSeedInputChange(e.target.value)}
                />
                <Tooltip content={t.randomize}>
                  <IconButton
                    label={t.randomize}
                    variant="secondary"
                    size="md"
                    className="shrink-0"
                    onClick={handleRandomize}
                  >
                    <Shuffle aria-hidden />
                  </IconButton>
                </Tooltip>
              </div>

              {recipeError ? (
                <p role="alert" className="ps-12 text-xs text-destructive">
                  {t.invalidRecipe}
                </p>
              ) : allLockedNotice ? (
                <p role="status" className="ps-12 text-xs text-muted-foreground">
                  {t.allLocked}
                </p>
              ) : null}
            </div>

            <Separator />

            {/* Quiet 8-portrait pure-seed sample row */}
            <div
              role="group"
              aria-label={t.samples}
              className="grid grid-cols-4 gap-2 sm:grid-cols-8"
            >
              {AVATAR_SAMPLES.map((sampleSeed, idx) => {
                const isActive = seed === sampleSeed && overrideCount === 0;
                return (
                  <Tooltip key={sampleSeed} content={sampleSeed}>
                    <button
                      type="button"
                      aria-label={sampleSeed}
                      aria-pressed={isActive}
                      onClick={() => handleSelectSample(sampleSeed)}
                      className={cn(
                        "block aspect-square w-full overflow-hidden bg-muted/40 p-0 shadow-[0_0_0_1px_var(--image-outline)]",
                        "transition-[scale,outline-color,border-radius] duration-(--duration-press) ease-out",
                        !reducedMotion && "active:scale-95",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        SHAPE_CLASS[shape],
                        isActive && "outline-2 outline-offset-2 outline-foreground",
                      )}
                    >
                      <canvas
                        ref={(node) => {
                          sampleCanvasRefs.current[idx] = node;
                        }}
                        width={112}
                        height={112}
                        aria-hidden
                        className="block size-full"
                      />
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </Panel>

        {/* Right column: Trait controls & export footer */}
        <Panel material="raised" className="flex flex-col gap-5 p-5 sm:p-6">
          <div className="flex min-h-8 items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <h2 className="text-base font-medium text-foreground">
                {t.features}
              </h2>
              {hiddenOverrideCount > 0 ? (
                <span className="truncate text-xs text-muted-foreground tabular-nums">
                  {t.hiddenOverrides(hiddenOverrideCount)}
                </span>
              ) : null}
            </div>

            {overrideCount > 0 ? (
              <Button
                variant="ghost"
                size="sm"
                className="-me-2 shrink-0"
                onClick={handleReset}
              >
                <RotateCcw aria-hidden />
                {t.reset}
              </Button>
            ) : null}
          </div>

          <Segmented
            label={t.categories}
            options={groupOptions}
            value={activeGroup}
            onValueChange={setActiveGroup}
            className="w-full"
          />

          <div className="flex flex-col">
            {visibleGroupTraits.map((key) => {
              const traitLabel = TRAIT_LABELS[key][lang];
              const isLocked = Object.hasOwn(overrides, key);
              return (
                <div
                  key={key}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 first:pt-1 last:pb-1 sm:grid-cols-[6.75rem_minmax(0,1fr)_auto] sm:gap-y-0 [&:not(:last-child)]:material-groove-b"
                >
                  <span className="truncate text-sm font-medium text-foreground">
                    {traitLabel}
                  </span>

                  <div className="col-span-2 min-w-0 sm:col-span-1">
                    {renderTraitControl(key)}
                  </div>

                  <Tooltip content={isLocked ? t.unlock : t.lock}>
                    <button
                      type="button"
                      aria-pressed={isLocked}
                      aria-label={`${isLocked ? t.unlock : t.lock} ${traitLabel}`}
                      onClick={() => handleToggleLock(key)}
                      className={cn(
                        "col-start-2 row-start-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-transparent sm:col-start-3",
                        "transition-[background-color,color,scale] duration-(--duration-press) ease-out",
                        !reducedMotion && "active:scale-95",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        isLocked
                          ? "bg-foreground text-background hover:bg-foreground/90"
                          : "text-muted-foreground hover:bg-flat-face-hover hover:text-foreground",
                        lockPulse && isLocked && !reducedMotion && "scale-110",
                      )}
                    >
                      {isLocked ? (
                        <Lock aria-hidden className="size-3.5" />
                      ) : (
                        <LockOpen aria-hidden className="size-3.5" />
                      )}
                    </button>
                  </Tooltip>
                </div>
              );
            })}
          </div>

          <Separator />

          {/* Export footer: recessed recipe display + single primary Export PNG */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {t.recipe}
              </span>
              <div className="material-well flex min-w-0 items-center rounded-continuous-xl px-3 py-2.5">
                <code className="min-w-0 flex-1 truncate font-mono text-xs text-foreground select-all">
                  {recipe}
                </code>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              {exportError ? (
                <span role="alert" className="me-auto text-xs text-destructive">
                  {t.exportFailed}
                </span>
              ) : null}

              <Button variant="secondary" onClick={() => void handleCopyRecipe()}>
                {copyState === "copied" ? (
                  <Check aria-hidden />
                ) : (
                  <Copy aria-hidden />
                )}
                {copyState === "copied"
                  ? t.copied
                  : copyState === "error"
                    ? t.copyFailed
                    : t.copyRecipe}
              </Button>

              <Button
                variant="primary"
                loading={exporting}
                onClick={() => handleExportPng()}
              >
                {exporting ? null : <Download aria-hidden />}
                {exporting ? t.exporting : t.exportPng}
              </Button>
            </div>
          </div>
        </Panel>
      </div>
      )}
    </Container>
  );
}
