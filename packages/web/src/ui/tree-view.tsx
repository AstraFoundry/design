"use client";

import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { useManagedValue } from "./use-managed-value.js";

export interface TreeViewItem {
  /** Unique throughout the tree, including collapsed descendants. */
  id: string;
  label: string;
  icon?: ReactNode;
  children?: readonly TreeViewItem[];
}

export interface TreeViewProps {
  label: string;
  items: readonly TreeViewItem[];
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  expanded?: readonly string[];
  defaultExpanded?: readonly string[];
  onExpandedChange?: (ids: readonly string[]) => void;
  className?: string;
}

/** A single tab stop. Arrow keys explore visible rows without changing the selection. */
export function TreeView({
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  className,
}: TreeViewProps) {
  const [selected, select] = useManagedValue(value, defaultValue ?? null, (next) => {
    if (next !== null) onValueChange?.(next);
  });
  const [open, changeOpen] = useManagedValue(expanded, defaultExpanded, onExpandedChange);
  const [focused, setFocused] = useState<string | null>(null);
  const nodes = useRef(new Map<string, HTMLLIElement>());
  const search = useRef({ prefix: "", time: 0 });
  const shown = new Set(open);
  // Keep descendants out of a parent's accessible name. The explicit level,
  // position and size preserve the hierarchy of the visible rows.
  type Row = TreeViewItem & {
    level: number;
    parent?: string;
    position: number;
    size: number;
  };
  const visible: Row[] = [];
  function visit(branch: readonly TreeViewItem[], level = 1, parent?: string) {
    branch.forEach((item, index) => {
      visible.push({ ...item, level, parent, position: index + 1, size: branch.length });
      if (item.children && shown.has(item.id)) visit(item.children, level + 1, item.id);
    });
  }
  visit(items);
  const cursor =
    visible.find((item) => item.id === focused) ??
    visible.find((item) => item.id === selected) ??
    visible[0];

  function toggle(id: string) {
    changeOpen(shown.has(id) ? open.filter((key) => key !== id) : [...open, id]);
  }
  function focus(id?: string) {
    if (id !== undefined) nodes.current.get(id)?.focus();
  }
  function navigate(event: KeyboardEvent<HTMLLIElement>, item: Row) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.nativeEvent.isComposing)
      return;
    const index = visible.indexOf(item);
    const branch = !!item.children?.length;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    switch (event.key) {
      case "Home":
        focus(visible[0].id);
        break;
      case "End":
        focus(visible.at(-1)?.id);
        break;
      case "ArrowDown":
        focus(visible[index + 1]?.id);
        break;
      case "ArrowUp":
        focus(visible[index - 1]?.id);
        break;
      case rtl ? "ArrowLeft" : "ArrowRight":
        if (branch && !shown.has(item.id)) toggle(item.id);
        else if (branch) focus(item.children?.[0].id);
        break;
      case rtl ? "ArrowRight" : "ArrowLeft":
        if (branch && shown.has(item.id)) toggle(item.id);
        else focus(item.parent);
        break;
      case "Enter":
      case " ":
        select(item.id);
        if (event.key === "Enter" && branch) toggle(item.id);
        break;
      default: {
        if (event.key.length !== 1) return;
        const last = search.current;
        const key = event.key.toLocaleLowerCase();
        const prefix =
          event.timeStamp - last.time < 700 && last.prefix !== key
            ? last.prefix + key
            : key;
        search.current = { prefix, time: event.timeStamp };
        const candidates = [...visible.slice(index + 1), ...visible.slice(0, index + 1)];
        focus(
          candidates.find((candidate) =>
            candidate.label.toLocaleLowerCase().startsWith(prefix),
          )?.id,
        );
      }
    }
    event.preventDefault();
    event.stopPropagation();
  }
  return (
    <ul
      role="tree"
      aria-label={label}
      className={cn("material-well rounded-xl p-1 text-sm text-foreground", className)}
    >
      {visible.map((item) => {
        const branch = !!item.children?.length;
        const expanded = branch && shown.has(item.id);
        return (
          <li
            key={item.id}
            role="treeitem"
            aria-level={item.level}
            aria-posinset={item.position}
            aria-setsize={item.size}
            aria-label={item.label}
            aria-selected={selected === item.id}
            aria-expanded={branch ? expanded : undefined}
            ref={(node) => {
              if (node) nodes.current.set(item.id, node);
              else nodes.current.delete(item.id);
            }}
            tabIndex={cursor === item ? 0 : -1}
            className="outline-none focus-visible:[&>div]:outline-2 focus-visible:[&>div]:-outline-offset-2 focus-visible:[&>div]:outline-ring"
            onFocus={(event) => {
              if (event.target === event.currentTarget) setFocused(item.id);
            }}
            onKeyDown={(event) => navigate(event, item)}
          >
            <div
              className={cn(
                "flex h-8 cursor-default items-center gap-1.5 rounded-lg pe-2 select-none [&_svg]:size-4 [&_svg]:shrink-0",
                selected === item.id
                  ? "material-thumb font-medium"
                  : "border border-transparent hover:bg-flat-face-hover",
              )}
              style={{ paddingInlineStart: 8 + 16 * (item.level - 1) }}
              onClick={() => {
                focus(item.id);
                select(item.id);
                if (branch) toggle(item.id);
              }}
            >
              <span aria-hidden className="size-4 shrink-0 text-muted-foreground">
                {branch && (
                  <ChevronRight
                    className={cn(
                      "transition-[rotate] duration-(--duration-toggle) motion-reduce:transition-none",
                      expanded ? "rotate-90" : "rtl:rotate-180",
                    )}
                  />
                )}
              </span>
              {item.icon}
              <span className="truncate">{item.label}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
