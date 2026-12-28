"use client";

import { File as FileIcon } from "@astrafoundry/icons/file";
import { Pause } from "@astrafoundry/icons/pause";
import { Play } from "@astrafoundry/icons/play";
import { RotateCw } from "@astrafoundry/icons/rotate-cw";
import { Upload } from "@astrafoundry/icons/upload";
import { X } from "@astrafoundry/icons/x";
import { useId, useState, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { Progress, StatusDot } from "./display.js";
import { IconButton } from "./icon-button.js";
import { inlineLinkClasses } from "./styles.js";

export interface FileRejection {
  file: File;
  reason: "type" | "size" | "count";
}

export interface FileUploadProps {
  label: string;
  description?: ReactNode;
  accept?: string;
  multiple?: boolean;
  /** Maximum bytes per file. Apply server-side checks as well. */
  maxSize?: number;
  /** Maximum accepted in one selection. */
  maxFiles?: number;
  disabled?: boolean;
  onFiles: (files: File[]) => void;
  onReject?: (rejections: FileRejection[]) => void;
  /** Localized validation feedback from the consumer. */
  error?: ReactNode;
  className?: string;
}

function accepts(file: File, types: string[]) {
  return (
    types.length === 0 ||
    types.some((type) => {
      if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
      const mime = file.type.toLowerCase();
      return type.endsWith("/*") ? mime.startsWith(type.slice(0, -1)) : mime === type;
    })
  );
}

/** A keyboard-accessible file picker with the same validation for drops. */
export function FileUpload({
  label,
  description,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  disabled,
  onFiles,
  onReject,
  error,
  className,
}: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const id = useId();
  function choose(files: FileList) {
    if (disabled) return;
    const types =
      accept
        ?.toLowerCase()
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean) ?? [];
    const limit = multiple ? (maxFiles ?? Infinity) : Math.min(maxFiles ?? 1, 1);
    const accepted: File[] = [];
    const rejected: FileRejection[] = [];
    for (const file of Array.from(files)) {
      if (!accepts(file, types)) rejected.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize)
        rejected.push({ file, reason: "size" });
      else if (accepted.length >= limit) rejected.push({ file, reason: "count" });
      else accepted.push(file);
    }
    if (accepted.length) onFiles(accepted);
    if (rejected.length) onReject?.(rejected);
  }

  return (
    <div className={cn("text-sm text-foreground", className)}>
      <label
        data-dragging={dragging && !disabled ? "" : undefined}
        className={cn(
          "material-well group relative flex flex-col items-center gap-1.5 rounded-2xl px-4 py-5 text-center",
          "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
          disabled
            ? "opacity-50"
            : "data-dragging:outline data-dragging:-outline-offset-4 data-dragging:outline-foreground",
        )}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled && event.dataTransfer.types.includes("Files")) {
            event.dataTransfer.dropEffect = "copy";
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          choose(event.dataTransfer.files);
        }}
      >
        <input
          type="file"
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          aria-label={label}
          aria-describedby={description ? id : undefined}
          aria-invalid={error ? true : undefined}
          aria-errormessage={error ? id + "-error" : undefined}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            const input = event.currentTarget;
            if (input.files) choose(input.files);
            // The consumer owns the list. Permit reselecting a removed file.
            input.value = "";
          }}
        />
        <span
          className={cn(
            "material-thumb mb-1 grid size-10 place-items-center rounded-full",
            "motion-safe:transition-transform motion-safe:duration-(--duration-press) motion-safe:ease-out",
            !disabled &&
              "motion-safe:group-hover:-translate-y-0.5 motion-safe:group-active:translate-y-0 motion-safe:group-data-dragging:-translate-y-1",
          )}
        >
          <Upload aria-hidden className="size-[18px]" />
        </span>
        <span className="font-medium">{label}</span>
        {description ? (
          <span id={id} className="text-[13px] leading-snug text-muted-foreground">
            {description}
          </span>
        ) : null}
      </label>
      {error ? (
        <div role="alert" id={id + "-error"} className="mt-2 flex items-center gap-2">
          <StatusDot tone="danger" />
          {error}
        </div>
      ) : null}
    </div>
  );
}

export interface AttachmentItem {
  id: string;
  name: string;
  detail?: ReactNode;
  href?: string;
  thumbnail?: string;
}

export type AttachmentListProps = {
  label: string;
  items: readonly AttachmentItem[];
  className?: string;
} & (
  | { onRemove?: never; removeLabel?: never }
  | {
      onRemove: (item: AttachmentItem) => void;
      removeLabel: (item: AttachmentItem) => string;
    }
);

/** Read-only by default. A removal action always names the affected item. */
export function AttachmentList({
  label,
  items,
  className,
  removeLabel,
  onRemove,
}: AttachmentListProps) {
  return (
    <ul
      aria-label={label}
      className={cn("material-text text-sm text-foreground", className)}
    >
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3 py-2">
          {item.thumbnail ? (
            <img
              alt=""
              src={item.thumbnail}
              className="size-9 rounded-lg object-cover outline -outline-offset-1 outline-(--image-outline)"
            />
          ) : (
            <span className="material-well grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground">
              <FileIcon aria-hidden className="size-4" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {item.href ? (
              <a href={item.href} className={cn(inlineLinkClasses, "block truncate")}>
                {item.name}
              </a>
            ) : (
              <span className="block truncate">{item.name}</span>
            )}
            {item.detail != null ? (
              <div className="truncate text-xs tabular-nums text-muted-foreground">
                {item.detail}
              </div>
            ) : null}
          </div>
          {onRemove ? (
            <IconButton
              variant="ghost"
              size="sm"
              label={removeLabel(item)}
              onClick={() => onRemove(item)}
            >
              <X aria-hidden />
            </IconButton>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export type UploadStatus = "queued" | "uploading" | "paused" | "error" | "complete";
export interface UploadItem {
  id: string;
  name: string;
  status: UploadStatus;
  /** Percentage in [0,100]. Omit for indeterminate progress. */
  progress?: number | null;
  error?: string;
}

const actionIcons = { pause: Pause, resume: Play, retry: RotateCw, cancel: X, remove: X };
export type UploadAction = keyof typeof actionIcons;
const available: Record<UploadStatus, UploadAction[]> = {
  queued: ["cancel"],
  uploading: ["pause", "cancel"],
  paused: ["resume", "cancel"],
  error: ["retry", "remove"],
  complete: ["remove"],
};

export interface UploadQueueProps {
  label: string;
  items: readonly UploadItem[];
  statusLabels: Record<UploadStatus, string>;
  /** Only supplied actions valid for the current status appear. */
  actions?: Partial<
    Record<
      UploadAction,
      {
        label: (item: UploadItem) => string;
        onClick: (item: UploadItem) => void;
      }
    >
  >;
  className?: string;
}

/** A controlled view of the caller's transport, including per-file recovery. */
export function UploadQueue({
  label,
  items,
  statusLabels,
  actions,
  className,
}: UploadQueueProps) {
  return (
    <ul
      aria-label={label}
      className={cn("material-text space-y-5 text-sm text-foreground", className)}
    >
      {items.map((item) => {
        const { name, status, progress } = item;
        const value =
          status === "complete"
            ? 100
            : progress != null && Number.isFinite(progress)
              ? Math.max(0, Math.min(100, progress))
              : null;
        const showProgress =
          status === "uploading" || (status === "paused" && value !== null);
        return (
          <li key={item.id} data-status={status} className="flex items-center gap-1.5">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
                {showProgress && value !== null ? (
                  <span
                    aria-hidden
                    className="text-xs tabular-nums text-muted-foreground"
                  >
                    {Math.round(value)}%
                  </span>
                ) : null}
              </div>
              {showProgress ? <Progress value={value} aria-label={name} /> : null}
              <div
                role="status"
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <StatusDot
                  tone={
                    status === "error"
                      ? "danger"
                      : status === "complete"
                        ? "success"
                        : "neutral"
                  }
                />
                <span className="sr-only">{name} </span>
                {status === "error" && item.error ? item.error : statusLabels[status]}
              </div>
            </div>
            {available[status].map((key) => {
              const action = actions?.[key];
              if (!action) return null;
              const Icon = actionIcons[key];
              return (
                <IconButton
                  key={key === "cancel" || key === "remove" ? "dismiss" : "primary"}
                  variant={key === "cancel" || key === "remove" ? "ghost" : "secondary"}
                  size="sm"
                  label={action.label(item)}
                  onClick={() => action.onClick(item)}
                >
                  <Icon aria-hidden />
                </IconButton>
              );
            })}
          </li>
        );
      })}
    </ul>
  );
}
