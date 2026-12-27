"use client";

import {
  createSoundPlayer,
  type Material,
  type SoundName,
} from "@astrafoundry/design/sounds";
import { cn } from "@astrafoundry/design";
import {
  Badge,
  Button,
  IconButton,
  Kbd,
  Panel,
  Segmented,
  Slider,
  Tooltip,
  buttonClasses,
} from "@astrafoundry/design/ui";
import { Download } from "@astrafoundry/icons/download";
import { Layers } from "@astrafoundry/icons/layers";
import { Play } from "@astrafoundry/icons/play";
import { RotateCcw } from "@astrafoundry/icons/rotate-ccw";
import { Square } from "@astrafoundry/icons/square";
import { Volume2 } from "@astrafoundry/icons/volume-2";
import { VolumeX } from "@astrafoundry/icons/volume-x";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDocsLang } from "./lang";
import { getStudioCopy, type StudioLang } from "./sound-studio/copy";
import { CueBrowser } from "./sound-studio/cue-browser";
import {
  cueMetaByName,
  cueMetas,
  getCueAnalysis,
  getCueWavBytes,
  readStudioPrefs,
  volumeToGain,
  writeStudioPrefs,
  type StudioPrefs,
} from "./sound-studio/data";
import { HandoffBar } from "./sound-studio/handoff-bar";
import { Waveform, type WaveformPlayback } from "./sound-studio/waveform";

export { SoundPlayground, type SoundPlaygroundProps } from "./sound-studio/playground";

const PREFS_EVENT = "sunbeam-studio-prefs";

interface Take {
  name: SoundName;
  material: Material;
}

type PlaybackMode = "single" | "compare" | "pair" | "rapid" | "group" | "sequence";

interface QueueStep {
  take: Take;
  gapAfterMs: number;
}

function downloadWav(name: SoundName, material: Material) {
  const bytes = getCueWavBytes(name, material);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const file = new Blob([buffer], { type: "audio/wav" });
  const link = document.createElement("a");
  link.download = `sunbeam-${name}-${material}.wav`;
  link.href = URL.createObjectURL(file);
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest("input, textarea, select, [contenteditable='true']")) return true;
  return false;
}

export interface SoundStudioProps {
  lang?: StudioLang;
}

export function SoundStudio({ lang: langProp }: SoundStudioProps = {}) {
  const contextLang = useDocsLang();
  const lang = langProp ?? contextLang;
  const copy = useMemo(() => getStudioCopy(lang), [lang]);

  // Initialize deterministically for SSR; hydrate persisted prefs in useEffect.
  const [selectedName, setSelectedName] = useState<SoundName>("toggleOn");
  const [material, setMaterial] = useState<Material>("flat");
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);

  const [compareOverlay, setCompareOverlay] = useState(true);
  const [normalized, setNormalized] = useState(false);
  const [trueTime, setTrueTime] = useState(false);

  const [playingTake, setPlayingTake] = useState<Take | null>(null);
  const [playback, setPlayback] = useState<WaveformPlayback | null>(null);
  const [mode, setMode] = useState<PlaybackMode | null>(null);
  const [activeSequenceId, setActiveSequenceId] = useState<string | null>(null);
  const [stepProgress, setStepProgress] = useState<{ current: number; total: number } | null>(null);
  const [mutedPrompt, setMutedPrompt] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const playerRef = useRef<ReturnType<typeof createSoundPlayer> | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const tokenRef = useRef(0);
  const unmuteBtnRef = useRef<HTMLButtonElement | null>(null);
  const playingRef = useRef(false);
  playingRef.current = playingTake !== null;

  const stateRef = useRef({ selectedName, material, volume, muted });
  stateRef.current = { selectedName, material, volume, muted };

  const audible = !muted && volume > 0;
  const meta = cueMetaByName[selectedName];
  const pairMeta = meta.pair ? cueMetaByName[meta.pair] : null;
  const groupCues = useMemo(
    () => cueMetas.filter((item) => item.group === meta.group).map((item) => item.name),
    [meta.group],
  );

  // During playback, display the cue/material being heard while keeping the outer Panel stable.
  const activeCueName = playingTake?.name ?? selectedName;
  const activeMaterial = playingTake?.material ?? material;
  const activeMeta = cueMetaByName[activeCueName];

  const persistPrefs = useCallback((next: StudioPrefs) => {
    writeStudioPrefs(next);
    window.dispatchEvent(new CustomEvent<StudioPrefs>(PREFS_EVENT, { detail: next }));
  }, []);

  const announce = useCallback((message: string) => {
    setAnnouncement("");
    window.requestAnimationFrame(() => setAnnouncement(message));
  }, []);

  const stop = useCallback(
    (announceStop = false) => {
      if (timerRef.current !== undefined) {
        window.clearTimeout(timerRef.current);
        timerRef.current = undefined;
      }
      playerRef.current?.stop();
      setPlayingTake(null);
      setPlayback(null);
      setMode(null);
      setActiveSequenceId(null);
      setStepProgress(null);
      if (announceStop) announce(copy.stoppedStatus);
    },
    [announce, copy.stoppedStatus],
  );

  const ensurePlayer = useCallback(() => {
    if (typeof AudioContext === "undefined") {
      setAudioUnavailable(true);
      return null;
    }
    if (!playerRef.current) {
      playerRef.current = createSoundPlayer({
        enabled: !stateRef.current.muted,
        volume: volumeToGain(stateRef.current.volume),
      });
    }
    return playerRef.current;
  }, []);

  const runQueue = useCallback(
    (
      steps: QueueStep[],
      nextMode: PlaybackMode,
      sequenceId: string | null = null,
    ) => {
      stop(false);
      if (steps.length === 0) return;

      const { muted: isMuted, volume: currentVolume } = stateRef.current;
      if (isMuted || currentVolume <= 0) {
        setMutedPrompt(true);
        announce(copy.mutedStatus);
        window.requestAnimationFrame(() => unmuteBtnRef.current?.focus());
        return;
      }

      const audio = ensurePlayer();
      if (!audio) {
        announce(copy.unavailableStatus);
        return;
      }
      setMutedPrompt(false);
      audio.setEnabled(true);
      audio.setVolume(volumeToGain(currentVolume));

      const total = steps.length;
      setMode(nextMode);
      setActiveSequenceId(sequenceId);

      const advance = (index: number) => {
        const step = steps[index];
        if (!step) {
          setPlayingTake(null);
          setPlayback(null);
          setMode(null);
          setActiveSequenceId(null);
          setStepProgress(null);
          if (total > 1) announce(copy.sequenceDone);
          return;
        }
        const analysis = getCueAnalysis(step.take.name, step.take.material);
        const token = ++tokenRef.current;
        setPlayingTake(step.take);
        setStepProgress(total > 1 ? { current: index + 1, total } : null);
        setPlayback({
          token,
          name: step.take.name,
          material: step.take.material,
          startPerfMs: performance.now(),
          durationMs: analysis.durationMs,
        });
        audio.play(step.take.name, step.take.material);

        const waitMs =
          index < total - 1
            ? step.gapAfterMs
            : Math.max(Math.round(analysis.durationMs) + 120, 220);
        timerRef.current = window.setTimeout(() => advance(index + 1), waitMs);
      };

      advance(0);
    },
    [announce, copy.mutedStatus, copy.sequenceDone, copy.unavailableStatus, ensurePlayer, stop],
  );

  const playSingle = useCallback(
    (name: SoundName, surface?: Material) => {
      const targetMaterial = surface ?? stateRef.current.material;
      const analysis = getCueAnalysis(name, targetMaterial);
      runQueue(
        [{ take: { name, material: targetMaterial }, gapAfterMs: analysis.durationMs + 120 }],
        "single",
      );
    },
    [runQueue],
  );

  const playCompare = useCallback(
    (name: SoundName) => {
      setCompareOverlay(true);
      const flatDur = getCueAnalysis(name, "flat").durationMs;
      const raisedDur = getCueAnalysis(name, "raised").durationMs;
      runQueue(
        [
          { take: { name, material: "flat" }, gapAfterMs: Math.max(flatDur + 180, 280) },
          { take: { name, material: "raised" }, gapAfterMs: raisedDur + 140 },
        ],
        "compare",
      );
    },
    [runQueue],
  );

  const playPair = useCallback(() => {
    const { selectedName: name, material: surf } = stateRef.current;
    const paired = cueMetaByName[name].pair;
    if (!paired) return;
    const firstDur = getCueAnalysis(name, surf).durationMs;
    const secondDur = getCueAnalysis(paired, surf).durationMs;
    runQueue(
      [
        { take: { name, material: surf }, gapAfterMs: Math.max(firstDur + 160, 260) },
        { take: { name: paired, material: surf }, gapAfterMs: secondDur + 140 },
      ],
      "pair",
    );
  }, [runQueue]);

  const playRapid = useCallback(() => {
    const { selectedName: name, material: surf } = stateRef.current;
    const dur = getCueAnalysis(name, surf).durationMs;
    const gap = Math.max(Math.round(dur) + 40, 110);
    runQueue(
      Array.from({ length: 4 }, () => ({
        take: { name, material: surf },
        gapAfterMs: gap,
      })),
      "rapid",
    );
  }, [runQueue]);

  const playGroup = useCallback(() => {
    const { selectedName: name, material: surf } = stateRef.current;
    const group = cueMetaByName[name].group;
    const items = cueMetas.filter((item) => item.group === group).map((item) => item.name);
    runQueue(
      items.map((item) => ({
        take: { name: item, material: surf },
        gapAfterMs: Math.max(Math.round(getCueAnalysis(item, surf).durationMs) + 220, 340),
      })),
      "group",
    );
  }, [runQueue]);

  const playSequence = useCallback(
    (id: string, cues: readonly SoundName[], gapMs: number) => {
      const surf = stateRef.current.material;
      runQueue(
        cues.map((item) => ({
          take: { name: item, material: surf },
          gapAfterMs: Math.max(Math.round(getCueAnalysis(item, surf).durationMs) + gapMs, 160),
        })),
        "sequence",
        id,
      );
    },
    [runQueue],
  );

  const changeMaterial = useCallback(
    (next: Material) => {
      setMaterial(next);
      persistPrefs({
        muted: stateRef.current.muted,
        volume: stateRef.current.volume,
        material: next,
      });
    },
    [persistPrefs],
  );

  const changeVolume = useCallback(
    (pct: number) => {
      const nextVol = Math.max(0, Math.min(1, pct / 100));
      const nextMuted = nextVol === 0;
      setVolume(nextVol);
      setMuted(nextMuted);
      setMutedPrompt(false);
      playerRef.current?.setEnabled(!nextMuted);
      playerRef.current?.setVolume(volumeToGain(nextVol));
      if (nextMuted) stop(false);
      persistPrefs({
        muted: nextMuted,
        volume: nextVol,
        material: stateRef.current.material,
      });
    },
    [persistPrefs, stop],
  );

  const toggleMute = useCallback(() => {
    if (!stateRef.current.muted && stateRef.current.volume > 0) {
      stop(false);
      setMuted(true);
      playerRef.current?.setEnabled(false);
      announce(copy.mutedStatus);
      persistPrefs({
        muted: true,
        volume: stateRef.current.volume,
        material: stateRef.current.material,
      });
    } else {
      const nextVol = stateRef.current.volume > 0 ? stateRef.current.volume : 0.85;
      setMuted(false);
      setVolume(nextVol);
      setMutedPrompt(false);
      playerRef.current?.setEnabled(true);
      playerRef.current?.setVolume(volumeToGain(nextVol));
      announce(copy.readyStatus);
      persistPrefs({
        muted: false,
        volume: nextVol,
        material: stateRef.current.material,
      });
    }
  }, [announce, copy.mutedStatus, copy.readyStatus, persistPrefs, stop]);

  // Hydrate prefs from localStorage and listen to cross-component updates.
  useEffect(() => {
    if (typeof AudioContext === "undefined") {
      setAudioUnavailable(true);
    }
    const stored = readStudioPrefs();
    setMuted(stored.muted);
    setVolume(stored.volume);
    setMaterial(stored.material);

    const onCustom = (event: Event) => {
      const detail = (event as CustomEvent<StudioPrefs>).detail;
      if (!detail) return;
      setMuted(detail.muted);
      setVolume(detail.volume);
      if (playerRef.current) {
        playerRef.current.setEnabled(!detail.muted);
        playerRef.current.setVolume(volumeToGain(detail.volume));
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== "sunbeam-sound-studio-prefs-v1") return;
      const next = readStudioPrefs();
      setMuted(next.muted);
      setVolume(next.volume);
      if (playerRef.current) {
        playerRef.current.setEnabled(!next.muted);
        playerRef.current.setVolume(volumeToGain(next.volume));
      }
    };
    window.addEventListener(PREFS_EVENT, onCustom);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PREFS_EVENT, onCustom);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // Keyboard shortcuts + visibility cleanup + unmount disposal.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stop(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;

      if (event.key === "Escape") {
        if (playingRef.current) {
          event.preventDefault();
          stop(true);
        }
        return;
      }

      const lower = event.key.toLowerCase();
      if (lower === "m") {
        event.preventDefault();
        toggleMute();
      } else if (lower === "f") {
        event.preventDefault();
        changeMaterial("flat");
      } else if (lower === "r") {
        event.preventDefault();
        changeMaterial("raised");
      } else if (lower === "c") {
        event.preventDefault();
        playCompare(stateRef.current.selectedName);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("keydown", onKeyDown);
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
      playerRef.current?.dispose();
      playerRef.current = null;
    };
  }, [changeMaterial, playCompare, stop, toggleMute]);

  const volPercent = audible ? Math.round(volume * 100) : 0;
  const isPlayingGroup = mode === "group";
  const isComparing = mode === "compare";

  return (
    <section
      aria-label={copy.studioLabel}
      data-sound="off"
      className="not-prose prose-isolate @container text-sm"
    >
      {/* Restrained polite live region for global state changes only */}
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>

      {/* Top compact sticky control rail (Mute first in tab order) */}
      <div
        data-material="raised"
        className="sticky top-14 z-20 mb-2 flex flex-wrap items-center justify-between gap-2 rounded-continuous-2xl border border-border bg-card/95 px-2.5 py-2 backdrop-blur-sm"
      >
        <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-2">
          <IconButton
            label={audible ? copy.mute : copy.unmute}
            variant="ghost"
            size="sm"
            aria-pressed={!audible}
            onClick={toggleMute}
            className="shrink-0 aria-pressed:bg-flat-face-pressed aria-pressed:text-foreground"
          >
            {audible ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
          </IconButton>

          <div className="flex min-w-20 max-w-44 flex-1 items-center gap-2">
            <Slider
              aria-label={copy.volume}
              min={0}
              max={100}
              step={1}
              value={volPercent}
              onValueChange={(v) => changeVolume(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-9 shrink-0 text-end font-mono text-xs tabular-nums text-muted-foreground">
              {volPercent}%
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Segmented<Material>
            label={copy.materialLabel}
            options={[
              { value: "flat", label: copy.flat },
              { value: "raised", label: copy.raised },
            ]}
            value={material}
            onValueChange={(next) => {
              changeMaterial(next);
              if (audible) playSingle(selectedName, next);
            }}
            className="[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-xs"
          />
          <Button
            size="sm"
            variant="ghost"
            disabled={!playingTake}
            onClick={() => stop(true)}
            aria-label={copy.stop}
            className="gap-1.5"
          >
            <Square aria-hidden className="size-3 fill-current" />
            <span className="hidden @sm:inline">{copy.stop}</span>
            <Kbd className="hidden @md:inline-flex">Esc</Kbd>
          </Button>
        </div>
      </div>

      {/* Calm inline status banner (only visible when needed) */}
      {audioUnavailable ? (
        <div
          role="status"
          className="mb-2 flex items-center justify-between gap-2 rounded-continuous-xl border border-border bg-flat-face px-3 py-2 text-xs text-muted-foreground"
        >
          <span>{copy.unavailableStatus}</span>
        </div>
      ) : !audible ? (
        <div
          role="status"
          className={cn(
            "mb-2 flex flex-wrap items-center justify-between gap-2 rounded-continuous-xl border px-3 py-2 text-xs transition-colors",
            mutedPrompt
              ? "border-foreground/40 bg-flat-face-pressed text-foreground"
              : "border-border bg-flat-face text-muted-foreground",
          )}
        >
          <span>{copy.mutedStatus}</span>
          <button
            ref={unmuteBtnRef}
            type="button"
            onClick={toggleMute}
            className={buttonClasses("secondary", "sm")}
          >
            {copy.unmuteAction}
          </button>
        </div>
      ) : null}

      {/* Stable outer raised Panel (never morphs flat↔raised during Compare) */}
      <Panel material="raised" className="flex flex-col gap-3 p-2 @md:p-3">
        {/* Selected cue header */}
        <div className="flex flex-wrap items-start justify-between gap-2 px-1.5 pt-1">
          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-medium leading-tight text-foreground">
                {activeMeta[lang]}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {activeCueName}
              </span>
              <Badge variant="soft">{copy.groups[activeMeta.group]}</Badge>
              {isComparing ? (
                <Badge variant="outline">
                  {activeMaterial === "flat" ? copy.flat : copy.raised}
                </Badge>
              ) : null}
              {stepProgress && !isComparing ? (
                <Badge variant="outline" className="font-mono">
                  {copy.playingSequence(stepProgress.current, stepProgress.total)}
                </Badge>
              ) : null}
            </div>
            <p className="text-xs text-pretty text-muted-foreground">
              {activeMeta.intent[lang]}
            </p>
          </div>

          {pairMeta && !playingTake ? (
            <button
              type="button"
              onClick={() => {
                setSelectedName(pairMeta.name);
              }}
              aria-label={copy.jumpToPair(pairMeta[lang])}
              className={cn(
                "inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-border bg-flat-face px-2.5 text-xs font-medium text-foreground",
                "transition-[background-color,scale] duration-(--duration-press) hover:bg-flat-face-hover active:scale-[0.97]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
            >
              <span aria-hidden>↔</span>
              <span>{pairMeta[lang]}</span>
            </button>
          ) : null}
        </div>

        {/* Always-dark real-PCM Waveform stage (concentric radius inside p-2 Panel) */}
        <Waveform
          name={activeCueName}
          material={activeMaterial}
          lang={lang}
          compareOverlay={compareOverlay}
          onCompareOverlayChange={setCompareOverlay}
          normalized={normalized}
          onNormalizedChange={setNormalized}
          trueTime={trueTime}
          onTrueTimeChange={setTrueTime}
          playback={playback}
        />

        {/* Transport row — ONLY Play uses primary yellow */}
        <div className="flex flex-wrap items-center gap-1.5 px-0.5">
          <Button
            size="sm"
            onClick={() => {
              if (playingTake && mode === "single") stop(true);
              else playSingle(selectedName, material);
            }}
          >
            {playingTake && mode === "single" ? (
              <Square aria-hidden />
            ) : (
              <Play aria-hidden />
            )}
            {playingTake && mode === "single" ? copy.stop : copy.play}
          </Button>

          <Button
            size="sm"
            variant="secondary"
            aria-pressed={isComparing}
            onClick={() => {
              if (isComparing) stop(true);
              else playCompare(selectedName);
            }}
            className="aria-pressed:bg-flat-face-pressed"
          >
            <Layers aria-hidden />
            {copy.compare}
          </Button>

          {pairMeta ? (
            <Button
              size="sm"
              variant="secondary"
              aria-pressed={mode === "pair"}
              onClick={() => {
                if (mode === "pair") stop(true);
                else playPair();
              }}
              className="aria-pressed:bg-flat-face-pressed"
            >
              <span aria-hidden className="text-xs">↔</span>
              {copy.pair}
            </Button>
          ) : null}

          <Button
            size="sm"
            variant="secondary"
            aria-pressed={mode === "rapid"}
            onClick={() => {
              if (mode === "rapid") stop(true);
              else playRapid();
            }}
            className="aria-pressed:bg-flat-face-pressed"
          >
            <RotateCcw aria-hidden />
            {copy.rapid}
          </Button>

          <Button
            size="sm"
            variant="secondary"
            aria-pressed={isPlayingGroup}
            onClick={() => {
              if (isPlayingGroup) stop(true);
              else playGroup();
            }}
            className="aria-pressed:bg-flat-face-pressed"
          >
            {isPlayingGroup ? <Square aria-hidden /> : <Play aria-hidden />}
            {isPlayingGroup ? copy.stopGroup : `${copy.playGroup} (${groupCues.length})`}
          </Button>

          <Tooltip content={copy.wavTooltip}>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => downloadWav(activeCueName, activeMaterial)}
              aria-label={copy.downloadAria(
                activeMeta[lang],
                activeMaterial === "flat" ? copy.flat : copy.raised,
              )}
              className="@md:ms-auto"
            >
              <Download aria-hidden />
              {copy.wav}
            </Button>
          </Tooltip>
        </div>

        {/* Cue browser with search, category filter, roving tabindex, and curated sequences */}
        <CueBrowser
          lang={lang}
          copy={copy}
          selectedName={selectedName}
          playingTake={playingTake}
          material={material}
          onSelect={(name) => {
            if (playingTake) stop(false);
            setSelectedName(name);
          }}
          onPlay={(name, surface) => {
            setSelectedName(name);
            playSingle(name, surface);
          }}
          onPlaySequence={playSequence}
          activeSequenceId={activeSequenceId}
          activeSequenceStep={stepProgress}
          onStop={() => stop(true)}
        />

        {/* Developer handoff snippet bar */}
        <HandoffBar
          name={activeCueName}
          material={activeMaterial}
          lang={lang}
          copy={copy}
        />
      </Panel>
    </section>
  );
}
