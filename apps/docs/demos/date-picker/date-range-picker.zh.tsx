"use client";

import { zhCN } from "react-day-picker/locale";
import { DateRangePicker } from "@astrafoundry/design/ui/calendar";

const date = new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium" });

export default function DateRangePickerDemo() {
  return (
    <DateRangePicker
      label="统计区间"
      locale={zhCN}
      placeholder="选择起止日期"
      defaultValue={{ from: new Date(2026, 5, 5), to: new Date(2026, 5, 11) }}
      format={(day) => date.format(day)}
      className="max-w-xs"
    />
  );
}
