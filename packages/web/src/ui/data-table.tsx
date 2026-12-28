"use client";

import { ArrowDown } from "@astrafoundry/icons/arrow-down";
import { ArrowUp } from "@astrafoundry/icons/arrow-up";
import { ArrowUpDown } from "@astrafoundry/icons/arrow-up-down";
import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { Search } from "@astrafoundry/icons/search";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Checkbox } from "./choice.js";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./display.js";
import { Input, InputGroup, InputGroupAddon } from "./field.js";
import { IconButton } from "./icon-button.js";
import { focusRing } from "./styles.js";
import { useManagedValue } from "./use-managed-value.js";

export interface DataTableColumn<T> {
  id: string;
  label: string;
  /** Raw text or number used for sorting and filtering. */
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  align?: "start" | "end" | "center";
}

export interface DataTableState {
  query: string;
  /** Page numbers start at 1. */
  page: number;
  sort: { column: string; direction: "ascending" | "descending" } | null;
  selected: readonly string[];
}

export interface DataTableProps<T> {
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  /** Unique, stable across pages and filtering. */
  rowId: (row: T) => string;
  labels: {
    table: string;
    filter: string;
    empty: string;
    previous: string;
    next: string;
    summary: (page: number, pages: number, matches: number) => string;
  };
  selection?: {
    pageLabel: string;
    rowLabel: (row: T) => string;
    /** Receives all selected rows, including selections on other pages. */
    actions: (rows: T[], clear: () => void) => ReactNode;
  };
  pageSize?: number;
  locale?: string;
  state?: DataTableState;
  defaultState?: Partial<DataTableState>;
  onStateChange?: (state: DataTableState) => void;
  className?: string;
}

/** Client-side table with persistent row identities and native column headers. */
export function DataTable<T>({
  rows,
  columns,
  rowId,
  labels,
  selection,
  pageSize = 10,
  locale,
  state,
  defaultState,
  onStateChange,
  className,
}: DataTableProps<T>) {
  const [current, change] = useManagedValue<DataTableState>(
    state,
    {
      query: "",
      page: 1,
      sort: null,
      selected: [],
      ...defaultState,
    },
    onStateChange,
  );
  const { query, sort } = current;
  const term = query.trim().toLocaleLowerCase(locale);
  const matches = rows.filter(
    (row) =>
      !term ||
      columns.some((column) =>
        String(column.value(row)).toLocaleLowerCase(locale).includes(term),
      ),
  );
  const ordered = columns.find(
    (column) => column.id === sort?.column && column.sortable !== false,
  );
  if (ordered && sort) {
    const collator = new Intl.Collator(locale, { numeric: true, sensitivity: "base" });
    const sign = sort.direction === "ascending" ? 1 : -1;
    matches.sort((a, b) => {
      const x = ordered.value(a);
      const y = ordered.value(b);
      return (
        sign *
        (typeof x === "number" && typeof y === "number"
          ? x - y
          : collator.compare(String(x), String(y)))
      );
    });
  }
  const limit = Math.max(1, Math.trunc(pageSize) || 1);
  const pages = Math.max(1, Math.ceil(matches.length / limit));
  const page = Math.min(pages, Math.max(1, Math.trunc(current.page) || 1));
  const visible = matches.slice((page - 1) * limit, page * limit);
  const ids = new Set(current.selected);
  const picked = rows.filter((row) => ids.has(rowId(row)));
  const pageIds = visible.map(rowId);
  const checked = pageIds.filter((id) => ids.has(id)).length;
  const update = (patch: Partial<DataTableState>) =>
    change({
      ...current,
      page,
      selected: picked.map(rowId),
      ...patch,
    });
  function select(keys: string[], add: boolean) {
    const next = new Set(picked.map(rowId));
    for (const key of keys) {
      if (add) next.add(key);
      else next.delete(key);
    }
    update({ selected: [...next] });
  }

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <InputGroup size="sm" className="min-w-32 flex-1 gap-1.5 ps-2">
          <InputGroupAddon>
            <Search aria-hidden className="size-3.5" />
          </InputGroupAddon>
          <Input
            type="search"
            aria-label={labels.filter}
            placeholder={labels.filter}
            value={query}
            onChange={(event) => update({ query: event.target.value, page: 1 })}
          />
        </InputGroup>
        {selection?.actions(picked, () => update({ selected: [] }))}
      </div>
      <Table aria-label={labels.table}>
        <TableHeader>
          <TableRow>
            {selection && (
              <TableHead className="w-10 pe-0">
                <Checkbox
                  aria-label={selection.pageLabel}
                  disabled={!pageIds.length}
                  checked={checked > 0 && checked === pageIds.length}
                  indeterminate={checked > 0 && checked < pageIds.length}
                  onCheckedChange={(next) => select(pageIds, next)}
                />
              </TableHead>
            )}
            {columns.map((column) => {
              const direction = ordered === column ? sort?.direction : undefined;
              const Icon =
                direction === "ascending"
                  ? ArrowUp
                  : direction === "descending"
                    ? ArrowDown
                    : ArrowUpDown;
              return (
                <TableHead
                  key={column.id}
                  scope="col"
                  align={column.align}
                  aria-sort={direction}
                >
                  {column.sortable === false ? (
                    column.label
                  ) : (
                    <button
                      type="button"
                      className={cn(
                        "-mx-2 inline-flex h-8 items-center gap-1.5 rounded-full px-2",
                        "transition-[color,background-color,scale] duration-(--duration-press) ease-out motion-safe:active:scale-[0.97]",
                        direction
                          ? "material-face text-foreground"
                          : "material-text border border-transparent hover:bg-flat-face-hover hover:text-foreground",
                        focusRing,
                      )}
                      onClick={() =>
                        update({
                          page: 1,
                          sort:
                            direction === "descending"
                              ? null
                              : {
                                  column: column.id,
                                  direction: direction ? "descending" : "ascending",
                                },
                        })
                      }
                    >
                      {column.label}
                      <Icon aria-hidden className="size-3.5" />
                    </button>
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.map((row) => {
            const id = rowId(row);
            const active = !!selection && ids.has(id);
            return (
              <TableRow key={id} data-state={active ? "selected" : undefined}>
                {selection && (
                  <TableCell className="pe-0">
                    <Checkbox
                      aria-label={selection.rowLabel(row)}
                      checked={active}
                      onCheckedChange={(next) => select([id], next)}
                    />
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell key={column.id} align={column.align}>
                    {column.render ? column.render(row) : column.value(row)}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
          {!visible.length && (
            <TableRow>
              <TableCell
                align="center"
                className="h-20 text-muted-foreground"
                colSpan={columns.length + Number(!!selection)}
              >
                {labels.empty}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center gap-1">
        <span
          role="status"
          className="material-text me-auto ps-2 text-xs tabular-nums text-muted-foreground"
        >
          {labels.summary(page, pages, matches.length)}
        </span>
        <IconButton
          size="sm"
          label={labels.previous}
          disabled={page === 1}
          onClick={() => update({ page: page - 1 })}
        >
          <ChevronLeft aria-hidden className="rtl:rotate-180" />
        </IconButton>
        <IconButton
          size="sm"
          label={labels.next}
          disabled={page === pages}
          onClick={() => update({ page: page + 1 })}
        >
          <ChevronRight aria-hidden className="rtl:rotate-180" />
        </IconButton>
      </div>
    </div>
  );
}
