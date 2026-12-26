import { FileText } from "@astrafoundry/icons/file-text";
import { X } from "@astrafoundry/icons/x";
import type { ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";
import { focusRing } from "./styles.js";

export type ChatAttachmentProps = {
  name: string;
  /** Size, file type or upload progress. */
  meta?: string;
  /** An optional decorative thumbnail in place of the file icon. */
  thumbnail?: ReactNode;
  href?: string;
  className?: string;
} & (
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: never; removeLabel?: never }
);

/** A file in a draft or a message. Opening and removing are separate targets. */
export function ChatAttachment({
  name,
  meta,
  thumbnail,
  href,
  onRemove,
  removeLabel,
  className,
}: ChatAttachmentProps) {
  const body = (
    <>
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-md bg-flat-face text-muted-foreground [&_img]:size-full [&_img]:object-cover [&_svg]:size-4"
      >
        {thumbnail ?? <FileText />}
      </span>
      <span className="min-w-0 text-start">
        <bdi className="block truncate text-sm font-medium" title={name}>
          {name}
        </bdi>
        {meta && (
          <span className="block text-xs text-muted-foreground tabular-nums wrap-anywhere">
            {meta}
          </span>
        )}
      </span>
    </>
  );
  const layout = "flex min-w-0 items-center gap-2 rounded-lg p-1.5";
  return (
    <div
      className={cn(
        "flex w-fit min-w-0 max-w-full items-center rounded-continuous-xl border border-border bg-card text-card-foreground",
        onRemove ? "pe-1" : "pe-1.5",
        className,
      )}
    >
      {href ? (
        <a
          href={href}
          className={cn(
            layout,
            focusRing,
            "hover:bg-flat-face focus-visible:outline-solid",
          )}
        >
          {body}
        </a>
      ) : (
        <div className={layout}>{body}</div>
      )}
      {onRemove && (
        <IconButton size="sm" label={removeLabel} variant="ghost" onClick={onRemove}>
          <X aria-hidden />
        </IconButton>
      )}
    </div>
  );
}
