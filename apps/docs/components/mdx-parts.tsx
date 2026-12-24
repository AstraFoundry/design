"use client";

import { CircleCheck } from "@astrafoundry/icons/circle-check";
import { Info } from "@astrafoundry/icons/info";
import { TriangleAlert } from "@astrafoundry/icons/triangle-alert";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@astrafoundry/design/ui";
import type { ComponentProps, ReactNode } from "react";
import { UI } from "@/lib/i18n-ui";
import { useDocsLang } from "./lang";

/** A Markdown table on a card with hairlines, powered by Sunbeam's Table. */
export function MdxTable({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="not-prose my-6 rounded-continuous-3xl border border-border bg-card p-2">
      <Table
        className={
          "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12px] " +
          (className ?? "")
        }
        {...props}
      />
    </div>
  );
}

export function MdxTableHead({
  className,
  ...props
}: ComponentProps<typeof TableHead>) {
  return <TableHead className={"text-start " + (className ?? "")} {...props} />;
}

export function MdxTableCell({
  className,
  ...props
}: ComponentProps<typeof TableCell>) {
  return (
    <TableCell
      className={"h-auto py-3 text-start align-top leading-5 " + (className ?? "")}
      {...props}
    />
  );
}

/** A note set off from the text: Sunbeam's Alert with semantic icon and AlertTitle. */
export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: "info" | "warn" | "error" | "success";
  title?: ReactNode;
  children: ReactNode;
}) {
  const tone =
    type === "error" || type === "warn"
      ? "danger"
      : type === "success"
        ? "success"
        : "info";

  const icon =
    type === "warn" ? (
      <TriangleAlert aria-hidden className="text-danger" />
    ) : type === "error" ? (
      <TriangleAlert aria-hidden className="text-danger" />
    ) : type === "success" ? (
      <CircleCheck aria-hidden className="text-success" />
    ) : (
      <Info aria-hidden className="text-info" />
    );

  return (
    <Alert tone={tone} icon={icon} className="not-prose my-6 rounded-continuous-2xl">
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      <AlertDescription>{children}</AlertDescription>
    </Alert>
  );
}

/** Numbered steps on a logical hairline: each number centered on the line. */
export function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 border-s border-border ps-6 [counter-reset:step]">
      {children}
    </div>
  );
}

export function Step({ children }: { children: ReactNode }) {
  return (
    <div className="relative pb-6 text-start text-[15px] leading-relaxed last:pb-0 [counter-increment:step] before:absolute before:top-0 before:-start-[calc(1.5rem+0.75rem+0.5px)] before:flex before:size-6 before:items-center before:justify-center before:rounded-full before:bg-foreground before:text-xs before:font-medium before:text-background before:tabular-nums before:content-[counter(step)] [&_p]:my-1">
      {children}
    </div>
  );
}

export interface TypeNode {
  type: ReactNode;
  description?: ReactNode;
  default?: ReactNode;
  required?: boolean;
}

/** A component's props: name, type, default and what each does. */
export function TypeTable({
  type,
  head,
}: {
  type: Record<string, TypeNode>;
  head?: [string, string, string];
}) {
  const t = UI[useDocsLang()];
  const columns = head ?? [t.typeTableProp, t.typeTableType, t.typeTableDefault];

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
          {Object.entries(type).map(([name, node], rowIndex) => (
            <TableRow key={`${rowIndex}-${name}`}>
              <TableCell className="h-auto py-3 text-start align-top font-mono text-[13px] leading-5 font-medium whitespace-nowrap">
                <span className="inline-flex items-center">
                  <span>{name}</span>
                  {node.required ? (
                    <Badge variant="outline" className="ms-2 text-[10px] font-sans">
                      {t.required}
                    </Badge>
                  ) : null}
                </span>
              </TableCell>
              <TableCell className="h-auto py-3 text-start align-top leading-5">
                <code className="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[12px] leading-4 text-muted-foreground">
                  {node.type}
                </code>
                {node.description ? (
                  <p className="mt-1.5 text-[13px] leading-5 text-pretty text-foreground">
                    {node.description}
                  </p>
                ) : null}
              </TableCell>
              <TableCell className="h-auto py-3 text-start align-top font-mono text-[12px] leading-5 whitespace-nowrap text-muted-foreground">
                {node.default ?? "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
