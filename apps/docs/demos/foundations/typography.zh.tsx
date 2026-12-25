"use client";

import { Label, Segmented, Slider, Switch } from "@astrafoundry/design/ui";
import { useEffect, useState } from "react";

type Tab = "scale" | "numbers" | "wrap";
type SpacingMode = "uniform" | "optical";

const METRIC_LABELS = [
  { label: "吞吐量", unit: "ops/s" },
  { label: "传输量", unit: "MB/s" },
  { label: "响应延迟", unit: "ms" },
] as const;

const METRIC_FRAMES = [
  ["1,111.11", "111.11", "11.11"],
  ["8,888.88", "888.88", "88.88"],
  ["1,141.18", "141.18", "14.11"],
  ["8,080.84", "808.48", "80.88"],
  ["1,118.11", "118.11", "11.18"],
  ["6,880.48", "680.84", "68.40"],
] as const;

export default function TypographyDemoZh() {
  const [tab, setTab] = useState<Tab>("scale");
  const [mode, setMode] = useState<SpacingMode>("optical");
  const [size, setSize] = useState(44);
  const [tabular, setTabular] = useState(true);
  const [frame, setFrame] = useState(0);
  const [measure, setMeasure] = useState(32);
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
  const progress = (size - 28) / 32;
  const displayLineHeight = optical
    ? Number((1.15 - progress * 0.1).toFixed(2))
    : 1.5;
  const latinTracking = optical
    ? Number((-0.01 - progress * 0.02).toFixed(3))
    : 0;
  const labelTracking = optical ? 0.08 : 0;
  const codeSize = optical ? 13.5 : 16;

  const withinCjkMeasure = measure <= 40;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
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
        {tab === "scale" ? (
          <Segmented
            label="间距策略"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: "uniform", label: "统一间距" },
              { value: "optical", label: "按字号调整" },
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
            <span>均衡换行</span>
          </Label>
        )}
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
                DISPLAY SCALE · 展示字阶
              </p>
              <p
                className="font-display text-balance text-foreground transition-[line-height] duration-(--duration-toggle)"
                style={{
                  fontSize: size,
                  lineHeight: displayLineHeight,
                }}
              >
                <span
                  lang="en"
                  className="transition-[letter-spacing] duration-(--duration-toggle)"
                  style={{ letterSpacing: `${latinTracking}em` }}
                >
                  Sunbeam
                </span>{" "}
                <span style={{ letterSpacing: "0em" }}>
                  清晰明快，细节经得起近看
                </span>
              </p>
            </div>

            <p className="text-base leading-relaxed text-pretty text-muted-foreground">
              正文采用 IBM Plex Sans 与系统黑体，行内代码{" "}
              <code
                className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground transition-[font-size] duration-(--duration-toggle)"
                style={{ fontSize: `${codeSize}px` }}
              >
                tabular-nums
              </code>{" "}
              与{" "}
              <code
                className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-foreground transition-[font-size] duration-(--duration-toggle)"
                style={{ fontSize: `${codeSize}px` }}
              >
                text-autospace
              </code>{" "}
              按视觉灰度缩小以对齐 x 高度。
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 font-mono text-xs text-muted-foreground tabular-nums">
              <span>行高 {displayLineHeight.toFixed(2)}</span>
              <span>
                拉丁 {latinTracking === 0 ? "0em" : `${latinTracking}em`}
              </span>
              <span>中文 0em</span>
              <span>
                标签 {labelTracking === 0 ? "0em" : `+${labelTracking.toFixed(2)}em`}
              </span>
              <span>
                代码 {codeSize}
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
              行宽
            </span>
            <Slider
              aria-label="行宽"
              min={16}
              max={44}
              step={2}
              value={measure}
              onValueChange={(v) => setMeasure(Array.isArray(v) ? v[0] : v)}
            />
            <span className="w-12 text-end font-mono text-xs text-foreground tabular-nums">
              {measure}ic
            </span>
          </div>

          <div className="flex flex-col gap-4 rounded-continuous-2xl border border-border bg-card p-6">
            <div
              className="border-s border-dashed border-foreground/25 ps-4 text-sm"
              style={{ maxWidth: `${measure}ic` }}
            >
              <h4
                className={
                  "font-display text-xl leading-snug text-foreground " +
                  (smartWrap ? "text-balance" : "")
                }
              >
                用全角字宽标尺控制每行字数，让短标题在两行间保持均衡
              </h4>
              <p
                className={
                  "mt-2 text-sm leading-relaxed text-muted-foreground " +
                  (smartWrap ? "text-pretty" : "")
                }
              >
                中文每个汉字等宽，用 ic 衡量每行字数比 ch 更准确。将正文行宽控制在
                40ic 以内并开启 text-pretty，可避免段落末行只剩两三个孤字。
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-xs text-muted-foreground tabular-nums">
              <span>中文建议行宽：≤ 40ic</span>
              <span className={withinCjkMeasure ? "text-foreground" : ""}>
                {withinCjkMeasure
                  ? `${measure}ic · 处于建议范围`
                  : `${measure}ic · 超出 40ic 建议上限`}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
