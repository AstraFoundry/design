"use client";

import type { Material, SoundGroup, SoundName } from "@astrafoundry/design/sounds";
import { cn } from "@astrafoundry/design";
import { ScrollArea } from "@astrafoundry/design/ui";
import { Play } from "@astrafoundry/icons/play";
import { Search } from "@astrafoundry/icons/search";
import { Square } from "@astrafoundry/icons/square";
import { X } from "@astrafoundry/icons/x";
import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { StudioCopy, StudioLang } from "./copy";
import {
  cueGroups,
  cueMetaByName,
  cueMetas,
  curatedSequences,
  getCueAnalysis,
  type CueMeta,
} from "./data";

type GroupFilter = "all" | SoundGroup;

export interface CueBrowserProps {
  lang: StudioLang;
  copy: StudioCopy;
  selectedName: SoundName;
  playingTake: { name: SoundName; material: Material } | null;
  material: Material;
  onSelect: (name: SoundName) => void;
  onPlay: (name: SoundName, material?: Material) => void;
  onPlaySequence: (id: string, cues: readonly SoundName[], gapMs: number) => void;
  activeSequenceId: string | null;
  activeSequenceStep: { current: number; total: number } | null;
  onStop: () => void;
}

export function CueBrowser({
  lang,
  copy,
  selectedName,
  playingTake,
  material,
  onSelect,
  onPlay,
  onPlaySequence,
  activeSequenceId,
  activeSequenceStep,
  onStop,
}: CueBrowserProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<GroupFilter>("all");
  const rowRefs = useRef<Partial<Record<SoundName, HTMLButtonElement | null>>>({});

  const groupCounts = useMemo(() => {
    const counts: Record<SoundGroup, number> = {
      controls: 0,
      navigation: 0,
      objects: 0,
      feedback: 0,
      activity: 0,
    };
    for (const meta of cueMetas) counts[meta.group] += 1;
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cueMetas.filter((meta) => {
      if (filter !== "all" && meta.group !== filter) return false;
      if (!q) return true;
      return (
        meta.name.toLowerCase().includes(q) ||
        meta.zh.toLowerCase().includes(q) ||
        meta.en.toLowerCase().includes(q) ||
        meta.intent.zh.toLowerCase().includes(q) ||
        meta.intent.en.toLowerCase().includes(q) ||
        meta.group.toLowerCase().includes(q) ||
        copy.groups[meta.group].toLowerCase().includes(q)
      );
    });
  }, [query, filter, copy.groups]);

  const sections = useMemo(() => {
    const grouped: { group: SoundGroup; items: CueMeta[] }[] = [];
    for (const group of cueGroups) {
      const items = filtered.filter((item) => item.group === group);
      if (items.length > 0) grouped.push({ group, items });
    }
    return grouped;
  }, [filtered]);

  const flatOrder = useMemo(
    () => sections.flatMap((section) => section.items.map((item) => item.name)),
    [sections],
  );

  // Cache durations for the active material so every row displays accurate ms.
  const durationByName = useMemo(() => {
    const map = {} as Record<SoundName, number>;
    for (const meta of cueMetas) {
      map[meta.name] = Math.round(getCueAnalysis(meta.name, material).durationMs);
    }
    return map;
  }, [material]);

  const activeTabStopName = flatOrder.includes(selectedName)
    ? selectedName
    : (flatOrder[0] ?? null);

  function moveFocus(nextIndex: number) {
    if (flatOrder.length === 0) return;
    const clamped = ((nextIndex % flatOrder.length) + flatOrder.length) % flatOrder.length;
    const nextName = flatOrder[clamped];
    if (!nextName) return;
    onSelect(nextName);
    const node = rowRefs.current[nextName];
    if (node) {
      node.focus();
      node.scrollIntoView({ block: "nearest" });
    }
  }

  function handleRowKeyDown(event: KeyboardEvent<HTMLButtonElement>, name: SoundName) {
    const index = flatOrder.indexOf(name);
    if (index === -1) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveFocus(flatOrder.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onPlay(name, material);
    }
  }

  const filterChips: { value: GroupFilter; label: string; count: number }[] = [
    { value: "all", label: copy.allGroups, count: cueMetas.length },
    ...cueGroups.map((group) => ({
      value: group,
      label: copy.groups[group],
      count: groupCounts[group],
    })),
  ];

  return (
    <div className="flex flex-col gap-3 border-t border-border pt-3">
      {/* Curated sequences strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="me-1 text-xs font-medium text-muted-foreground">
          {copy.sequencesLabel}
        </span>
        {curatedSequences.map((seq) => {
          const isRunning = activeSequenceId === seq.id;
          return (
            <button
              key={seq.id}
              type="button"
              aria-pressed={isRunning}
              onClick={() => {
                if (isRunning) onStop();
                else onPlaySequence(seq.id, seq.cues, seq.gapMs);
              }}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium whitespace-nowrap",
                "transition-[background-color,border-color,color,scale] duration-(--duration-press) ease-out active:scale-[0.97]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isRunning
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-flat-face text-foreground hover:bg-flat-face-hover",
              )}
            >
              {isRunning ? (
                <Square aria-hidden className="size-2.5 fill-current" />
              ) : (
                <Play aria-hidden className="size-2.5 fill-current" />
              )}
              <span>{seq.label[lang]}</span>
              {isRunning && activeSequenceStep ? (
                <span className="font-mono text-[11px] tabular-nums opacity-80">
                  {activeSequenceStep.current}/{activeSequenceStep.total}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Search + group filter pills */}
      <div className="flex flex-col gap-2">
        <div className="relative flex items-center">
          <Search
            aria-hidden
            className="pointer-events-none absolute start-3 size-3.5 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchPlaceholder}
            className={cn(
              "h-9 w-full rounded-full border border-border bg-flat-face ps-8 pe-8 text-sm text-foreground placeholder:text-muted-foreground",
              "transition-[border-color,background-color] duration-(--duration-press)",
              "hover:bg-flat-face-hover focus-visible:bg-card focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
              "[&::-webkit-search-cancel-button]:hidden",
            )}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={copy.clearSearch}
              className="absolute end-1.5 inline-flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-flat-face-pressed hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X aria-hidden className="size-3.5" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label={copy.browserLabel}
          className="flex flex-wrap items-center gap-1"
        >
          {filterChips.map((chip) => {
            const active = filter === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(chip.value)}
                className={cn(
                  "inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-medium whitespace-nowrap",
                  "transition-[background-color,color] duration-(--duration-press)",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-flat-face-hover hover:text-foreground",
                )}
              >
                <span>{chip.label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    active ? "opacity-75" : "text-faint",
                  )}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Intent-grouped compact cue list */}
      {sections.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-continuous-xl border border-border bg-flat-face px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground">{copy.noResults}</p>
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="rounded-full px-3 py-1 text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {copy.clearSearch}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="overflow-hidden rounded-continuous-xl border border-border bg-card">
          <ScrollArea viewportClassName="max-h-[26rem]">
            <div className="flex flex-col divide-y divide-border" aria-label={copy.browserLabel}>
              {sections.map(({ group, items }) => (
                <div key={group} role="group" aria-label={copy.groups[group]}>
                  {filter === "all" ? (
                    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 px-3 py-1.5 backdrop-blur-xs">
                      <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        {copy.groups[group]}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-faint">
                        {items.length}
                      </span>
                    </div>
                  ) : null}
                  <ul className="m-0 list-none divide-y divide-border/70 p-0">
                    {items.map((meta) => {
                      const isSelected = meta.name === selectedName;
                      const isPlayingFlat =
                        playingTake?.name === meta.name && playingTake.material === "flat";
                      const isPlayingRaised =
                        playingTake?.name === meta.name && playingTake.material === "raised";
                      const isPlayingAny = isPlayingFlat || isPlayingRaised;
                      const pairLabel = meta.pair ? cueMetaByName[meta.pair][lang] : null;
                      const isTabStop = meta.name === activeTabStopName;

                      return (
                        <li
                          key={meta.name}
                          className={cn(
                            "flex items-center gap-1.5 px-1.5 py-1 transition-colors duration-(--duration-press)",
                            isSelected
                              ? "bg-flat-face-pressed"
                              : "hover:bg-flat-face",
                          )}
                        >
                          <button
                            ref={(el) => {
                              rowRefs.current[meta.name] = el;
                            }}
                            type="button"
                            tabIndex={isTabStop ? 0 : -1}
                            aria-current={isSelected ? "true" : undefined}
                            aria-label={`${meta[lang]}, ${meta.name}, ${material === "flat" ? copy.flat : copy.raised}, ${durationByName[meta.name]} ms`}
                            onKeyDown={(event) => handleRowKeyDown(event, meta.name)}
                            onClick={() => {
                              onSelect(meta.name);
                              onPlay(meta.name, material);
                            }}
                            className={cn(
                              "flex min-w-0 flex-1 items-center gap-2 rounded-lg px-2 py-1.5 text-start",
                              "focus-visible:outline-2 focus-visible:outline-offset-[-1px] focus-visible:outline-ring",
                            )}
                          >
                            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                              <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span className="inline-flex items-center gap-1.5 text-[13px] leading-snug font-medium text-foreground">
                                  {isPlayingAny ? (
                                    <span
                                      aria-hidden
                                      className="size-1.5 shrink-0 rounded-full bg-foreground"
                                    />
                                  ) : null}
                                  {meta[lang]}
                                </span>
                                <span className="font-mono text-[11px] text-muted-foreground">
                                  {meta.name}
                                </span>
                                {meta.frequent ? (
                                  <span className="hidden rounded-full bg-secondary px-1.5 py-px text-[10px] font-medium text-muted-foreground @sm:inline-flex">
                                    {copy.frequentTag}
                                  </span>
                                ) : null}
                                {pairLabel ? (
                                  <span
                                    aria-hidden
                                    className="hidden text-[11px] text-faint @md:inline"
                                  >
                                    ↔ {pairLabel}
                                  </span>
                                ) : null}
                              </span>
                              <span className="truncate text-xs text-muted-foreground">
                                {meta.intent[lang]}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                              {durationByName[meta.name]} ms
                            </span>
                          </button>

                          {/* Inline F / R direct audition triggers (no nested buttons) */}
                          <div className="flex shrink-0 items-center gap-0.5 pe-1">
                            <button
                              type="button"
                              aria-label={`${meta[lang]} · ${copy.flat}`}
                              title={`${copy.flat} (${Math.round(getCueAnalysis(meta.name, "flat").durationMs)} ms)`}
                              aria-pressed={isPlayingFlat}
                              onClick={() => {
                                onSelect(meta.name);
                                onPlay(meta.name, "flat");
                              }}
                              className={cn(
                                "inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-medium",
                                "transition-[background-color,color,scale] duration-(--duration-press) active:scale-95",
                                "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                                isPlayingFlat
                                  ? "bg-foreground text-background"
                                  : "text-muted-foreground hover:bg-flat-face-hover hover:text-foreground",
                              )}
                            >
                              {copy.quickFlat}
                            </button>
                            <button
                              type="button"
                              aria-label={`${meta[lang]} · ${copy.raised}`}
                              title={`${copy.raised} (${Math.round(getCueAnalysis(meta.name, "raised").durationMs)} ms)`}
                              aria-pressed={isPlayingRaised}
                              onClick={() => {
                                onSelect(meta.name);
                                onPlay(meta.name, "raised");
                              }}
                              className={cn(
                                "inline-flex size-6 items-center justify-center rounded-full font-mono text-[11px] font-medium",
                                "transition-[background-color,color,scale] duration-(--duration-press) active:scale-95",
                                "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
                                isPlayingRaised
                                  ? "bg-foreground text-background"
                                  : "text-muted-foreground hover:bg-flat-face-hover hover:text-foreground",
                              )}
                            >
                              {copy.quickRaised}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      <p className="text-xs text-muted-foreground">{copy.shortcutsHint}</p>
    </div>
  );
}
