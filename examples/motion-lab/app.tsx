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
  const [tone, setTone] = useState(false);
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
    <div className={"lab " + (tone ? "sunbeam" : "")}>
      {!capture && (
        <header>
          <h1>
            <i />
            Sunbeam <span>Motion Lab</span>
          </h1>
          <button aria-pressed={tone} onClick={() => setTone(!tone)}>
            {tone ? "暖墨黄" : "演示蓝"} <b />
          </button>
        </header>
      )}
      <div className="viewport" ref={view}>
        <div className="canvas" style={{ transform: `scale(${size / 960})` }}>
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
          <input
            type="range"
            aria-label="视频帧"
            max={959}
            value={frame}
            onChange={(e) => go(+e.target.value)}
            style={{
              background: `linear-gradient(90deg,#332f24 ${(frame / 959) * 100}%,#dedad1 0)`,
            }}
          />
          <div className="buttons">
            <button aria-label="上一帧" onClick={() => go(frame - 1)} disabled={!frame}>
              −1
            </button>
            <button className="start" onClick={toggle}>
              {playing ? "Ⅱ 暂停" : frame === 959 ? "↺ 重播" : "▶ 播放"}
            </button>
            <button aria-label="下一帧" onClick={() => go(frame + 1)} disabled={frame === 959}>
              +1
            </button>
            <code>
              {toTime(frame)} <span> / 00:32:00</span>
            </code>
            <select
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
            <button onClick={() => go(0)}>重置</button>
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
              : "点击任一控件试用，拖动时间轴或用 ±1 查看单帧。"}
            <span>本地模拟 · 无声 · 30 fps</span>
          </p>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
