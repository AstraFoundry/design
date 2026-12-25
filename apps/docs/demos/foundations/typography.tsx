"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";

type Tab = "scale" | "numbers" | "wrap";
type SpacingMode = "uniform" | "optical";

const METRIC_LABELS = [
  { label: "Throughput", unit: "ops/s" },
  { label: "Transfer", unit: "MB/s" },
  { label: "Latency", unit: "ms" },
] as const;

const METRIC_FRAMES = [
  ["1,111.11", "111.11", "11.11"],
  ["8,888.88", "888.88", "88.88"],
  ["1,141.18", "141.18", "14.11"],
  ["8,080.84", "808.48", "80.88"],
  ["1,118.11", "118.11", "11.18"],
  ["6,880.48", "680.84", "68.40"],
] as const;

export default function TypographyDemo() {
  const [tab, setTab] = useState<Tab>("scale");
  const [mode, setMode] = useState<SpacingMode>("optical");
  const [size, setSize] = useState(48);
  const [tabular, setTabular] = useState(true);
  const [frame, setFrame] = useState(0);
  const [measure, setMeasure] = useState(44);
  const [smartWrap, setSmartWrap] = useState(true);

  useEffect(() => {
    if (tab !== "numbers") return;
    const id = window.setInterval(
      () => setFrame((n) => (n + 1) % METRIC_FRAMES.length),
      850,
    );
    return () => window.clearInterval(id);
  }, [tab]);

  const optical = mode === "optical";
  const progress = (size - 32) / 32;
  const displayLineHeight = optical
    ? Number((1.12 - progress * 0.14).toFixed(2))
    : 1.5;
  const displayTracking = optical
    ? Number((-0.01 - progress * 0.02).toFixed(3))
    : 0;
  const labelTracking = optical ? 0.08 : 0;
  const codeSize = optical ? 13.5 : 16;

  const inComfortZone = measure >= 45 && measure <= 65;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Specimen"
          value={tab}
          onValueChange={setTab}
          options={[
            { value: "scale", label: "Scale" },
            { value: "numbers", label: "Numbers" },
            { value: "wrap", label: "Wrapping" },
          ]}
        />
        {tab === "scale" ? (
          <Segmented
            label="Spacing mode"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: "uniform", label: "Uniform" },
              { value: "optical", label: "Optical" },
            ]}
          />
        ) : tab === "numbers" ? (
          <Label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <Switch checked={tabular} onCheckedChange={setTabular} />
            <span>tabular-nums</span>
          </Label>
        ) : (
          <Label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <Switch checked={smartWrap} onCheckedChange={setSmartWrap} />
            <span>balance / pretty</span>
          </Label>
        )}
      </div>

      {tab === "scale" ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              Display
            </span>
            <Slider
              aria-label="Display size"
              min={32}
              max={64}
              step={2}
              value={size}
              onValueChange={(v) => setSize(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-12 text-end font-mono text-xs text-foreground tabular-nums">
              {size}
              {"\u00A0"}px
            </span>
          </div>

          <div className="flex flex-col gap-4 rounded-continuous-2xl border border-border bg-card p-6">
            <div className="flex flex-col gap-2">
              <p
                className="text-xs font-medium uppercase text-muted-foreground transition-[letter-spacing] duration-(--duration-toggle)"
                style={{ letterSpacing: `${labelTracking}em` }}
              >
                Display scale · Fraunces 400
              </p>
              <p
                className="font-display text-balance text-foreground transition-[line-height,letter-spacing] duration-(--duration-toggle)"
                style={{
                  fontSize: size,
                  lineHeight: displayLineHeight,
                  letterSpacing: `${displayTracking}em`,
                }}
              >
                Clear, quick and built for real work
              </p>
            </div>

            <p className="text-base leading-relaxed text-pretty text-muted-foreground">
              Body copy stays in IBM Plex Sans while{" "}
              <code
                className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground transition-[font-size] duration-(--duration-toggle)"
                style={{ fontSize: `${codeSize}px` }}
              >
                tabular-nums
              </code>{" "}
              and{" "}
              <code
                className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground transition-[font-size] duration-(--duration-toggle)"
                style={{ fontSize: `${codeSize}px` }}
              >
                text-pretty
              </code>{" "}
              scale down to match its x-height.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 font-mono text-xs text-muted-foreground tabular-nums">
              <span>lh {displayLineHeight.toFixed(2)}</span>
              <span>
                tracking {displayTracking === 0 ? "0em" : `${displayTracking}em`}
              </span>
              <span>
                label {labelTracking === 0 ? "0em" : `+${labelTracking.toFixed(2)}em`}
              </span>
              <span>
                code {codeSize}
                {"\u00A0"}px ({optical ? "0.85em" : "1em"})
              </span>
            </div>
          </div>
        </div>
      ) : tab === "numbers" ? (
        <div className="flex flex-col gap-5 rounded-continuous-2xl border border-border bg-card p-6">
          <div className="flex flex-col gap-4">
            {METRIC_LABELS.map((row, idx) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4"
              >
                <span className="text-sm text-muted-foreground">{row.label}</span>
                <div className="flex items-baseline gap-2">
                  <span
                    className={
                      "font-sans text-lg font-medium text-foreground " +
                      (tabular ? "tabular-nums" : "proportional-nums")
                    }
                  >
                    {METRIC_FRAMES[frame][idx]}
                  </span>
                  <span className="w-11 text-start text-xs text-muted-foreground">
                    {row.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="border-t border-border pt-3 font-mono text-xs text-muted-foreground">
            IBM Plex Sans · font-variant-numeric:{" "}
            <span className="text-foreground">
              {tabular ? "tabular-nums" : "proportional-nums"}
            </span>
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              Measure
            </span>
            <Slider
              aria-label="Line measure"
              min={24}
              max={66}
              step={2}
              value={measure}
              onValueChange={(v) => setMeasure(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-12 text-end font-mono text-xs text-foreground tabular-nums">
              {measure}ch
            </span>
          </div>

          <div className="flex flex-col gap-4 rounded-continuous-2xl border border-border bg-card p-6">
            <div
              className="border-s border-dashed border-foreground/25 ps-4 text-sm"
              style={{ maxWidth: `${measure}ch` }}
            >
              <h4
                className={
                  "font-display text-xl leading-snug text-foreground " +
                  (smartWrap ? "text-balance" : "")
                }
              >
                A short display heading stays visually balanced across two lines
              </h4>
              <p
                className={
                  "mt-2 text-sm leading-relaxed text-muted-foreground " +
                  (smartWrap ? "text-pretty" : "")
                }
              >
                Drag the measure slider between narrow columns and the 45–65ch
                reading comfort zone to see how text-pretty keeps a single
                orphan word from sitting alone on the final line.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-xs text-muted-foreground tabular-nums">
              <span>Recommended comfort zone: 45–65ch</span>
              <span className={inComfortZone ? "text-foreground" : ""}>
                {inComfortZone
                  ? `${measure}ch · in comfort zone`
                  : measure < 45
                    ? `${measure}ch · narrower than 45ch`
                    : `${measure}ch · wider than 65ch`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
