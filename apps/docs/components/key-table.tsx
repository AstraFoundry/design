"use client";

import {
  Kbd,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@astrafoundry/design/ui";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

/** Keys and what they do: `rows` is a list of [keys, action]. */
export function KeyTable({
  rows,
  keyLabel,
  actionLabel,
}: {
  rows: [string, string][];
  keyLabel?: string;
  actionLabel?: string;
}) {
  const t = UI[useDocsLang()];

  return (
    <div className="not-prose my-6 rounded-continuous-3xl border border-border bg-card p-2">
      <Table>
        <TableHeader>
          <TableRow className="hover:border-border has-[+tr:hover]:border-border">
            <TableHead className="w-48 text-start">
              {keyLabel ?? t.keyTableKey}
            </TableHead>
            <TableHead className="text-start">
              {actionLabel ?? t.keyTableAction}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([keys, action], rowIndex) => (
            <TableRow key={`${rowIndex}-${keys}`}>
              <TableCell className="h-auto py-2.5 text-start">
                <span className="flex flex-wrap gap-1">
                  {keys.split(" ").map((k, keyIndex) => (
                    <Kbd key={`${rowIndex}-${keyIndex}-${k}`}>{k}</Kbd>
                  ))}
                </span>
              </TableCell>
              <TableCell className="h-auto py-2.5 text-start text-foreground">{action}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
