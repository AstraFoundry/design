"use client";

import { Card, Stat } from "@astrafoundry/design/ui";

export default function StatDemo() {
  return (
    <Card className="grid w-full max-w-sm grid-cols-2 gap-4">
      <Stat label="Active users" value="2,880" detail="+21.5% this month" />
      <Stat label="Focus time" value="18h 20m" detail="This week" />
    </Card>
  );
}
