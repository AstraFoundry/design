"use client";

import { ResizablePanels } from "@astrafoundry/design/ui";

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanels
      label="文件列表"
      defaultValue={35}
      min={22}
      max={65}
      className="h-44 max-w-lg overflow-hidden rounded-xl border border-border bg-card text-sm"
    >
      <div className="p-3">
        <p className="text-muted-foreground">笔记</p>
        <p className="mt-3 rounded-lg bg-flat-face px-2 py-1.5 font-medium">发布计划</p>
        <p className="px-2 py-1.5">归档</p>
      </div>
      <div className="p-3">
        <h3 className="font-medium">发布计划</h3>
        <p className="mt-3 text-muted-foreground">与团队确认发布日期，并安排评审。</p>
      </div>
    </ResizablePanels>
  );
}
