"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";

type Tab = "scale" | "numbers" | "wrap";

const ROWS = [
  { label: "令牌数", base: 1120.4 },
  { label: "图标数", base: 5964.0 },
  { label: "响应延迟", base: 42.18 },
];

export default function TypographyDemoZh() {
  const [tab, setTab] = useState<Tab>("scale");
  const [size, setSize] = useState(44);
  const [tabular, setTabular] = useState(true);
  const [tick, setTick] = useState(0);
  const [measure, setMeasure] = useState(28);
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
          label="排版示例"
          value={tab}
          onValueChange={setTab}
          options={[
            { value: "scale", label: "字阶" },
            { value: "numbers", label: "等宽数字" },
            { value: "wrap", label: "换行与行宽" },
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
            <span>均衡换行</span>
          </Label>
        ) : null}
      </div>

      {tab === "scale" ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs whitespace-nowrap text-muted-foreground">
              展示字号
            </span>
            <Slider
              aria-label="展示字号"
              min={28}
              max={60}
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
              className="font-display leading-[1.15] text-foreground"
              style={{ fontSize: size }}
            >
              清晰，明快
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
              行宽
            </span>
            <Slider
              aria-label="行宽"
              min={18}
              max={48}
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
              短标题在两行之间保持视觉平衡
            </h4>
            <p
              className={
                "mt-2 text-sm leading-relaxed text-muted-foreground " +
                (smartWrap ? "text-pretty" : "")
              }
            >
              拖动滑块收窄容器宽度，对比开启与关闭时段落末尾孤字和标题折行的区别。
            </p>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
