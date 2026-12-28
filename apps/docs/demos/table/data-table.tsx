"use client";

import { useState } from "react";
import { Button, DataTable } from "@astrafoundry/design/ui";

const projects = [
  { name: "Atlas", region: "Tokyo", seats: 14 },
  { name: "Beacon", region: "London", seats: 3 },
  { name: "Canvas", region: "Tokyo", seats: 21 },
  { name: "Dawn", region: "Paris", seats: 8 },
  { name: "Echo", region: "Paris", seats: 18 },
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
          label: "Project",
          value: (row) => row.name,
          render: (row) =>
            pinned.includes(row.name) ? row.name + " · Pinned" : row.name,
        },
        { id: "region", label: "Region", value: (row) => row.region },
        { id: "seats", label: "Seats", align: "end", value: (row) => row.seats },
      ]}
      labels={{
        table: "Projects",
        filter: "Find projects",
        empty: "No matching projects",
        previous: "Previous page",
        next: "Next page",
        summary: (page, pages, count) => `${count} results · ${page} / ${pages}`,
      }}
      selection={{
        pageLabel: "Select this page",
        rowLabel: (row) => `Select ${row.name}`,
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
            Pin selected ({picked.length})
          </Button>
        ),
      }}
    />
  );
}
