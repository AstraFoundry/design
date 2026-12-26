"use client";

import { FileAudio } from "@astrafoundry/icons/file-audio";
import { FileImage } from "@astrafoundry/icons/file-image";
import { FileText } from "@astrafoundry/icons/file-text";
import { FileVideo } from "@astrafoundry/icons/file-video";
import { X } from "@astrafoundry/icons/x";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../lib/cn.js";
import { IconButton } from "./icon-button.js";

export type ChatAttachmentProps = {
  /** Override the file type and size, e.g. with upload progress. */
  meta?: string;
  /** A decorative thumbnail in place of the file icon or local preview. */
  thumbnail?: ReactNode;
  className?: string;
} & (
  | { name: string; href?: string; file?: never }
  | { file: File; name?: never; href?: never }
) &
  (
    | { onRemove: () => void; removeLabel: string }
    | { onRemove?: never; removeLabel?: never }
  );

function describeFile({ name, size }: File) {
  const type = name.match(/\.([a-z0-9]{1,8})$/i)?.[1].toUpperCase();
  const unit = size < 1024 ? 0 : Math.min(3, Math.floor(Math.log(size) / Math.log(1024)));
  const amount = Number((size / 1024 ** unit).toFixed(1));
  return [type, `${amount}\u00a0${["B", "KB", "MB", "GB"][unit]}`]
    .filter(Boolean)
    .join(" · ");
}

function FilePreview({ file }: { file: File }) {
  const image = useRef<HTMLImageElement>(null);
  const kind = file.type.split("/")[0];
  useEffect(() => {
    const element = image.current;
    if (!element || !URL.createObjectURL) return;
    const url = URL.createObjectURL(file);
    element.hidden = true;
    element.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (kind === "image") {
    return (
      <>
        <FileImage />
        <img
          ref={image}
          hidden
          alt=""
          className="absolute inset-0 bg-card"
          onLoad={(event) => {
            event.currentTarget.hidden = false;
          }}
        />
      </>
    );
  }
  if (kind === "audio") return <FileAudio />;
  if (kind === "video") return <FileVideo />;
  return <FileText />;
}

/** A file in a draft or a message. Opening and removing are separate targets. */
export function ChatAttachment({
  file,
  name = file?.name,
  meta = file && describeFile(file),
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
        className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-md text-muted-foreground [&_img]:size-full [&_img]:object-cover [&_svg]:size-4"
      >
        {thumbnail ?? (file ? <FilePreview file={file} /> : <FileText />)}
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
        "flex w-fit min-w-0 max-w-full items-center rounded-lg text-foreground",
        onRemove && "bg-card/75 pe-1",
        className,
      )}
    >
      {href ? (
        <a
          href={href}
          className={cn(
            layout,
            "outline-none hover:bg-flat-face focus-visible:underline focus-visible:underline-offset-4",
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
