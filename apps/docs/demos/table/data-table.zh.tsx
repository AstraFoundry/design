"use client";

import { useState } from "react";
import { Button, DataTable } from "@astrafoundry/design/ui";

const projects = [
  { name: "Atlas", region: "东京", seats: 14 },
  { name: "Beacon", region: "伦敦", seats: 3 },
  { name: "Canvas", region: "东京", seats: 21 },
  { name: "Dawn", region: "巴黎", seats: 8 },
  { name: "Echo", region: "巴黎", seats: 18 },
];

export default function DataTableDemo() {
  const [pinned, setPinned] = useState<string[]>([]);
  return (
    <DataTable
      className="max-w-xl"
      rows={projects}
      rowId={(row) => row.name}
      pageSize={3}
      columns={[
        {
          id: "name",
          label: "项目",
          value: (row) => row.name,
          render: (row) =>
            pinned.includes(row.name) ? row.name + " · 已标记" : row.name,
        },
        { id: "region", label: "地区", value: (row) => row.region },
        { id: "seats", label: "席位", align: "end", value: (row) => row.seats },
      ]}
      labels={{
        table: "项目列表",
        filter: "查找项目",
        empty: "没有符合条件的项目",
        previous: "上一页",
        next: "下一页",
        summary: (page, pages, count) => `${count} 项 · ${page} / ${pages}`,
      }}
      selection={{
        pageLabel: "选择本页",
        rowLabel: (row) => `选择 ${row.name}`,
        actions: (picked, clear) => (
          <Button
            size="sm"
            variant="secondary"
            disabled={!picked.length}
            onClick={() => {
              setPinned(picked.map((row) => row.name));
              clear();
            }}
          >
            标记所选项目 ({picked.length})
          </Button>
        ),
      }}
    />
  );
}
