"use client";

import sunbeam from "@astrafoundry/design/tokens/sunbeam.json";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@astrafoundry/design/ui";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

const motion = (sunbeam as unknown as { motion: Record<string, string> }).motion;
const MAX_DURATION_MS = 320;

function durationPercent(value: string): number | null {
  const match = /^(\d+(?:\.\d+)?)ms$/.exec(value.trim());
  if (!match) return null;
  const ms = Number(match[1]);
  if (!Number.isFinite(ms)) return null;
  return Math.max(8, Math.min(100, Math.round((ms / MAX_DURATION_MS) * 100)));
}

/**
 * Motion of one component: `rows` is a list of
 * [moment, duration token, curve, what moves].
 */
export function MotionTable({
  rows,
  head,
}: {
  rows: [string, string, string, string][];
  head?: [string, string, string, string];
}) {
  const t = UI[useDocsLang()];
  const columns = head ?? [
    t.motionTableMoment,
    t.motionTableDuration,
    t.motionTableCurve,
    t.motionTableMoves,
  ];

  return (
    <div className="not-prose my-6 rounded-continuous-3xl border border-border bg-card p-2">
      <Table>
        <TableHeader>
          <TableRow className="hover:border-border has-[+tr:hover]:border-border">
            {columns.map((h, colIndex) => (
              <TableHead key={`${colIndex}-${h}`} className="text-start">
                {h}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([moment, token, curve, moves], rowIndex) => {
            const value = motion[token] ?? token;
            const width = durationPercent(value);
            return (
              <TableRow key={`${rowIndex}-${moment}-${token}`}>
                <TableCell className="h-auto py-2.5 text-start font-medium text-foreground">
                  {moment}
                </TableCell>
                <TableCell className="h-auto py-2.5 text-start font-mono text-xs whitespace-nowrap tabular-nums">
                  <span className="inline-flex items-center">
                    {width !== null ? (
                      <span
                        aria-hidden
                        className="material-well me-2.5 inline-flex h-1 w-10 overflow-hidden rounded-full"
                      >
                        <span
                          className="block h-full rounded-full bg-foreground/60"
                          style={{ width: `${width}%` }}
                        />
                      </span>
                    ) : null}
                    <span className="text-foreground">{value}</span>
                    <span className="ms-2 text-muted-foreground">--duration-{token}</span>
                  </span>
                </TableCell>
                <TableCell className="h-auto py-2.5 text-start font-mono text-xs whitespace-nowrap text-muted-foreground">
                  --ease-{curve}
                </TableCell>
                <TableCell className="h-auto py-2.5 text-start text-muted-foreground">{moves}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
