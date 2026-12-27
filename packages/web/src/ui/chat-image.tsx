"use client";

import { ChevronLeft } from "@astrafoundry/icons/chevron-left";
import { ChevronRight } from "@astrafoundry/icons/chevron-right";
import { Expand } from "@astrafoundry/icons/expand";
import { ImageGeneration } from "@astrafoundry/icons/image-generation";
import { ImageOff } from "@astrafoundry/icons/image-off";
import { X } from "@astrafoundry/icons/x";
import { ZoomIn } from "@astrafoundry/icons/zoom-in";
import { ZoomOut } from "@astrafoundry/icons/zoom-out";
import { Dialog } from "@base-ui/react/dialog";
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "../lib/cn.js";

export interface ChatImageLabels {
  preview: string;
  close: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  unavailable: string;
}

export interface ChatImageGroupLabels extends ChatImageLabels {
  previous: string;
  next: string;
}

const defaults: ChatImageGroupLabels = {
  preview: "Preview image",
  close: "Close",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  reset: "Fit to window",
  unavailable: "Image unavailable",
  previous: "Previous image",
  next: "Next image",
};

export interface ChatImageProps {
  src: string;
  /** Load the full resolution original only when the preview opens. */
  previewSrc?: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  /** Fade a newly generated image into focus after it loads. */
  reveal?: boolean;
  labels?: Partial<ChatImageLabels>;
  className?: string;
}

function imageUrl(src: string) {
  if (!src.trim()) return false;
  try {
    const { protocol } = new URL(src, "https://example.invalid");
    return ["https:", "http:", "blob:"].includes(protocol);
  } catch {
    return false;
  }
}

const control = cn(
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full outline-none",
  "hover:bg-substrate-raised focus-visible:bg-substrate-tint focus-visible:text-substrate-tint-ink",
  "aria-disabled:opacity-40 [&_svg]:size-5",
);

function ImageViewer({
  src,
  alt,
  labels,
  close,
  index,
  count,
  onSelect,
}: {
  src: string;
  alt: string;
  labels: ChatImageGroupLabels;
  close: () => void;
  index: number;
  count: number;
  onSelect: (index: number) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(1);
  const [loadError, setLoadError] = useState<string>();
  const failed = !imageUrl(src) || loadError === src;
  const [zoom, setZoom] = useState(100);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  function scale(delta: number) {
    setZoom((value) => Math.max(100, Math.min(400, value + delta)));
  }

  function move(delta: number) {
    setZoom(100);
    onSelect((index + delta + count) % count);
  }

  // The scroll area handles touch panning natively. Start each zoom centered.
  useLayoutEffect(() => {
    const area = viewport.current!;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
  }, [zoom, ratio]);

  return (
    <Dialog.Popup
      className="fixed inset-0 z-50 flex flex-col bg-substrate/95 p-3 text-substrate-hi outline-none"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (count > 1 && !event.shiftKey && event.key === "ArrowRight") move(1);
        else if (count > 1 && !event.shiftKey && event.key === "ArrowLeft") move(-1);
        else if (failed) return;
        else if (event.key === "0") setZoom(100);
        else if (event.key === "+" || event.key === "=") scale(50);
        else if (event.key === "-") scale(-50);
        else return;
        event.preventDefault();
      }}
    >
      <div className="flex items-center justify-between gap-3 ps-2">
        <Dialog.Title aria-live="polite" className="truncate text-sm font-medium">
          {count > 1 && (
            <span className="me-3 text-substrate-muted tabular-nums">
              {index + 1} / {count}
            </span>
          )}
          {alt || labels.preview}
        </Dialog.Title>
        <Dialog.Close aria-label={labels.close} className={control}>
          <X aria-hidden />
        </Dialog.Close>
      </div>
      <div
        ref={viewport}
        tabIndex={zoom > 100 ? 0 : -1}
        className="flex min-h-0 flex-1 overflow-auto overscroll-contain outline-none [container-type:size]"
        onPointerDown={(event) => {
          drag.current = null;
          if (
            zoom === 100 ||
            event.target === event.currentTarget ||
            event.pointerType !== "mouse" ||
            event.button !== 0
          )
            return;
          event.currentTarget.setPointerCapture?.(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, moved: false };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || !event.currentTarget.hasPointerCapture?.(event.pointerId)) return;
          const dx = start.x - event.clientX;
          const dy = start.y - event.clientY;
          if (!start.moved && Math.hypot(dx, dy) < 4) return;
          event.currentTarget.scrollBy(dx, dy);
          drag.current = { x: event.clientX, y: event.clientY, moved: true };
        }}
        onClick={(event) => {
          if (drag.current?.moved) return;
          if (event.target === event.currentTarget && !drag.current) close();
          else if (!failed) setZoom(zoom === 100 ? 200 : 100);
        }}
      >
        {failed ? (
          <span role="alert" className="m-auto text-sm">
            {labels.unavailable}
          </span>
        ) : (
          <img
            key={src}
            src={src}
            alt={alt}
            draggable={false}
            className={cn(
              "m-auto block h-auto max-w-none shrink-0 select-none",
              zoom === 100 ? "cursor-zoom-in" : "cursor-grab active:cursor-grabbing",
            )}
            style={{ width: `min(${zoom}cqw, ${zoom * ratio}cqh)` }}
            onLoad={({ currentTarget }) =>
              setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)
            }
            onError={() => setLoadError(src)}
          />
        )}
      </div>
      <div className="flex h-12 items-end justify-center gap-1">
        {count > 1 && (
          <button
            type="button"
            className={control}
            aria-label={labels.previous}
            onClick={() => move(-1)}
          >
            <ChevronLeft aria-hidden />
          </button>
        )}
        {!failed && (
          <>
            <button
              type="button"
              className={control}
              aria-label={labels.zoomOut}
              aria-disabled={zoom === 100}
              tabIndex={zoom === 100 ? -1 : undefined}
              onClick={() => scale(-50)}
            >
              <ZoomOut aria-hidden />
            </button>
            <button
              type="button"
              className={cn(control, "w-16 text-sm tabular-nums")}
              aria-label={labels.reset}
              title={labels.reset}
              onClick={() => setZoom(100)}
            >
              <span aria-live="polite">{zoom}%</span>
            </button>
            <button
              type="button"
              className={control}
              aria-label={labels.zoomIn}
              aria-disabled={zoom === 400}
              tabIndex={zoom === 400 ? -1 : undefined}
              onClick={() => scale(50)}
            >
              <ZoomIn aria-hidden />
            </button>
          </>
        )}
        {count > 1 && (
          <button
            type="button"
            className={control}
            aria-label={labels.next}
            onClick={() => move(1)}
          >
            <ChevronRight aria-hidden />
          </button>
        )}
      </div>
    </Dialog.Popup>
  );
}

function Thumbnail({
  src,
  alt,
  title,
  width,
  height,
  loading = "lazy",
  reveal,
  text,
  onSelect,
  className,
}: ChatImageProps & { text: ChatImageLabels; onSelect: () => void }) {
  const [failed, setFailed] = useState<string>();
  const [loaded, setLoaded] = useState<string>();
  const developing = reveal && loaded !== src;
  const frame = cn(
    "inline-block max-w-full overflow-hidden rounded-continuous-xl align-middle",
    className,
  );
  const style = width && height ? { aspectRatio: `${width} / ${height}` } : undefined;
  if (!imageUrl(src) || failed === src) {
    return (
      <span
        role="img"
        aria-label={`${text.unavailable} · ${alt}`}
        className={cn(
          frame,
          "inline-grid place-items-center bg-flat-face text-muted-foreground",
        )}
        style={style}
      >
        <ImageOff aria-hidden />
      </span>
    );
  }
  return (
    <Dialog.Trigger
      onClick={onSelect}
      aria-label={alt ? `${text.preview} · ${alt}` : text.preview}
      title={title}
      className={cn(
        frame,
        "group/photo relative cursor-zoom-in outline-none",
        developing && "sb-print bg-flat-face",
      )}
      style={style}
    >
      {developing && <Landscape />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        className="block size-full object-cover"
        data-sb-developing={reveal ? (developing ? "loading" : "ready") : undefined}
        onLoad={() => setLoaded(src)}
        onError={() => setFailed(src)}
      />
      <span className="absolute inset-0 grid place-items-center bg-scrim/45 text-substrate-hi opacity-0 group-focus-visible/photo:opacity-100">
        <Expand aria-hidden />
      </span>
    </Dialog.Trigger>
  );
}

export interface ChatImageGroupProps {
  images: readonly ChatImageProps[];
  reveal?: boolean;
  labels?: Partial<ChatImageGroupLabels>;
  className?: string;
}

function Gallery({ images, labels, className, reveal }: ChatImageGroupProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const index = Math.min(active, images.length - 1);
  const image = images[index];
  if (!image) return null;
  const text = { ...defaults, ...labels };
  const thumbnails = images.map((item, i) => (
    <Thumbnail
      key={i}
      reveal={reveal}
      {...item}
      text={{ ...text, ...item.labels }}
      onSelect={() => setActive(i)}
    />
  ));
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {className ? <div className={className}>{thumbnails}</div> : thumbnails}
      <Dialog.Portal>
        <ImageViewer
          src={
            image.previewSrc && imageUrl(image.previewSrc) ? image.previewSrc : image.src
          }
          alt={image.alt}
          labels={{ ...text, ...image.labels }}
          close={() => setOpen(false)}
          index={index}
          count={images.length}
          onSelect={setActive}
        />
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** A thumbnail that opens a full-window preview without leaving the conversation. */
export function ChatImage(props: ChatImageProps) {
  return <Gallery images={[props]} />;
}

/** Browse related pictures in one viewer, with the arrow keys or controls. */
export function ChatImageGroup({ className, ...rest }: ChatImageGroupProps) {
  return (
    <Gallery className={cn("grid grid-cols-2 items-start gap-2", className)} {...rest} />
  );
}

export interface ChatImageGenerationLabels extends ChatImageLabels {
  generating: string;
  failed: string;
  retry: string;
}

export interface ChatImageGenerationProps extends Omit<
  ChatImageProps,
  "src" | "labels" | "reveal"
> {
  status: "generating" | "error" | "ready";
  src?: string;
  error?: string;
  onRetry?: () => void;
  labels?: Partial<ChatImageGenerationLabels>;
}

/** Relief layers move independently while the image is being developed. */
function Landscape() {
  return (
    <span aria-hidden className="sb-print-landscape">
      <span className="sb-print-sun" />
      <svg viewBox="0 0 320 180" preserveAspectRatio="none" className="size-full">
        <path d="M-64 76Q9 43 88 91T232 86T384 74V212H-64Z" />
        <path d="M-64 142Q19 158 119 116T269 84T384 129V212H-64Z" />
        <path d="M-64 121Q19 86 113 112T235 131T384 108V212H-64Z" />
      </svg>
    </span>
  );
}

/** The loading surface never renders or preloads the result. */
export function ChatImageGeneration({
  status,
  src,
  error,
  onRetry,
  labels,
  className,
  ...image
}: ChatImageGenerationProps) {
  const pending = status === "generating";
  const [started, setStarted] = useState(pending);
  if (pending && !started) setStarted(true);
  const result = status === "ready" && src && imageUrl(src) ? src : undefined;

  return (
    <div
      data-material={result ? undefined : "raised"}
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-continuous-xl",
        !result &&
          "sb-print @container material-well grid place-items-center text-sm text-foreground",
        className,
      )}
      style={
        image.width && image.height
          ? { aspectRatio: `${image.width} / ${image.height}` }
          : undefined
      }
    >
      {result ? (
        <ChatImage
          {...image}
          src={result}
          reveal={started}
          labels={labels}
          className="block size-full"
        />
      ) : pending ? (
        <>
          <Landscape />
          <span role="status" className="sb-print-status">
            <ImageGeneration aria-hidden state="pending" />
            {labels?.generating ?? "Generating image"}
          </span>
        </>
      ) : (
        <div className="flex min-w-0 flex-col items-center gap-2 p-2 text-center">
          <span role="alert" className="flex items-center gap-2 wrap-anywhere">
            <ImageOff aria-hidden className="size-4 shrink-0" />
            {error || labels?.failed || "Image generation failed"}
          </span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="min-h-8 px-2 font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
            >
              {labels?.retry ?? "Retry"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
