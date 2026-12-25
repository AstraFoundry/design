"use client";

import { Button, Skeleton, Spinner } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function MotionTempoDemoZh() {
  const [open, setOpen] = useState(true);
  const [waiting, setWaiting] = useState(true);

  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">进场与出场</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "收起" : "展开"}
          </Button>
        </div>
        <div className="flex h-16 items-center justify-center rounded-continuous-lg bg-muted/60 px-3">
          <div
            data-material="raised"
            className="material-panel flex w-full items-center justify-between rounded-continuous-md px-3 py-2 text-xs text-foreground"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "scale(1)" : "scale(0.96)",
              transitionProperty: "opacity, transform",
              transitionDuration: open
                ? "var(--duration-popup)"
                : "var(--duration-popup-exit)",
              transitionTimingFunction: open
                ? "var(--ease-spring)"
                : "var(--ease-out)",
            }}
          >
            <span>浮层面板</span>
            <code className="font-mono text-muted-foreground">
              {open ? "160ms 进" : "100ms 出"}
            </code>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-continuous-xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">仅真实等待循环</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setWaiting((v) => !v)}
          >
            {waiting ? "完成" : "加载"}
          </Button>
        </div>
        <div className="flex h-16 items-center gap-3 rounded-continuous-lg bg-muted/60 px-3">
          {waiting ? (
            <>
              <Spinner size="sm" label="加载中" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-2.5 w-1/2" />
              </div>
            </>
          ) : (
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">构建已完成</span>
              <span className="text-xs text-muted-foreground">0 个循环动画</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
