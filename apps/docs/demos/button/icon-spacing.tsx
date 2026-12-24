"use client";

import { Button, Label, Segmented, Separator, Switch } from "@astrafoundry/design/ui";
import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { ChevronDown } from "@astrafoundry/design/icons/chevron-down";
import { Download } from "@astrafoundry/design/icons/download";
import { Play } from "@astrafoundry/design/icons/play";
import { Plus } from "@astrafoundry/design/icons/plus";
import { useState, type CSSProperties } from "react";

type Step = "0" | "1" | "2" | "3" | "4";

const STEPS: readonly {
  value: Step;
  label: string;
  caption: string;
  delta: string;
}[] = [
  {
    value: "0",
    label: "Before",
    caption: "Symmetric 16px padding, 20px icon, 10px gap, geometric center.",
    delta: "0px",
  },
  {
    value: "1",
    label: "Pad",
    caption: "Icon side drops 4px to match the glyph's internal air (16px → 12px).",
    delta: "−4px",
  },
  {
    value: "2",
    label: "Icon",
    caption: "Icon shrinks to match the label cap height (20px → 16px).",
    delta: "−8px",
  },
  {
    value: "3",
    label: "Gap",
    caption: "Tighter icon-to-label gap binds the pair together (10px → 6px).",
    delta: "−12px",
  },
  {
    value: "4",
    label: "Nudge",
    caption:
      "Asymmetric glyphs shift 1px toward visual center (▸ inline-end, ∨ down).",
    delta: "−12px",
  },
];

interface Specimen {
  label: string;
  icon: typeof Plus;
  variant: "primary" | "secondary";
  side: "start" | "end";
  nudge?: "inline-end" | "down";
}

const LEADING: readonly Specimen[] = [
  { label: "New project", icon: Plus, variant: "primary", side: "start" },
  { label: "Export", icon: Download, variant: "secondary", side: "start" },
  {
    label: "Watch demo",
    icon: Play,
    variant: "secondary",
    side: "start",
    nudge: "inline-end",
  },
];

const TRAILING: readonly Specimen[] = [
  { label: "Continue", icon: ArrowRight, variant: "primary", side: "end" },
  {
    label: "Sort",
    icon: ChevronDown,
    variant: "secondary",
    side: "end",
    nudge: "down",
  },
];

function hatch(token: string): CSSProperties {
  return {
    backgroundImage: `repeating-linear-gradient(-45deg, color-mix(in srgb, ${token} 32%, transparent) 0 2px, transparent 2px 5px)`,
    boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${token} 65%, transparent)`,
  };
}

function LegendItem({ token, label }: { token: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-hidden
        className="size-2.5 rounded-[2px]"
        style={hatch(token)}
      />
      <span>{label}</span>
    </span>
  );
}

function SpecimenButton({
  specimen,
  step,
  guides,
}: {
  specimen: Specimen;
  step: number;
  guides: boolean;
}) {
  const Icon = specimen.icon;
  const padText = 16;
  const padIcon = step >= 1 ? 12 : 16;
  const iconSize = step >= 2 ? 16 : 20;
  const gap = step >= 3 ? 6 : 10;
  const nudged = step >= 4 && specimen.nudge;

  const isStart = specimen.side === "start";
  const showPad = guides && step >= 1;
  const showIcon = guides && step >= 2;
  const showGap = guides && step >= 3;
  const showNudge = guides && step >= 4 && Boolean(specimen.nudge);

  const iconEl = (
    <span
      className="relative inline-flex shrink-0 items-center justify-center transition-[width,height] duration-200 ease-out motion-reduce:transition-none"
      style={{ width: iconSize, height: iconSize }}
    >
      {showNudge ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2px]"
          style={hatch("var(--accent-foreground)")}
        />
      ) : showIcon ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2px]"
          style={hatch("var(--info)")}
        />
      ) : null}
      <Icon
        aria-hidden
        className={`relative z-10 transition-transform duration-200 ease-out motion-reduce:transition-none ${iconSize === 20 ? "size-5" : "size-4"} ${
          nudged === "inline-end"
            ? "translate-x-px rtl:-translate-x-px"
            : nudged === "down"
              ? "translate-y-px"
              : ""
        }`}
      />
    </span>
  );

  const gapEl = (
    <span
      aria-hidden
      className="relative inline-flex shrink-0 self-stretch transition-[width] duration-200 ease-out motion-reduce:transition-none"
      style={{ width: gap }}
    >
      {showGap ? (
        <span
          className="pointer-events-none absolute inset-0"
          style={hatch("var(--success)")}
        />
      ) : null}
    </span>
  );

  return (
    <Button
      variant={specimen.variant}
      size="md"
      className="relative overflow-hidden transition-[padding,background-color,color,box-shadow,scale] duration-200 ease-out motion-reduce:transition-none"
      style={{
        gap: 0,
        paddingInlineStart: isStart ? padIcon : padText,
        paddingInlineEnd: isStart ? padText : padIcon,
      }}
    >
      {showPad ? (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 transition-[width] duration-200 ease-out motion-reduce:transition-none ${isStart ? "start-0" : "end-0"}`}
          style={{ width: padIcon, ...hatch("var(--danger)") }}
        />
      ) : null}
      {isStart ? (
        <>
          {iconEl}
          {gapEl}
          <span className="relative z-10">{specimen.label}</span>
        </>
      ) : (
        <>
          <span className="relative z-10">{specimen.label}</span>
          {gapEl}
          {iconEl}
        </>
      )}
    </Button>
  );
}

export default function ButtonIconSpacing() {
  const [step, setStep] = useState<Step>("4");
  const [guides, setGuides] = useState(true);
  const stepNum = Number(step);
  const current = STEPS[stepNum]!;

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Icon spacing step"
          value={step}
          onValueChange={setStep}
          options={STEPS.map((s) => ({ value: s.value, label: s.label }))}
        />
        <Label className="gap-2 text-xs text-muted-foreground">
          <Switch size="sm" checked={guides} onCheckedChange={setGuides} />
          Guides
        </Label>
      </div>

      <Separator />

      <div className="flex flex-col gap-3 py-1">
        <div className="flex flex-wrap items-center gap-3">
          {LEADING.map((specimen) => (
            <SpecimenButton
              key={specimen.label}
              specimen={specimen}
              step={stepNum}
              guides={guides}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {TRAILING.map((specimen) => (
            <SpecimenButton
              key={specimen.label}
              specimen={specimen}
              step={stepNum}
              guides={guides}
            />
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex flex-col gap-2 text-xs text-muted-foreground">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-foreground">{current.caption}</span>
          <code className="shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums">
            {current.delta}
          </code>
        </div>
        <div
          className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] transition-opacity duration-150 ${guides ? "opacity-100" : "opacity-40"}`}
        >
          <LegendItem token="var(--danger)" label="Icon pad" />
          <LegendItem token="var(--info)" label="Icon box" />
          <LegendItem token="var(--success)" label="Gap" />
          <LegendItem token="var(--accent-foreground)" label="Nudge" />
        </div>
      </div>
    </div>
  );
}
