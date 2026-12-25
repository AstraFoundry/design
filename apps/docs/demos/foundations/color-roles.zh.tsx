"use client";

import { Badge, Button, Segmented, StatusDot } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function ColorRolesDemoZh() {
  const [mode, setMode] = useState<"sunbeam" | "overused">("sunbeam");
  const over = mode === "overused";

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Segmented
        label="用色方式"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: "sunbeam", label: "Sunbeam" },
          { value: "overused", label: "滥用强调色" },
        ]}
      />

      <div
        className={
          "flex flex-col gap-4 rounded-continuous-2xl border bg-card p-5 transition-colors duration-(--duration-toggle) " +
          (over ? "border-primary" : "border-border")
        }
      >
        <div className="flex items-center justify-between gap-2">
          <span className={"text-sm font-medium " + (over ? "text-danger" : "text-foreground")}>
            付款失败
          </span>
          {over ? (
            <Badge className="bg-primary text-primary-foreground">紧急</Badge>
          ) : (
            <Badge tone="danger">失败</Badge>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          {over ? (
            <span className="text-success">域名已验证 · 2 秒前</span>
          ) : (
            <>
              <StatusDot tone="success" />
              <span className="text-muted-foreground">域名已验证 · 2 秒前</span>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            variant={over ? "primary" : "secondary"}
            size="sm"
          >
            稍后
          </Button>
          <Button variant="primary" size="sm">
            更新银行卡
          </Button>
        </div>
      </div>
    </div>
  );
}
