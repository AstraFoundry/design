"use client";

import { Label, Segmented, Separator, Switch } from "@astrafoundry/design/ui";
import { Fragment, useId, useState } from "react";

type LayoutMode = "proximity" | "dividers";

const ITEMS = [
  {
    key: "autoSave",
    title: "Auto save",
    description: "Write local edits to the cache within 100ms.",
  },
  {
    key: "tabular",
    title: "Tabular numerals",
    description: "Lock digit widths in live metrics and data tables.",
  },
  {
    key: "alerts",
    title: "Desktop alerts",
    description: "Notify when a shared build finishes or fails.",
  },
] as const;

type SettingKey = (typeof ITEMS)[number]["key"];

export default function TypographyProximityDemo() {
  const baseId = useId();
  const [mode, setMode] = useState<LayoutMode>("proximity");
  const [values, setValues] = useState<Record<SettingKey, boolean>>({
    autoSave: true,
    tabular: true,
    alerts: false,
  });

  const proximity = mode === "proximity";

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          label="Grouping strategy"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "proximity", label: "Grouped spacing" },
            { value: "dividers", label: "Equal + dividers" },
          ]}
        />
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {proximity
            ? "4px / 24px · 0 dividers"
            : "12px / 12px · 2 dividers"}
        </span>
      </div>

      <div
        className={
          "flex flex-col rounded-continuous-2xl border border-border bg-card p-6 " +
          (proximity ? "gap-6" : "gap-3")
        }
      >
        {ITEMS.map((item, idx) => {
          const id = `${baseId}-${item.key}`;
          return (
            <Fragment key={item.key}>
              {!proximity && idx > 0 ? <Separator /> : null}
              <div className="flex items-start justify-between gap-4">
                <div
                  className={
                    "flex flex-col " + (proximity ? "gap-1" : "gap-3")
                  }
                >
                  <Label
                    htmlFor={id}
                    className="cursor-pointer text-sm font-medium text-foreground"
                  >
                    {item.title}
                  </Label>
                  <p className="text-xs leading-relaxed text-pretty text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                <Switch
                  id={id}
                  size="sm"
                  checked={values[item.key]}
                  onCheckedChange={(checked) =>
                    setValues((prev) => ({ ...prev, [item.key]: checked }))
                  }
                />
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
