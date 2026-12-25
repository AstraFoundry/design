"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download } from "@astrafoundry/icons/download";
import { Shuffle } from "@astrafoundry/icons/shuffle";
import { Pencil } from "@astrafoundry/icons/pencil";
import {
  Button,
  Panel,
  cn,
  useReducedMotion,
} from "@astrafoundry/design";
import {
  AVATAR_SAMPLES,
  avatarPixels,
  randomSeed,
} from "@/lib/avatars";
import type { AvatarStudioCopy } from "./copy";

interface HexSlot {
  index: number;
  row: number;
  col: number;
  x: number;
  y: number;
  dist: number;
}

/**
 * Interlocking 5-6-7-6-5 oval honeycomb (29 seats) with one exact center
 * seat at (0, 0). Spacing forms equilateral triangles so neighbors sit flush
 * in every direction as the cloud pans.
 */
const ROW_COUNTS = [5, 6, 7, 6, 5] as const;
const HEX_DX = 86;
const HEX_DY = HEX_DX * (Math.sqrt(3) / 2);
const BASE_BUBBLE_PX = 78;
const RENDER_PX = 128;

const HEX_SLOTS: readonly HexSlot[] = (() => {
  const slots: HexSlot[] = [];
  const midRow = (ROW_COUNTS.length - 1) / 2;
  let index = 0;
  for (let row = 0; row < ROW_COUNTS.length; row++) {
    const count = ROW_COUNTS[row];
    const midCol = (count - 1) / 2;
    const y = (row - midRow) * HEX_DY;
    for (let col = 0; col < count; col++) {
      const x = (col - midCol) * HEX_DX;
      slots.push({
        index,
        row,
        col,
        x,
        y,
        dist: Math.hypot(x / HEX_DX, y / HEX_DY),
      });
      index += 1;
    }
  }
  return slots;
})();

const CENTER_INDEX = Math.floor(HEX_SLOTS.length / 2); // row 2, col 3 → (0, 0)

/** Render order: center seat first, then expanding outward rings. */
const RENDER_ORDER: readonly number[] = [...HEX_SLOTS]
  .sort((a, b) => a.dist - b.dist)
  .map((s) => s.index);

/** Deterministic starter deck for the initial honeycomb view. */
const INITIAL_EXTRA_SEEDS: readonly string[] = [
  "mina", "otis", "iris", "ren", "aya", "jun", "lou", "sol",
  "kora", "toma", "nina", "haru", "sena", "milo", "cleo", "sora",
  "yuna", "rami", "finn", "luma", "theo",
];

function buildInitialSeeds(primarySeed: string): string[] {
  const seen = new Set<string>();
  const pool: string[] = [];
  const push = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    pool.push(trimmed);
  };
  push(primarySeed);
  for (const s of AVATAR_SAMPLES) push(s);
  for (const s of INITIAL_EXTRA_SEEDS) push(s);
  while (pool.length < HEX_SLOTS.length) {
    push(randomSeed());
  }
  // Place primary seed directly in the center seat (index 14).
  const out = pool.slice(1, HEX_SLOTS.length);
  out.splice(CENTER_INDEX, 0, pool[0]);
  return out;
}

/** Smooth radial fisheye falloff (scale + opacity) matching an optical lens. */
function fisheye(vx: number, vy: number): { scale: number; opacity: number } {
  const d = Math.hypot(vx / (HEX_DX * 3.15), vy / (HEX_DY * 2.45));
  const clamped = Math.min(d, 1.35);
  const t = Math.cos(Math.min(clamped, 1.15) * (Math.PI / 2.35));
  const scale = 0.56 + 0.66 * Math.max(0, t * t);
  const opacity = 0.22 + 0.78 * Math.pow(Math.max(0, 1 - clamped / 1.28), 1.25);
  return { scale, opacity };
}

/** Shared module-level cache so panning and tab switches stay instant. */
const portraitCache = new Map<string, string>();

function renderSeedDataUrl(seed: string): string {
  const cached = portraitCache.get(seed);
  if (cached) return cached;
  const pixels = avatarPixels(seed, { size: RENDER_PX, antialias: false });
  const canvas = document.createElement("canvas");
  canvas.width = RENDER_PX;
  canvas.height = RENDER_PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.putImageData(new ImageData(pixels, RENDER_PX, RENDER_PX), 0, 0);
  const url = canvas.toDataURL("image/png");
  portraitCache.set(seed, url);
  // Cap memory gently across many shuffles.
  if (portraitCache.size > 180) {
    const firstKey = portraitCache.keys().next().value;
    if (firstKey) portraitCache.delete(firstKey);
  }
  return url;
}

export interface AvatarCloudProps {
  initialSeed: string;
  copy: AvatarStudioCopy;
  exporting: boolean;
  exportError: boolean;
  onSelectSeed: (seed: string) => void;
  onCustomize: (seed: string) => void;
  onExportPng: (seed: string) => void;
}

/**
 * Interactive honeycomb avatar picker inspired by radial fisheye bubble grids,
 * built strictly with Sunbeam materials, ink selection ring, and single
 * primary export CTA.
 */
export function AvatarCloud({
  initialSeed,
  copy,
  exporting,
  exportError,
  onSelectSeed,
  onCustomize,
  onExportPng,
}: AvatarCloudProps) {
  const reducedMotion = useReducedMotion();
  const [seeds, setSeeds] = useState<string[]>(() => buildInitialSeeds(initialSeed));
  const [selectedIndex, setSelectedIndex] = useState<number>(CENTER_INDEX);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [images, setImages] = useState<Record<string, string>>(() => {
    const out: Record<string, string> = {};
    for (const [k, v] of portraitCache.entries()) out[k] = v;
    return out;
  });

  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const activeSeed = seeds[selectedIndex] ?? initialSeed;

  // Render portraits progressively from the center outward so the focal bubble
  // appears immediately while outer rings fill without blocking input.
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const missing = RENDER_ORDER.map((idx) => seeds[idx]).filter(
      (s): s is string => Boolean(s) && !portraitCache.has(s),
    );
    if (missing.length === 0) {
      setImages((prev) => {
        const next: Record<string, string> = { ...prev };
        let changed = false;
        for (const s of seeds) {
          const cached = portraitCache.get(s);
          if (cached && next[s] !== cached) {
            next[s] = cached;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
      return;
    }

    let cursor = 0;
    const tick = () => {
      if (cancelled) return;
      const chunk = cursor === 0 ? 1 : 2;
      const updates: Record<string, string> = {};
      for (let i = 0; i < chunk && cursor < missing.length; i++, cursor++) {
        const s = missing[cursor];
        updates[s] = renderSeedDataUrl(s);
      }
      setImages((prev) => ({ ...prev, ...updates }));
      if (cursor < missing.length) {
        timer = window.setTimeout(tick, cursor === 1 ? 16 : 20);
      }
    };
    timer = window.setTimeout(tick, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [seeds]);

  const selectSlot = useCallback(
    (index: number) => {
      const slot = HEX_SLOTS[index];
      if (!slot) return;
      setSelectedIndex(index);
      setPan({ x: -slot.x, y: -slot.y });
      const chosen = seeds[index];
      if (chosen) onSelectSeed(chosen);
    },
    [onSelectSeed, seeds],
  );

  const handleShuffle = useCallback(() => {
    const fresh: string[] = [];
    const seen = new Set<string>();
    while (fresh.length < HEX_SLOTS.length) {
      const next = randomSeed();
      if (!seen.has(next)) {
        seen.add(next);
        fresh.push(next);
      }
    }
    setSeeds(fresh);
    setSelectedIndex(CENTER_INDEX);
    setPan({ x: 0, y: 0 });
    onSelectSeed(fresh[CENTER_INDEX]);
  }, [onSelectSeed]);

  const findNearestToCenter = useCallback((px: number, py: number): number => {
    let best = CENTER_INDEX;
    let bestDist = Infinity;
    for (const slot of HEX_SLOTS) {
      const d = Math.hypot(slot.x + px, slot.y + py);
      if (d < bestDist) {
        bestDist = d;
        best = slot.index;
      }
    }
    return best;
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    suppressClickRef.current = false;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!drag.moved) return;
    const maxX = HEX_DX * 2.8;
    const maxY = HEX_DY * 1.9;
    const nx = Math.max(-maxX, Math.min(maxX, drag.originX + dx));
    const ny = Math.max(-maxY, Math.min(maxY, drag.originY + dy));
    setPan({ x: nx, y: ny });
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    if (drag.moved) {
      suppressClickRef.current = true;
      setDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      selectSlot(findNearestToCenter(pan.x, pan.y));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const dir =
      e.key === "ArrowLeft"
        ? [-1, 0]
        : e.key === "ArrowRight"
          ? [1, 0]
          : e.key === "ArrowUp"
            ? [0, -1]
            : e.key === "ArrowDown"
              ? [0, 1]
              : null;
    if (!dir) return;
    e.preventDefault();
    const current = HEX_SLOTS[selectedIndex];
    let best = selectedIndex;
    let bestScore = Infinity;
    for (const slot of HEX_SLOTS) {
      if (slot.index === selectedIndex) continue;
      const vx = slot.x - current.x;
      const vy = slot.y - current.y;
      const proj = vx * dir[0] + vy * dir[1];
      if (proj <= 12) continue;
      const perp = Math.abs(vx * dir[1] - vy * dir[0]);
      const score = proj + perp * 1.8;
      if (score < bestScore) {
        bestScore = score;
        best = slot.index;
      }
    }
    if (best !== selectedIndex) selectSlot(best);
  };

  // Scale the stage smoothly down on narrow mobile viewports so the full oval
  // honeycomb remains balanced with zero horizontal clipping.
  const [stageScale, setStageScale] = useState(1);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      setStageScale(Math.min(1, Math.max(0.46, (w - 24) / 640)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bubbles = useMemo(
    () =>
      HEX_SLOTS.map((slot) => {
        const vx = slot.x + pan.x;
        const vy = slot.y + pan.y;
        const { scale, opacity } = fisheye(vx, vy);
        return {
          slot,
          vx,
          vy,
          scale,
          opacity,
          seed: seeds[slot.index] ?? "",
        };
      }),
    [pan.x, pan.y, seeds],
  );

  return (
    <Panel material="raised" className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-3 sm:p-4">
      <div
        ref={stageRef}
        role="listbox"
        tabIndex={0}
        aria-label={copy.cloudLabel}
        aria-activedescendant={`avatar-cloud-${selectedIndex}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
        className={cn(
          "material-well relative flex h-[340px] w-full touch-none items-center justify-center overflow-hidden rounded-continuous-2xl select-none sm:h-[420px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        )}
      >
        <div
          className="relative h-0 w-0"
          style={{ transform: `scale(${stageScale})` }}
        >
          {bubbles.map(({ slot, vx, vy, scale, opacity, seed }) => {
            const isSelected = slot.index === selectedIndex;
            const src = images[seed];
            const transition =
              dragging || reducedMotion
                ? "none"
                : "transform 360ms var(--ease-drawer), opacity 260ms var(--ease-out)";
            return (
              <button
                key={slot.index}
                id={`avatar-cloud-${slot.index}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                aria-label={seed}
                tabIndex={-1}
                onClick={(e) => {
                  if (suppressClickRef.current) {
                    e.preventDefault();
                    suppressClickRef.current = false;
                    return;
                  }
                  selectSlot(slot.index);
                }}
                style={{
                  width: BASE_BUBBLE_PX,
                  height: BASE_BUBBLE_PX,
                  marginLeft: -BASE_BUBBLE_PX / 2,
                  marginTop: -BASE_BUBBLE_PX / 2,
                  transform: `translate3d(${vx.toFixed(1)}px, ${vy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                  opacity: isSelected ? 1 : Number(opacity.toFixed(3)),
                  zIndex: isSelected ? 30 : Math.round(scale * 10),
                  transition,
                }}
                className={cn(
                  "absolute top-0 left-0 overflow-hidden rounded-full bg-muted/60 p-0",
                  "shadow-[0_0_0_1px_var(--image-outline)]",
                  isSelected &&
                    "outline-2 outline-offset-[3px] outline-foreground",
                )}
              >
                {src ? (
                  <img
                    src={src}
                    alt=""
                    draggable={false}
                    className="pointer-events-none block size-full object-cover"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean action bar mirroring the minimal picker rhythm in Sunbeam hierarchy */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="-ms-2 shrink-0"
            onClick={handleShuffle}
          >
            <Shuffle aria-hidden />
            {copy.shuffleSet}
          </Button>
          <span className="truncate font-mono text-xs text-muted-foreground">
            {activeSeed}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {exportError ? (
            <span role="alert" className="text-xs text-destructive">
              {copy.exportFailed}
            </span>
          ) : null}
          <Button
            variant="secondary"
            onClick={() => onCustomize(activeSeed)}
          >
            <Pencil aria-hidden />
            {copy.customizeSeed}
          </Button>
          <Button
            variant="primary"
            loading={exporting}
            onClick={() => onExportPng(activeSeed)}
          >
            {exporting ? null : <Download aria-hidden />}
            {exporting ? copy.exporting : copy.exportPng}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
