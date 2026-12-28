"use client";

import { useState } from "react";
import { DateStrip, IconButton } from "@astrafoundry/design/ui";
import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";

const date = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export default function DateStripDemo() {
  const [start, setStart] = useState(new Date(2026, 5, 26));
  const [day, setDay] = useState(new Date(2026, 5, 29));
  function page(delta: number) {
    const next = new Date(start.getFullYear(), start.getMonth(), start.getDate() + delta);
    setStart(next);
    setDay(new Date(next.getFullYear(), next.getMonth(), next.getDate() + 3));
  }
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <IconButton size="sm" label="Previous week" onClick={() => page(-7)}>
          <ChevronLeft aria-hidden />
        </IconButton>
        <span>{date.format(day)}</span>
        <IconButton size="sm" label="Next week" onClick={() => page(7)}>
          <ChevronRight aria-hidden />
        </IconButton>
      </div>
      <DateStrip
        label="Meeting date"
        locale="en"
        start={start}
        value={day}
        disabled={(day) => day.getDay() === 0}
        onValueChange={setDay}
      />
    </div>
  );
}
