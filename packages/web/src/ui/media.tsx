"use client";

import { Pause } from "@astrafoundry/icons/pause";
import { Play } from "@astrafoundry/icons/play";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn.js";
import { Carousel } from "./carousel.js";
import { Dialog, DialogPopup, DialogTitle, DialogTrigger } from "./dialog.js";
import { StatusDot } from "./display.js";
import { IconButton } from "./icon-button.js";
import { focusRing } from "./styles.js";

export * from "./file-upload.js";

function time(seconds: number) {
  return (
    Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}

export interface WaveformProps {
  label: string;
  /** Normalized peaks, one per displayed bar. */
  peaks: readonly number[];
  /** Times in seconds. A duration of zero disables seeking until metadata arrives. */
  duration: number;
  currentTime?: number;
  onSeek?: (seconds: number) => void;
  className?: string;
}

/** A static plot or, with onSeek, a pointer and keyboard seek control. */
export function Waveform({
  label,
  peaks,
  duration,
  currentTime = 0,
  onSeek,
  className,
}: WaveformProps) {
  const total = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const position = Number.isFinite(currentTime)
    ? Math.min(total, Math.max(0, currentTime))
    : 0;
  const bars = peaks.length ? peaks : Array<number>(40).fill(0);
  return (
    <div
      dir="ltr"
      className={cn(
        "relative h-9 min-w-0 rounded-md text-foreground",
        "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
        className,
      )}
    >
      <svg
        role={onSeek ? undefined : "img"}
        aria-label={onSeek ? undefined : label}
        aria-hidden={onSeek ? true : undefined}
        className="size-full fill-current"
        viewBox={`0 0 ${bars.length * 4} 40`}
        preserveAspectRatio="none"
      >
        {bars.map((peak, i) => {
          const height = Number.isFinite(peak)
            ? Math.max(3, 38 * Math.min(1, Math.abs(peak)))
            : 3;
          const played = total > 0 && i < (position / total) * bars.length;
          return (
            <rect
              key={i}
              x={i * 4 + 0.75}
              y={(40 - height) / 2}
              width="2.5"
              height={height}
              rx="1.25"
              opacity={played ? 1 : 0.36}
            />
          );
        })}
      </svg>
      {onSeek ? (
        <input
          aria-label={label}
          aria-valuetext={`${time(position)} / ${time(total)}`}
          type="range"
          min={0}
          max={total}
          step="any"
          disabled={!total}
          value={position}
          className="absolute inset-0 m-0 size-full cursor-pointer opacity-0"
          onChange={(event) => onSeek(event.currentTarget.valueAsNumber)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            // The browser default step="any" moves only 1%, often inaudible on a short note.
            event.preventDefault();
            const step = Math.min(1, total / 5);
            const delta = event.key === "ArrowLeft" ? -step : step;
            onSeek(Math.max(0, Math.min(total, position + delta)));
          }}
        />
      ) : null}
    </div>
  );
}

export interface VoiceMessageProps {
  label: string;
  src: string;
  peaks: readonly number[];
  playLabel: string;
  pauseLabel: string;
  seekLabel: string;
  errorLabel: string;
  transcript?: ReactNode;
  onEnded?: () => void;
  className?: string;
}

/** Playback follows media events, including pauses initiated outside this control. */
export function VoiceMessage(props: VoiceMessageProps) {
  return <VoicePlayer key={props.src} {...props} />;
}

function VoicePlayer({
  label,
  src,
  peaks,
  playLabel,
  pauseLabel,
  seekLabel,
  errorLabel,
  transcript,
  onEnded,
  className,
}: VoiceMessageProps) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const audio = ref.current;
    // Preloaded audio may have received its metadata before hydration.
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
    return () => {
      if (audio && !audio.paused) audio.pause();
    };
  }, []);

  async function toggle() {
    const audio = ref.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    try {
      if (audio.error) audio.load();
      await audio.play();
    } catch (error) {
      // A pause during startup can abort a pending play request.
      if (!(error instanceof DOMException && error.name === "AbortError"))
        setFailed(true);
    }
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("material-text text-sm text-foreground", className)}
    >
      <audio
        ref={ref}
        src={src}
        preload="metadata"
        onDurationChange={({ currentTarget }) =>
          setDuration(
            Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0,
          )
        }
        onTimeUpdate={({ currentTarget }) => setPosition(currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPlaying={() => {
          setPlaying(true);
          setFailed(false);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
        onEnded={({ currentTarget }) => {
          setPlaying(false);
          setPosition(currentTarget.currentTime);
          onEnded?.();
        }}
      />
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <span className="truncate font-medium">{label}</span>
        <span dir="ltr" className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {time(position)} / {time(duration)}
        </span>
      </div>
      <div className="material-well flex items-center gap-3 rounded-full p-1 pe-4">
        <IconButton label={playing ? pauseLabel : playLabel} onClick={toggle}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
        </IconButton>
        <Waveform
          className="h-8 flex-1"
          label={seekLabel}
          peaks={peaks}
          duration={duration}
          currentTime={position}
          onSeek={(seconds) => {
            if (ref.current) ref.current.currentTime = seconds;
            setPosition(seconds);
          }}
        />
      </div>
      {failed ? (
        <div role="alert" className="mt-2 flex items-center gap-1.5 text-[13px]">
          <StatusDot tone="danger" />
          {errorLabel}
        </div>
      ) : null}
      {transcript ? (
        <div className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          {transcript}
        </div>
      ) : null}
    </div>
  );
}

export interface GalleryImage {
  src: string;
  alt: string;
  thumbnail?: string;
}

export interface PhotoStackProps extends Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "aria-label"
> {
  label: string;
  images: readonly GalleryImage[];
}

/** A single named button, with at most three decorative preview photos. */
export function PhotoStack({ label, images, className, ...rest }: PhotoStackProps) {
  const preview = images.slice(0, 3);
  if (!preview.length) return null;
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "group inline-flex min-h-32 max-w-full items-center justify-center rounded-2xl px-6 disabled:opacity-50",
        "motion-safe:transition-[scale] motion-safe:duration-(--duration-press) motion-safe:active:scale-[0.97]",
        focusRing,
        className,
      )}
      {...rest}
    >
      {preview.map((image, index) => (
        <span
          key={index}
          className={cn(
            "material-thumb relative block h-24 w-20 min-w-0 rounded-xl p-[3px]",
            "motion-safe:transition-transform motion-safe:duration-(--duration-indicator) motion-safe:ease-spring",
            index > 0 && "-ms-9",
            preview.length === 3 && index === 1 && "-translate-y-2",
            preview.length > 1 &&
              index === 0 &&
              "-rotate-6 motion-safe:group-hover:-translate-x-3 motion-safe:group-focus-visible:-translate-x-3",
            preview.length > 1 &&
              index === preview.length - 1 &&
              "rotate-6 motion-safe:group-hover:translate-x-3 motion-safe:group-focus-visible:translate-x-3",
          )}
        >
          <img
            src={image.thumbnail ?? image.src}
            alt=""
            draggable={false}
            className="size-full rounded-lg object-cover outline -outline-offset-1 outline-(--image-outline)"
          />
        </span>
      ))}
    </button>
  );
}

export interface ImageGalleryProps {
  label: string;
  images: readonly GalleryImage[];
  previousLabel: string;
  nextLabel: string;
  closeLabel: string;
  onIndexChange?: (index: number) => void;
  className?: string;
}

/** Opens a Sunbeam dialog, keeping focus and Escape behavior in one place. */
export function ImageGallery({
  label,
  images,
  previousLabel,
  nextLabel,
  closeLabel,
  onIndexChange,
  className,
}: ImageGalleryProps) {
  if (!images.length) return null;
  return (
    <Dialog>
      <DialogTrigger
        render={<PhotoStack label={label} images={images} className={className} />}
      />
      <DialogPopup size="lg" closeLabel={closeLabel}>
        <DialogTitle>{label}</DialogTitle>
        <Carousel
          className="mt-4"
          labels={{
            region: label,
            next: nextLabel,
            previous: previousLabel,
            position: (position, count) => `${position} / ${count}`,
          }}
          onIndexChange={onIndexChange}
          slides={images.map(({ src, alt }, i) => (
            <figure key={i}>
              <img
                src={src}
                alt={alt}
                className="material-well max-h-[60dvh] w-full rounded-2xl object-contain outline -outline-offset-1 outline-(--image-outline)"
              />
              <figcaption
                aria-hidden
                className="material-text mt-3 text-center text-sm text-foreground"
              >
                {alt}
              </figcaption>
            </figure>
          ))}
        />
      </DialogPopup>
    </Dialog>
  );
}
