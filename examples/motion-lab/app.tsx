import { Brand, Button, IconButton, Slider } from "@astrafoundry/design/ui";
import { Moon } from "@astrafoundry/icons/moon";
import { Sun } from "@astrafoundry/icons/sun";
import { Play } from "@astrafoundry/icons/play";
import { Pause } from "@astrafoundry/icons/pause";
import { RotateCcw } from "@astrafoundry/icons/rotate-ccw";
import { StepBack } from "@astrafoundry/icons/step-back";
import { StepForward } from "@astrafoundry/icons/step-forward";
import { slice } from "../../packages/icons/skills/sunbeam-icons/scripts/brand.mjs";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { camera, chapterLabels, chapterTimes, frames, FPS, toTime } from "./timeline";
import { Widgets } from "./widgets";

declare global {
  interface Window {
    renderLab: (frame: number) => void;
  }
}
const capture =
  new URLSearchParams(location.search).has("capture") ||
  document.documentElement.hasAttribute("data-capture");
if (capture) document.body.classList.add("capture");
function App() {
  const view = useRef<HTMLDivElement>(null);
  const [size, resize] = useState(capture ? 960 : 0);
  const [frame, seek] = useState(0);
  const [playing, play] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [rev, reset] = useState(0);
  const [dark, setDark] = useState(new URLSearchParams(location.search).has("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const [manual, setManual] = useState(false);
  const pending = useRef(0);
  const t = frame / FPS;
  const { x, y, z } = camera(t);
  const chapter = Math.max(
    0,
    chapterTimes.findLastIndex((n) => n <= t + 0.001),
  );
  function go(f: number) {
    play(false);
    setManual(false);
    reset((n) => n + 1);
    seek(Math.max(0, Math.min(frames - 1, f)));
  }
  function toggle() {
    if (!playing) {
      if (frame === frames - 1) seek(0);
      pending.current = frame === frames - 1 ? 0 : frame;
      reset((n) => n + 1);
      setManual(false);
    }
    play(!playing);
  }
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => resize(e.contentRect.width));
    ro.observe(view.current!);
    window.renderLab = (f) => flushSync(() => seek(f));
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    let id: number;
    const start = performance.now(),
      from = pending.current;
    function step(now: number) {
      const f = Math.min(
        frames - 1,
        from + Math.max(0, Math.floor(((now - start) * FPS * speed) / 1000)),
      );
      seek(f);
      if (f >= frames - 1) play(false);
      else id = requestAnimationFrame(step);
    }
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [playing, speed]);
  const edit = () => {
    play(false);
    setManual(true);
  };
  return (
    <div className="lab">
      {!capture && (
        <header>
          <h1 lang="en">
            <svg aria-hidden className="size-6" viewBox="0 0 100 100" fill="currentColor">
              <path d={slice} />
              <path d={slice} transform="rotate(180 50 50)" />
            </svg>
            <Brand label="Sunbeam" hideMark />
            <span className="lab-name">Motion Lab</span>
          </h1>
          <IconButton
            label={dark ? "切换浅色模式" : "切换深色模式"}
            size="sm"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </IconButton>
        </header>
      )}
      <div className="viewport" ref={view}>
        <div
          className="canvas bg-canvas bg-dot-grid"
          lang="en"
          style={{ transform: `scale(${size / 960})` }}
        >
          <div
            className="board"
            key={rev}
            onPointerDownCapture={edit}
            onKeyDownCapture={edit}
            style={{ transform: `translate(${x}px,${y}px) scale(${z})` }}
          >
            <Widgets t={t} />
          </div>
        </div>
      </div>
      {!capture && (
        <div className="transport">
          <Slider
            className="px-3"
            aria-label="视频帧"
            value={frame}
            max={frames - 1}
            onValueChange={(v) => {
              if (typeof v === "number") go(v);
            }}
          />
          <div className="buttons">
            <IconButton
              label="上一帧"
              size="sm"
              onClick={() => go(frame - 1)}
              disabled={!frame}
            >
              <StepBack />
            </IconButton>
            <Button variant="secondary" size="sm" onClick={toggle}>
              {playing ? <Pause /> : frame === frames - 1 ? <RotateCcw /> : <Play />}
              {playing ? "暂停" : frame === frames - 1 ? "重播" : "播放"}
            </Button>
            <IconButton
              label="下一帧"
              size="sm"
              onClick={() => go(frame + 1)}
              disabled={frame === frames - 1}
            >
              <StepForward />
            </IconButton>
            <code>
              {toTime(frame)} <span> / 00:32:00</span>
            </code>
            <select
              className="material-face rounded-full"
              aria-label="播放速度"
              value={speed}
              onChange={(e) => {
                pending.current = frame;
                setSpeed(+e.target.value);
              }}
            >
              {[0.25, 0.5, 1, 1.5].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
            <IconButton label="重置" size="sm" onClick={() => go(0)}>
              <RotateCcw />
            </IconButton>
          </div>
          <nav>
            {chapterLabels.map((name, i) => (
              <button
                key={name}
                aria-current={i === chapter}
                onClick={() => go(Math.round(chapterTimes[i] * 30))}
              >
                {name}
              </button>
            ))}
          </nav>
          <p>
            {manual
              ? "手动交互中，播放或跳帧将恢复预设时间轴。"
              : "点击任一控件试用，拖动时间轴或用前后按钮逐帧查看。"}
            <span>本地模拟 · 无声 · 30 fps</span>
          </p>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
