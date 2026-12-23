"use client";

import { useReducedMotion } from "@astrafoundry/design";
import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { Check } from "@astrafoundry/design/icons/check";
import { Backdrop } from "@astrafoundry/design/mock";
import {
  Button,
  Segmented,
  Slider,
  Switch,
  Tooltip,
  useToast,
} from "@astrafoundry/design/ui";
import Link from "next/link";
import { useState } from "react";
import { UI } from "@/lib/i18n-ui";
import type { DocsLang } from "@/lib/lang";

const INK_SWATCHES = [
  { token: "--ink-50", hex: "#faf8f5", light: true },
  { token: "--ink-100", hex: "#efece6", light: true },
  { token: "--ink-200", hex: "#dfdad3", light: true },
  { token: "--ink-400", hex: "#988f86", light: false },
  { token: "--ink-600", hex: "#534c46", light: false },
  { token: "--ink-800", hex: "#221e1b", light: false },
  { token: "--ink-900", hex: "#14110f", light: false },
] as const;

const COPY = {
  zh: {
    colorTitle: "色彩与单一点缀",
    colorBody: "中性阶使用暖墨色，选中态用实心墨色。黄色 #ffcc00 留给每一屏唯一的主操作。",
    colorLink: "查看颜色规范",
    copyVar: "点击复制变量名",
    copiedVar: "已复制变量",
    materialTitle: "层级材质",
    materialBody: "材质随层级继承。平面层保持通透平整，浮起层带有边缘高光与柔和阴影。",
    materialLink: "查看材质规范",
    materialLabel: "切换示例材质",
    flat: "平面",
    raised: "浮起",
    sampleAction: "确认变更",
    sampleToggle: "自动同步",
    sampleSlider: "缩放比例",
    shapeTitle: "同心圆角",
    shapeBody: "内层圆角等于外层圆角减去内边距，嵌套容器在各处保持平行弧度。",
    shapeLink: "查看形状规范",
    shapeModeLabel: "高亮圆角层级",
    shapeOuter: "外层",
    shapeInner: "内层",
    shapeOuterSpec: "外层 tile 28px · 间距 8px",
    shapeInnerSpec: "内层 20px · 间距 6px · 控件 14px",
    motionTitle: "即时动效",
    motionBody: "按压在 120ms 内下沉至 0.97，浮层从触发点按 spring 展开，收起更快。",
    motionLink: "查看动效规范",
    motionTrigger: "点按体验反馈",
    motionReset: "收起面板",
    motionExpanded: "展开完成",
    motionReduced: "已检测到减少动态效果偏好，状态直接切换。",
  },
  en: {
    colorTitle: "Color and one yellow",
    colorBody: "Neutrals use warm ink and chosen states stay solid ink. Yellow #ffcc00 marks the single primary action on a screen.",
    colorLink: "Color rules",
    copyVar: "Copy token name",
    copiedVar: "Token copied",
    materialTitle: "Layer materials",
    materialBody: "Material follows the layer. Flat chrome stays quiet and even; raised layers carry an edge, highlight, and layered shadow.",
    materialLink: "Material rules",
    materialLabel: "Preview layer material",
    flat: "Flat",
    raised: "Raised",
    sampleAction: "Apply change",
    sampleToggle: "Auto sync",
    sampleSlider: "Zoom level",
    shapeTitle: "Concentric shape",
    shapeBody: "Inner corner radius equals outer radius minus inset, so nested curves run parallel.",
    shapeLink: "Shape rules",
    shapeModeLabel: "Inspect corner layer",
    shapeOuter: "Outer",
    shapeInner: "Inner",
    shapeOuterSpec: "Outer tile 28px, inset 8px",
    shapeInnerSpec: "Inner 20px, inset 6px, control 14px",
    motionTitle: "Immediate motion",
    motionBody: "Presses dip to 0.97 within 120ms; popups open from their trigger on a spring and close faster.",
    motionLink: "Motion rules",
    motionTrigger: "Press to test feedback",
    motionReset: "Collapse panel",
    motionExpanded: "Expanded",
    motionReduced: "Reduced motion is enabled. States swap directly.",
  },
} as const;

/** Open editorial foundations showcase with four live interactive exhibits. */
export function FoundationsBand({ lang }: { lang: DocsLang }) {
  const t = COPY[lang];
  const ui = UI[lang];
  const toast = useToast();
  const reduced = useReducedMotion();

  const [material, setMaterial] = useState<"flat" | "raised">("raised");
  const [shapeFocus, setShapeFocus] = useState<"outer" | "inner">("outer");
  const [expanded, setExpanded] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [sampleZoom, setSampleZoom] = useState(65);
  const [sampleSync, setSampleSync] = useState(true);

  async function copyToken(token: string, hex: string) {
    const value = `var(${token})`;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedToken(token);
      toast.add({
        title: t.copiedVar,
        description: `${value} (${hex})`,
        type: "success",
      });
      setTimeout(() => {
        setCopiedToken((prev) => (prev === token ? null : prev));
      }, 1600);
    } catch {
      toast.add({
        title: ui.copyToken,
        description: `${value} (${hex})`,
        type: "info",
      });
    }
  }

  return (
    <div className="mt-10 grid gap-x-10 gap-y-12 border-t border-border pt-10 md:grid-cols-2">
      {/* 1. Color & Accent */}
      <article className="flex flex-col justify-between gap-6 border-b border-border pb-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium text-foreground">{t.colorTitle}</h3>
            <span className="font-mono text-xs text-muted-foreground">--ink / --primary</span>
          </div>
          <p className="max-w-lg text-sm text-pretty text-muted-foreground">
            {t.colorBody}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-8 gap-2">
            {INK_SWATCHES.map((swatch) => (
              <Tooltip
                key={swatch.token}
                content={`${swatch.token} · ${swatch.hex}`}
              >
                <button
                  type="button"
                  onClick={() => copyToken(swatch.token, swatch.hex)}
                  aria-label={`${t.copyVar}: ${swatch.token} ${swatch.hex}`}
                  style={{ backgroundColor: `var(${swatch.token})` }}
                  className="group relative flex aspect-square items-center justify-center rounded-continuous-lg shadow-[inset_0_0_0_1px_var(--image-outline)] transition-[scale] duration-(--duration-press) ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {copiedToken === swatch.token ? (
                    <Check
                      aria-hidden
                      style={{
                        color: swatch.light ? "var(--ink-900)" : "var(--ink-50)",
                      }}
                      className="size-4"
                    />
                  ) : null}
                </button>
              </Tooltip>
            ))}
            <Tooltip content="--primary · #ffcc00">
              <button
                type="button"
                onClick={() => copyToken("--primary", "#ffcc00")}
                aria-label={`${t.copyVar}: --primary #ffcc00`}
                className="group relative flex aspect-square items-center justify-center rounded-continuous-lg bg-primary shadow-[inset_0_0_0_1px_var(--image-outline)] transition-[scale] duration-(--duration-press) ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {copiedToken === "--primary" ? (
                  <Check aria-hidden className="size-4 text-primary-foreground" />
                ) : null}
              </button>
            </Tooltip>
          </div>
          <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>--ink-50 .. --ink-900</span>
            <span>{copiedToken ? `var(${copiedToken})` : "#ffcc00"}</span>
          </div>
        </div>

        <Link
          href={`/${lang}/docs/foundations/color/`}
          prefetch={false}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-(--duration-press) hover:decoration-foreground"
        >
          {t.colorLink}
          <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
        </Link>
      </article>

      {/* 2. Layer Materials */}
      <article className="flex flex-col justify-between gap-6 border-b border-border pb-10">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium text-foreground">{t.materialTitle}</h3>
            <Segmented
              label={t.materialLabel}
              value={material}
              onValueChange={setMaterial}
              options={[
                { value: "flat", label: t.flat },
                { value: "raised", label: t.raised },
              ]}
              className="[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-xs"
            />
          </div>
          <p className="max-w-lg text-sm text-pretty text-muted-foreground">
            {t.materialBody}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-continuous-2xl p-4 sm:p-5">
          <Backdrop id="pink-motion" sizes="(min-width: 768px) 45vw, 100vw" />
          <div
            data-material={material}
            className={
              material === "raised"
                ? "material-panel relative flex flex-col gap-3 rounded-continuous-xl p-4 text-foreground transition-all duration-(--duration-toggle) ease-out"
                : "relative flex flex-col gap-3 rounded-continuous-xl border border-border bg-background/95 p-4 text-foreground transition-all duration-(--duration-toggle) ease-out"
            }
          >
            <div className="flex items-center justify-between gap-3">
              <Button variant="secondary" size="sm">
                {t.sampleAction}
              </Button>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground">
                <Switch
                  size="sm"
                  checked={sampleSync}
                  onCheckedChange={setSampleSync}
                />
                {t.sampleToggle}
              </label>
            </div>
            <Slider
              aria-label={t.sampleSlider}
              value={sampleZoom}
              onValueChange={(value) => {
                const next = Array.isArray(value) ? value[0] : value;
                if (typeof next === "number") setSampleZoom(next);
              }}
            />
          </div>
        </div>

        <Link
          href={`/${lang}/docs/foundations/material/`}
          prefetch={false}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-(--duration-press) hover:decoration-foreground"
        >
          {t.materialLink}
          <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
        </Link>
      </article>

      {/* 3. Concentric Shape */}
      <article className="flex flex-col justify-between gap-6 border-b border-border pb-10 md:border-b-0 md:pb-0">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium text-foreground">{t.shapeTitle}</h3>
            <Segmented
              label={t.shapeModeLabel}
              value={shapeFocus}
              onValueChange={setShapeFocus}
              options={[
                { value: "outer", label: t.shapeOuter },
                { value: "inner", label: t.shapeInner },
              ]}
              className="[&_button]:h-7 [&_button]:px-2.5 [&_button]:text-xs"
            />
          </div>
          <p className="max-w-lg text-sm text-pretty text-muted-foreground">
            {t.shapeBody}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <div
            className={
              shapeFocus === "outer"
                ? "rounded-continuous-tile border border-foreground bg-muted/60 p-2 transition-colors duration-(--duration-toggle)"
                : "rounded-continuous-tile border border-border bg-muted/30 p-2 transition-colors duration-(--duration-toggle)"
            }
          >
            <div
              className={
                shapeFocus === "inner"
                  ? "rounded-continuous-[20px] border border-foreground bg-card p-1.5 transition-colors duration-(--duration-toggle)"
                  : "rounded-continuous-[20px] border border-border bg-card p-1.5 transition-colors duration-(--duration-toggle)"
              }
            >
              <div className="flex h-12 w-32 items-center justify-center rounded-continuous-xl border border-border bg-background font-mono text-xs text-foreground">
                R − inset = r
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
            <span className={shapeFocus === "outer" ? "text-foreground" : ""}>
              {t.shapeOuterSpec}
            </span>
            <span className={shapeFocus === "inner" ? "text-foreground" : ""}>
              {t.shapeInnerSpec}
            </span>
          </div>
        </div>

        <Link
          href={`/${lang}/docs/foundations/shape/`}
          prefetch={false}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-(--duration-press) hover:decoration-foreground"
        >
          {t.shapeLink}
          <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
        </Link>
      </article>

      {/* 4. Motion */}
      <article className="flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-medium text-foreground">{t.motionTitle}</h3>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              120 / 160 / 240ms
            </span>
          </div>
          <p className="max-w-lg text-sm text-pretty text-muted-foreground">
            {t.motionBody}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? t.motionReset : t.motionTrigger}
            </Button>
            <div
              className={
                expanded
                  ? "flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground opacity-100 scale-100 transition-[opacity,scale] duration-(--duration-popup) ease-spring motion-reduce:transition-none"
                  : "pointer-events-none flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground opacity-0 scale-95 transition-[opacity,scale] duration-(--duration-popup-exit) ease-out motion-reduce:transition-none"
              }
              aria-hidden={!expanded}
            >
              <Check aria-hidden className="size-3.5 text-success" />
              <span>{t.motionExpanded}</span>
            </div>
          </div>
          <p className="font-mono text-xs text-muted-foreground tabular-nums">
            {reduced ? t.motionReduced : "press: 0.97 · exit < entrance · ease-spring"}
          </p>
        </div>

        <Link
          href={`/${lang}/docs/foundations/motion/`}
          prefetch={false}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-(--duration-press) hover:decoration-foreground"
        >
          {t.motionLink}
          <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
        </Link>
      </article>
    </div>
  );
}
