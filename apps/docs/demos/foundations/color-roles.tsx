"use client";

import { Badge, Button, Segmented, StatusDot } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function ColorRolesDemo() {
  const [mode, setMode] = useState<"sunbeam" | "overused">("sunbeam");
  const over = mode === "overused";

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Segmented
        label="Color usage"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: "sunbeam", label: "Sunbeam" },
          { value: "overused", label: "Overused" },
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
            Payment failed
          </span>
          {over ? (
            <Badge className="bg-primary text-primary-foreground">Urgent</Badge>
          ) : (
            <Badge tone="danger">Failed</Badge>
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          {over ? (
            <span className="text-success">Domain verified · 2s ago</span>
          ) : (
            <>
              <StatusDot tone="success" />
              <span className="text-muted-foreground">Domain verified · 2s ago</span>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button
            variant={over ? "primary" : "secondary"}
            size="sm"
          >
            Later
          </Button>
          <Button variant="primary" size="sm">
            Update card
          </Button>
        </div>
      </div>
    </div>
  );
}
