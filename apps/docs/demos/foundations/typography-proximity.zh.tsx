"use client";

import { Label, Segmented, Separator, Switch } from "@astrafoundry/design/ui";
import { Fragment, useId, useState } from "react";

type LayoutMode = "proximity" | "dividers";

const ITEMS = [
  {
    key: "autoSave",
    title: "自动保存",
    description: "改动在 100ms 内写入本地缓存。",
  },
  {
    key: "tabular",
    title: "等宽数字",
    description: "在实时指标与数据表中锁定数字列宽。",
  },
  {
    key: "alerts",
    title: "桌面提醒",
    description: "共享构建完成或失败时发送通知。",
  },
] as const;

type SettingKey = (typeof ITEMS)[number]["key"];

export default function TypographyProximityDemoZh() {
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
          label="分组方式"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "proximity", label: "内紧外松" },
            { value: "dividers", label: "等距 + 分隔线" },
          ]}
        />
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {proximity ? "组内 4px · 组间 24px · 0 分隔线" : "统一 12px · 2 条分隔线"}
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
