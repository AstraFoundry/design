"use client";

import { useReducedMotion } from "@astrafoundry/design";
import type { Material, SoundName } from "@astrafoundry/design/sounds";
import { useEffect, useMemo, useRef, useState } from "react";
import { getStudioCopy, type StudioLang } from "./copy";
import { cueMetaByName, getCatalogBounds, getCueAnalysis, getMinMaxRmsBuckets } from "./data";

export interface WaveformPlayback {
  token: number;
  name: SoundName;
  material: Material;
  startPerfMs: number;
  durationMs: number;
}

export interface WaveformProps {
  name: SoundName;
  material: Material;
  lang: StudioLang;
  compareOverlay: boolean;
  onCompareOverlayChange: (v: boolean) => void;
  normalized: boolean;
  onNormalizedChange: (v: boolean) => void;
  trueTime: boolean;
  onTrueTimeChange: (v: boolean) => void;
  playback?: WaveformPlayback | null;
  headerRight?: React.ReactNode;
}

interface ResolvedPalette {
  hi: string;
  ink: string;
  muted: string;
  edge: string;
  line: string;
}

const FALLBACK_PALETTE: ResolvedPalette = {
  hi: "hsl(40 30% 97%)",
  ink: "hsl(36 16% 85%)",
  muted: "hsl(32 8% 56%)",
  edge: "hsl(38 16% 19.6%)",
  line: "hsl(37 17% 15.1%)",
};

function resolveTokenColor(container: HTMLElement, token: string, fallback: string): string {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  container.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved && resolved !== "" ? resolved : fallback;
}

function readSubstratePalette(container: HTMLElement): ResolvedPalette {
  return {
    hi: resolveTokenColor(container, "--substrate-hi", FALLBACK_PALETTE.hi),
    ink: resolveTokenColor(container, "--substrate-ink", FALLBACK_PALETTE.ink),
    muted: resolveTokenColor(container, "--substrate-muted", FALLBACK_PALETTE.muted),
    edge: resolveTokenColor(container, "--substrate-edge", FALLBACK_PALETTE.edge),
    line: resolveTokenColor(container, "--substrate-line", FALLBACK_PALETTE.line),
  };
}

function pickGridStepMs(spanMs: number): number {
  if (spanMs <= 45) return 10;
  if (spanMs <= 110) return 20;
  if (spanMs <= 180) return 25;
  if (spanMs <= 340) return 50;
  return 100;
}

function formatMs(value: number): string {
  return value < 10 ? value.toFixed(1) : `${Math.round(value)}`;
}

function formatDb(value: number): string {
  if (value <= -90) return "−∞";
  return value.toFixed(1);
}

const HEADROOM_FLOOR_DB = -48;

function dbToMeterPct(db: number): number {
  const clamped = Math.max(HEADROOM_FLOOR_DB, Math.min(0, db));
  return ((clamped - HEADROOM_FLOOR_DB) / Math.abs(HEADROOM_FLOOR_DB)) * 100;
}

export function Waveform({
  name,
  material,
  lang,
  compareOverlay,
  onCompareOverlayChange,
  normalized,
  onNormalizedChange,
  trueTime,
  onTrueTimeChange,
  playback = null,
  headerRight,
}: WaveformProps) {
  const copy = getStudioCopy(lang);
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [flashActive, setFlashActive] = useState(false);

  const otherMaterial: Material = material === "flat" ? "raised" : "flat";
  const active = useMemo(() => getCueAnalysis(name, material), [name, material]);
  const other = useMemo(() => getCueAnalysis(name, otherMaterial), [name, otherMaterial]);
  const bounds = useMemo(() => getCatalogBounds(), []);

  const axisDurationMs = useMemo(() => {
    if (trueTime) return bounds.maxDurationMs;
    return Math.max(active.durationMs, compareOverlay ? other.durationMs : 0, 1);
  }, [trueTime, bounds.maxDurationMs, active.durationMs, other.durationMs, compareOverlay]);

  const yScaleMax = useMemo(() => {
    if (!normalized) return Math.max(bounds.maxPeak * 1.06, 0.001);
    const localPeak = Math.max(active.peakLinear, compareOverlay ? other.peakLinear : 0);
    return Math.max(localPeak * 1.08, 0.001);
  }, [normalized, bounds.maxPeak, active.peakLinear, other.peakLinear, compareOverlay]);

  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        prev.width === Math.round(rect.width) && prev.height === Math.round(rect.height)
          ? prev
          : { width: Math.round(rect.width), height: Math.round(rect.height) },
      );
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = rootRef.current;
    if (!canvas || !container || size.width <= 0 || size.height <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = size.width;
    const height = size.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const palette = readSubstratePalette(container);
    const padX = 12;
    const padY = 14;
    const plotW = Math.max(1, width - padX * 2);
    const plotH = Math.max(1, height - padY * 2);
    const midY = padY + plotH / 2;
    const halfH = plotH / 2;

    const xForMs = (ms: number) => padX + Math.min(1, Math.max(0, ms / axisDurationMs)) * plotW;
    const yForSample = (v: number) => midY - Math.max(-1, Math.min(1, v / yScaleMax)) * halfH;

    // Subtle ms grid.
    const stepMs = pickGridStepMs(axisDurationMs);
    ctx.save();
    ctx.strokeStyle = palette.line;
    ctx.lineWidth = 1;
    for (let ms = 0; ms <= axisDurationMs + 0.01; ms += stepMs) {
      const x = Math.round(xForMs(ms)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, padY);
      ctx.lineTo(x, height - padY);
      ctx.stroke();
    }

    // Center zero-line.
    ctx.strokeStyle = palette.edge;
    ctx.beginPath();
    ctx.moveTo(padX, Math.round(midY) + 0.5);
    ctx.lineTo(width - padX, Math.round(midY) + 0.5);
    ctx.stroke();
    ctx.restore();

    // Attack zone shading [onsetMs .. peakMs].
    const attackX0 = xForMs(active.onsetMs);
    const attackX1 = Math.max(attackX0 + 1, xForMs(active.peakMs));
    if (active.peakLinear > 0) {
      ctx.save();
      ctx.fillStyle = palette.hi;
      ctx.globalAlpha = 0.06;
      ctx.fillRect(attackX0, padY, attackX1 - attackX0, plotH);
      ctx.restore();
    }

    const drawEnvelope = (
      pcm: Float32Array,
      durationMs: number,
      style: "active" | "ghost",
    ) => {
      const drawW = Math.max(1, (durationMs / axisDurationMs) * plotW);
      const bucketCount = Math.max(1, Math.floor(drawW));
      ctx.save();

      if (pcm.length < Math.max(2, bucketCount)) {
        // Very short cues: draw raw sample polyline so zero gaps appear.
        ctx.beginPath();
        const denom = Math.max(1, pcm.length - 1);
        for (let i = 0; i < pcm.length; i++) {
          const x = padX + (i / denom) * drawW;
          const y = yForSample(pcm[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = style === "active" ? palette.hi : palette.muted;
        ctx.globalAlpha = style === "active" ? 0.92 : 0.45;
        ctx.lineWidth = style === "active" ? 1.5 : 1.1;
        if (style === "ghost") ctx.setLineDash([4, 3]);
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
        return;
      }

      const { min, max, rms } = getMinMaxRmsBuckets(pcm, bucketCount);
      const stepX = drawW / Math.max(1, bucketCount - 1);

      if (style === "ghost") {
        // Opposite material outline on the exact same X and Y scale.
        ctx.strokeStyle = palette.muted;
        ctx.globalAlpha = 0.52;
        ctx.lineWidth = 1.15;
        ctx.setLineDash([3, 3]);

        ctx.beginPath();
        for (let i = 0; i < bucketCount; i++) {
          const x = padX + i * stepX;
          const y = yForSample(max[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < bucketCount; i++) {
          const x = padX + i * stepX;
          const y = yForSample(min[i]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.restore();
        return;
      }

      // Outer [min, max] envelope fill.
      ctx.beginPath();
      for (let i = 0; i < bucketCount; i++) {
        const x = padX + i * stepX;
        const y = yForSample(max[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = bucketCount - 1; i >= 0; i--) {
        ctx.lineTo(padX + i * stepX, yForSample(min[i]));
      }
      ctx.closePath();
      ctx.fillStyle = palette.ink;
      ctx.globalAlpha = 0.28;
      ctx.fill();

      // Inner [-rms, +rms] energy band.
      ctx.beginPath();
      for (let i = 0; i < bucketCount; i++) {
        const x = padX + i * stepX;
        const y = yForSample(rms[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = bucketCount - 1; i >= 0; i--) {
        ctx.lineTo(padX + i * stepX, yForSample(-rms[i]));
      }
      ctx.closePath();
      ctx.fillStyle = palette.hi;
      ctx.globalAlpha = 0.56;
      ctx.fill();

      // Crisp upper/lower envelope contour.
      ctx.strokeStyle = palette.hi;
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 1.1;
      ctx.lineJoin = "round";

      ctx.beginPath();
      for (let i = 0; i < bucketCount; i++) {
        const x = padX + i * stepX;
        const y = yForSample(max[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < bucketCount; i++) {
        const x = padX + i * stepX;
        const y = yForSample(min[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.restore();
    };

    if (compareOverlay) {
      drawEnvelope(other.pcm, other.durationMs, "ghost");
    }
    drawEnvelope(active.pcm, active.durationMs, "active");

    // End marker when trueTime leaves trailing space.
    if (trueTime && active.durationMs < axisDurationMs - 1) {
      const endX = Math.round(xForMs(active.durationMs)) + 0.5;
      ctx.save();
      ctx.strokeStyle = palette.muted;
      ctx.globalAlpha = 0.45;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(endX, padY);
      ctx.lineTo(endX, height - padY);
      ctx.stroke();
      ctx.restore();
    }
  }, [size, active, other, compareOverlay, axisDurationMs, yScaleMax, trueTime]);

  // Playhead hairline sweep via transform only — never redraws canvas per frame.
  useEffect(() => {
    const head = playheadRef.current;
    if (!head) return;

    if (!playback || size.width <= 0) {
      head.style.opacity = "0";
      setFlashActive(false);
      return;
    }

    const padX = 12;
    const plotW = Math.max(1, size.width - padX * 2);
    const cueDur = Math.max(1, playback.durationMs);
    const renderedCueW = Math.min(plotW, (cueDur / axisDurationMs) * plotW);

    if (reducedMotion) {
      head.style.opacity = "0";
      setFlashActive(false);
      return;
    }

    setFlashActive(true);
    const flashTimer = window.setTimeout(
      () => setFlashActive(false),
      Math.max(180, Math.min(360, cueDur + 90)),
    );

    let rafId = 0;
    const tick = () => {
      const elapsed = performance.now() - playback.startPerfMs;
      if (elapsed >= cueDur) {
        head.style.opacity = "0";
        return;
      }
      const progress = Math.max(0, Math.min(1, elapsed / cueDur));
      const x = padX + progress * renderedCueW;
      head.style.opacity = "1";
      head.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(flashTimer);
      head.style.opacity = "0";
    };
  }, [playback, size.width, axisDurationMs, reducedMotion]);

  const peakPct = dbToMeterPct(active.peakDb);
  const rmsPct = dbToMeterPct(active.rmsDb);
  const isHot = active.peakDb > -1;
  const activeLabel = cueMetaByName[name][lang];
  const pillBase =
    "inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-substrate-focus focus-visible:ring-offset-1 focus-visible:ring-offset-substrate-surface";
  const pillIdle =
    "border-substrate-edge bg-transparent text-substrate-muted hover:border-substrate-muted hover:text-substrate-ink";
  const pillActive = "border-substrate-hi/40 bg-substrate-raised text-substrate-hi";

  return (
    <div
      ref={rootRef}
      data-material="flat"
      className={`rounded-continuous-2xl border bg-substrate-surface text-substrate-hi transition-colors ${
        flashActive ? "border-substrate-hi/45 bg-substrate-raised/90" : "border-substrate-edge/80"
      }`}
    >
      {/* Top instrument bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-substrate-line px-3 py-2 @md:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={compareOverlay}
            onClick={() => onCompareOverlayChange(!compareOverlay)}
            className={`${pillBase} ${compareOverlay ? pillActive : pillIdle}`}
          >
            {copy.overlay}
          </button>
          <div
            role="group"
            aria-label={copy.scaleLabel}
            className="inline-flex items-center rounded-full border border-substrate-edge bg-substrate/60 p-0.5"
          >
            <button
              type="button"
              aria-pressed={!normalized}
              onClick={() => onNormalizedChange(false)}
              className={`inline-flex h-5 items-center rounded-full px-2 text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-substrate-focus ${
                !normalized ? "bg-substrate-raised text-substrate-hi" : "text-substrate-muted hover:text-substrate-ink"
              }`}
            >
              {copy.sharedScale}
            </button>
            <button
              type="button"
              aria-pressed={normalized}
              onClick={() => onNormalizedChange(true)}
              className={`inline-flex h-5 items-center rounded-full px-2 text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-substrate-focus ${
                normalized ? "bg-substrate-raised text-substrate-hi" : "text-substrate-muted hover:text-substrate-ink"
              }`}
            >
              {copy.normalized}
            </button>
          </div>
          <div
            role="group"
            aria-label={copy.timeAxisLabel}
            className="inline-flex items-center rounded-full border border-substrate-edge bg-substrate/60 p-0.5"
          >
            <button
              type="button"
              aria-pressed={trueTime}
              onClick={() => onTrueTimeChange(true)}
              className={`inline-flex h-5 items-center rounded-full px-2 text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-substrate-focus ${
                trueTime ? "bg-substrate-raised text-substrate-hi" : "text-substrate-muted hover:text-substrate-ink"
              }`}
            >
              {copy.trueTime}
            </button>
            <button
              type="button"
              aria-pressed={!trueTime}
              onClick={() => onTrueTimeChange(false)}
              className={`inline-flex h-5 items-center rounded-full px-2 text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-substrate-focus ${
                !trueTime ? "bg-substrate-raised text-substrate-hi" : "text-substrate-muted hover:text-substrate-ink"
              }`}
            >
              {copy.fitWidth}
            </button>
          </div>
        </div>
        {headerRight ? (
          <div className="flex items-center gap-2 text-xs text-substrate-muted">{headerRight}</div>
        ) : compareOverlay ? (
          <div className="flex items-center gap-3 text-xs text-substrate-muted">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-substrate-hi" />
              {material === "flat" ? copy.flatLegend : copy.raisedLegend}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="inline-block h-0 w-3 border-t border-dashed border-substrate-muted"
              />
              {otherMaterial === "flat" ? copy.flatLegend : copy.raisedLegend}
            </span>
          </div>
        ) : (
          <span className="font-mono text-xs text-substrate-muted">{copy.sampleRateNote}</span>
        )}
      </div>

      {/* Canvas display */}
      <div
        ref={canvasWrapRef}
        dir="ltr"
        role="img"
        aria-label={copy.waveformAria(activeLabel, material === "flat" ? copy.flat : copy.raised, formatMs(active.durationMs))}
        className="relative h-32 w-full overflow-hidden @md:h-36"
      >
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />
        <div
          ref={playheadRef}
          aria-hidden
          className="pointer-events-none absolute inset-y-3 start-0 w-px bg-substrate-hi opacity-0 will-change-transform"
        />
        <div className="pointer-events-none absolute inset-x-3 bottom-1 flex items-center justify-between font-mono text-[10px] text-substrate-muted tabular-nums">
          <span>0 ms</span>
          <span>{formatMs(axisDurationMs)} ms</span>
        </div>
      </div>

      {/* Compact acoustic meter strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-substrate-line px-3 py-2 text-xs @md:px-4">
        <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
          <div className="flex items-baseline gap-1.5">
            <dt className="text-substrate-muted">{copy.duration}</dt>
            <dd className="font-mono text-substrate-hi">{formatMs(active.durationMs)} ms</dd>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dt className="text-substrate-muted">{copy.attack}</dt>
            <dd className="font-mono text-substrate-ink">{formatMs(active.attackMs)} ms</dd>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dt className="text-substrate-muted">{copy.peak}</dt>
            <dd className="font-mono text-substrate-hi">
              {formatDb(active.peakDb)} dBFS
              {isHot ? (
                <span className="ms-1 rounded bg-substrate-raised px-1 py-0.5 text-[10px] text-substrate-hi">
                  {copy.clipFlag}
                </span>
              ) : null}
            </dd>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dt className="text-substrate-muted">{copy.rms}</dt>
            <dd className="font-mono text-substrate-ink">{formatDb(active.rmsDb)} dBFS</dd>
          </div>
          <div className="flex items-baseline gap-1.5">
            <dt className="text-substrate-muted">{copy.crest}</dt>
            <dd className="font-mono text-substrate-ink">{active.crestDb.toFixed(1)} dB</dd>
          </div>
        </dl>

        {/* Compact headroom bar: RMS fill + peak tick vs 0 dBFS */}
        <div
          className="flex items-center gap-2"
          title={`${copy.headroom}: ${formatDb(active.peakDb)} dBFS`}
        >
          <span className="text-[10px] text-substrate-muted">{copy.headroom}</span>
          <div className="relative h-1.5 w-20 overflow-hidden rounded-full bg-substrate">
            <div
              className="h-full rounded-full bg-substrate-muted/80"
              style={{ width: `${rmsPct.toFixed(1)}%` }}
            />
            <div
              className="absolute inset-y-0 w-0.5 bg-substrate-hi"
              style={{ insetInlineStart: `calc(${peakPct.toFixed(1)}% - 1px)` }}
            />
          </div>
          <span className="font-mono text-[10px] text-substrate-muted tabular-nums">0</span>
        </div>
      </div>
    </div>
  );
}
