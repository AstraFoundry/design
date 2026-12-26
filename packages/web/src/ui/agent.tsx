"use client";

import { Ban } from "@astrafoundry/icons/ban";
import { ChevronDown } from "@astrafoundry/icons/chevron-down";
import { CircleCheck } from "@astrafoundry/icons/circle-check";
import { CircleX } from "@astrafoundry/icons/circle-x";
import { Clock } from "@astrafoundry/icons/clock";
import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Button } from "./button.js";
import { Card } from "./display.js";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./navigation.js";
import { Spinner } from "./toggle.js";

export interface AgentTraceProps extends ComponentPropsWithoutRef<"ol"> {
  /** Accessible name for the run. */
  label: string;
}

/** Ordered steps of a run, with a quiet connector between adjacent marks. */
export function AgentTrace({ label, className, ...rest }: AgentTraceProps) {
  return (
    <ol
      role="list"
      aria-label={label}
      className={cn("min-w-0 list-none text-sm text-foreground", className)}
      {...rest}
    />
  );
}

export type AgentStepStatus = "pending" | "running" | "success" | "error" | "cancelled";

function StepMark({ status }: { status: AgentStepStatus }) {
  switch (status) {
    case "pending":
      return <Clock className="size-4" />;
    case "running":
      return <Spinner />;
    case "success":
      return <CircleCheck className="size-4 text-success" />;
    case "error":
      return <CircleX className="size-4 text-danger" />;
    case "cancelled":
      return <Ban className="size-4" />;
  }
}

export interface AgentStepProps extends ComponentPropsWithoutRef<"li"> {
  title: string;
  status: AgentStepStatus;
  /** A short, visible description of the current state. */
  statusLabel: string;
  /** An optional duration or other short detail. */
  meta?: ReactNode;
  /** Tool output or other details. Without children the step is a plain row. */
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AgentStep({
  title,
  status,
  statusLabel,
  meta,
  children,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: AgentStepProps) {
  const expandable = children != null && typeof children !== "boolean";
  const summary = (
    <div className="flex min-h-9 flex-wrap items-center gap-x-2 gap-y-1 py-0.5">
      {expandable ? (
        <CollapsibleTrigger className="group/details min-h-8 min-w-0 rounded-md text-start focus-visible:outline-solid">
          {title}
          <ChevronDown
            aria-hidden
            className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-(--duration-collapse) group-aria-expanded/details:rotate-180"
          />
        </CollapsibleTrigger>
      ) : (
        <span className="font-medium">{title}</span>
      )}
      {meta != null && (
        <span className="text-xs text-muted-foreground tabular-nums">{meta}</span>
      )}
      <span
        role="status"
        aria-label={title}
        className="ms-auto text-xs text-muted-foreground"
      >
        {statusLabel}
      </span>
    </div>
  );
  return (
    <li
      data-status={status}
      className={cn("group/step flex gap-2 [overflow-wrap:anywhere]", className)}
      {...rest}
    >
      <span
        aria-hidden
        className="flex shrink-0 flex-col items-center pt-2.5 text-muted-foreground"
      >
        <StepMark status={status} />
        <span
          data-orientation="vertical"
          className="material-groove mt-1 -mb-1.5 w-px grow group-last/step:hidden"
        />
      </span>
      {expandable ? (
        <Collapsible
          className="min-w-0 flex-1"
          open={open}
          defaultOpen={defaultOpen}
          onOpenChange={(next) => onOpenChange?.(next)}
        >
          {summary}
          <CollapsiblePanel className="-ms-1">
            <div className="overflow-x-auto px-1 pt-1 pb-2 text-muted-foreground">
              {children}
            </div>
          </CollapsiblePanel>
        </Collapsible>
      ) : (
        <div className="min-w-0 flex-1">{summary}</div>
      )}
    </li>
  );
}

export type AgentDecision = "approve" | "reject";

export interface AgentApprovalProps extends ComponentPropsWithoutRef<"div"> {
  title: string;
  approveLabel: string;
  rejectLabel: string;
  onDecision: (decision: AgentDecision) => void;
  /** Keep focus on the submitted action and block both choices until it settles. */
  pending?: AgentDecision;
  disabled?: boolean;
}

const decisionClasses = "h-auto min-h-8 max-w-full py-1 whitespace-normal";

/** An inline permission request. Replace it with the outcome once the user decides. */
export function AgentApproval({
  title,
  approveLabel,
  rejectLabel,
  onDecision,
  pending,
  disabled,
  children,
  className,
  ...rest
}: AgentApprovalProps) {
  const titleId = useId();
  return (
    <Card
      emphasis="focus"
      role="group"
      aria-labelledby={titleId}
      className={cn("min-w-0 p-4 text-sm [overflow-wrap:anywhere]", className)}
      {...rest}
    >
      <p id={titleId} className="material-text font-medium text-balance">
        {title}
      </p>
      {children != null && (
        <div className="mt-1 text-pretty text-muted-foreground">{children}</div>
      )}
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button
          size="sm"
          variant="secondary"
          className={decisionClasses}
          disabled={disabled || pending === "approve"}
          loading={pending === "reject"}
          onClick={() => onDecision("reject")}
        >
          {rejectLabel}
        </Button>
        <Button
          size="sm"
          className={decisionClasses}
          disabled={disabled || pending === "reject"}
          loading={pending === "approve"}
          onClick={() => onDecision("approve")}
        >
          {approveLabel}
        </Button>
      </div>
    </Card>
  );
}
