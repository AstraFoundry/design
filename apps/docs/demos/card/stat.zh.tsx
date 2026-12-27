"use client";

import { Card, Stat } from "@astrafoundry/design/ui";

export default function StatDemo() {
  return (
    <Card className="grid w-full max-w-sm grid-cols-2 gap-4">
      <Stat label="活跃用户" value="2,880" detail="本月增长 21.5%" />
      <Stat label="专注时长" value="18 时 20 分" detail="本周" />
    </Card>
  );
}
