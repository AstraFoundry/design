"use client";

import { DateRangePicker } from "@astrafoundry/design/ui/calendar";

const date = new Intl.DateTimeFormat("en", { dateStyle: "medium" });

export default function DateRangePickerDemo() {
  return (
    <DateRangePicker
      label="Reporting period"
      placeholder="Choose two dates"
      defaultValue={{ from: new Date(2026, 5, 5), to: new Date(2026, 5, 11) }}
      format={(day) => date.format(day)}
      className="max-w-xs"
    />
  );
}
