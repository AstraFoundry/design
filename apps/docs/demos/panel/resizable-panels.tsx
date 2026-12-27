"use client";

import { ResizablePanels } from "@astrafoundry/design/ui";

export default function ResizablePanelsDemo() {
  return (
    <ResizablePanels
      label="File list"
      defaultValue={35}
      min={22}
      max={65}
      className="h-44 max-w-lg overflow-hidden rounded-xl border border-border bg-card text-sm"
    >
      <div className="p-3">
        <p className="text-muted-foreground">Notes</p>
        <p className="mt-3 rounded-lg bg-flat-face px-2 py-1.5 font-medium">Launch</p>
        <p className="px-2 py-1.5">Archive</p>
      </div>
      <div className="p-3">
        <h3 className="font-medium">Launch</h3>
        <p className="mt-3 text-muted-foreground">
          Confirm the release date with the team and schedule a review.
        </p>
      </div>
    </ResizablePanels>
  );
}
