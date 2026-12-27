"use client";

import { DotMatrixChart, MiniBarChart, Sparkline } from "@astrafoundry/design/ui";
import { useState } from "react";

export default function Activity() {
  const [selected, setSelected] = useState(4);
  const days = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  const items = [105, 130, 182, 94, 190, 87, 72].map((value, i) => ({
    label: days[i],
    value,
    valueText: value + " 分钟",
  }));
  const current = items[selected];

  return (
    <div className="grid w-full max-w-sm gap-6 text-sm">
      <div className="grid gap-2">
        <div className="flex justify-between">
          <span>活跃用户</span>
          <strong className="tabular-nums">1,240</strong>
        </div>
        <Sparkline
          className="h-auto aspect-[4/1]"
          area
          endPoint
          values={[910, 982, 937, 1012, 1086, 1053, 1107, 1140, 1092, 1195, 1163, 1240]}
          label="活跃用户从 910 人增至 1240 人"
        />
      </div>
      <div className="grid gap-2">
        <div className="flex justify-between">
          <span>订单</span>
          <strong className="tabular-nums">55 → 75</strong>
        </div>
        <DotMatrixChart
          className="h-auto aspect-[30/8]"
          values={[
            1, 2, 4, 4, 8, 6, 5, 3, 2, 1, 3, 6, 5, 3, 2, 3, 5, 4, 7, 6, 5, 3, 4, 6, 7, 5,
            4, 6, 8, 2,
          ]}
          mutedUntil={15}
          label="上期 55 单，本期 75 单"
        />
      </div>
      <div className="grid gap-2">
        <div className="flex justify-between">
          <span>专注时间</span>
          <strong className="tabular-nums">
            {current.label} · {current.valueText}
          </strong>
        </div>
        <MiniBarChart
          items={items}
          label="本周专注时间"
          selected={selected}
          onSelect={setSelected}
        />
      </div>
    </div>
  );
}
