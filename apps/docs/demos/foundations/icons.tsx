"use client";

import { Input, Segmented } from "@astrafoundry/design/ui";
import { iconCatalog } from "@astrafoundry/design/icons/catalog";
import { useState } from "react";

const SIZES = ["16", "20", "24"] as const;

export default function Icons() {
  const [size, setSize] = useState<(typeof SIZES)[number]>("20");
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const shown = iconCatalog.filter(
    ({ name, zh, tags }) =>
      !words || [name, zh, ...tags].some((word) => word.toLowerCase().includes(words)),
  );
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Input
          aria-label="Find an icon"
          placeholder="folder, 设置, theme…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-56"
        />
        <Segmented
          label="Size"
          value={size}
          onValueChange={(value) => setSize(value as (typeof SIZES)[number])}
          options={SIZES.map((value) => ({ value, label: `${value}px` }))}
        />
      </div>
      <ul className="grid gap-1 [grid-template-columns:repeat(auto-fill,minmax(7.5rem,1fr))]">
        {shown.map(({ name, zh, Icon }) => (
          <li
            key={name}
            className="flex flex-col items-center gap-2 rounded-xl px-1 pt-4 pb-2 text-foreground"
          >
            <Icon size={Number(size)} aria-hidden />
            <span className="flex flex-col items-center text-center leading-tight">
              <span className="font-mono text-[11px] text-foreground">{name}</span>
              <span className="text-[11px] text-muted-foreground">{zh}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
