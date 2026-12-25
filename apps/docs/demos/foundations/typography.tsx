"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";

type Tab = "scale" | "numbers" | "wrap";

const ROWS = [
  { label: "Tokens", base: 1120.4 },
  { label: "Icons", base: 5964.0 },
  { label: "Latency", base: 42.18 },
];

export default function TypographyDemo() {
  const [tab, setTab] = useState<Tab>("scale");
  const [size, setSize] = useState(48);
  const [tabular, setTabular] = useState(true);
  const [tick, setTick] = useState(0);
  const [measure, setMeasure] = useState(34);
  const [smartWrap, setSmartWrap] = useState(true);

  useEffect(() => {
    if (tab !== "numbers") return;
    const id = window.setInterval(() => setTick((n) => (n + 1) % 900), 900);
    return () => window.clearInterval(id);
  }, [tab]);

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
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
        {tab === "numbers" ? (
          <Label className="flex items-center gap-2 text-xs text-muted-foreground">
            <Switch checked={tabular} onCheckedChange={setTabular} />
            <span>tabular-nums</span>
          </Label>
        ) : tab === "wrap" ? (
          <Label className="flex items-center gap-2 text-xs text-muted-foreground">
            <Switch checked={smartWrap} onCheckedChange={setSmartWrap} />
            <span>balance / pretty</span>
          </Label>
        ) : null}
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
            <span className="w-10 text-end font-mono text-xs text-foreground tabular-nums">
              {size}px
            </span>
          </div>
          <div className="flex flex-col gap-3 rounded-continuous-2xl border border-border bg-card p-6">
            <p
              className="font-display leading-[1.08] tracking-tight text-foreground"
              style={{ fontSize: size }}
            >
              Clear, quick and precise
            </p>
            <p className="text-sm text-muted-foreground">
              Fraunces 400 · IBM Plex Sans ·{" "}
              <code className="font-mono text-xs text-foreground">JetBrains Mono</code>
            </p>
          </div>
        </div>
      ) : tab === "numbers" ? (
        <div className="flex flex-col divide-y divide-border rounded-continuous-2xl border border-border bg-card px-5 py-2">
          {ROWS.map((row, idx) => {
            const val = (row.base + tick * (idx + 1) * 1.11).toFixed(2);
            return (
              <div key={row.label} className="flex items-center justify-between py-3 text-sm">
                <span className="text-muted-foreground">{row.label}</span>
                <span
                  className={
                    "font-mono text-base font-medium text-foreground " +
                    (tabular ? "tabular-nums" : "proportional-nums")
                  }
                >
                  {val}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              Measure
            </span>
            <Slider
              aria-label="Line measure"
              min={22}
              max={54}
              step={2}
              value={measure}
              onValueChange={(v) => setMeasure(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-10 text-end font-mono text-xs text-foreground tabular-nums">
              {measure}ch
            </span>
          </div>
          <div className="rounded-continuous-2xl border border-border bg-card p-6">
            <div
              className="border-s border-dashed border-foreground/25 ps-4"
              style={{ maxWidth: `${measure}ch` }}
            >
            <h4
              className={
                "font-display text-xl leading-snug text-foreground " +
                (smartWrap ? "text-balance" : "")
              }
            >
              A short heading stays balanced across two lines
            </h4>
            <p
              className={
                "mt-2 text-sm leading-relaxed text-muted-foreground " +
                (smartWrap ? "text-pretty" : "")
              }
            >
              Narrow the container to spot orphan words hanging alone on the final line of a paragraph.
            </p>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
