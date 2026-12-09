"use client";

import { Card, CardDescription, CardTitle, StatusDot } from "@astrafoundry/design/ui";

export default function CardEmphasis() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      <Card emphasis="quiet" className="p-4">
        <CardTitle>Reproduce the failure</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <StatusDot tone="success" />
          Done
        </CardDescription>
      </Card>
      <Card emphasis="focus" className="p-4">
        <CardTitle>Run the upload tests</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <StatusDot tone="danger" />
          Waits on you
        </CardDescription>
      </Card>
      <Card className="p-4">
        <CardTitle>Review the fix</CardTitle>
        <CardDescription className="flex items-center gap-2">
          <StatusDot />
          Running
        </CardDescription>
      </Card>
    </div>
  );
}
