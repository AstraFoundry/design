import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  DateStrip,
  DotMatrixChart,
  Meter,
  MiniBarChart,
  Progress,
  Segmented,
  Slider,
  Sparkline,
  Waveform,
  formatCountdown,
} from "@astrafoundry/design/ui";
import { attachments, pictures, portraits } from "./photos";
import { clamp, windowed, ramp } from "./timeline";

const round = Math.round;
const positions = [
  [27, 63, 186, 206],
  [261, 79, 198, 143],
  [261, 265, 198, 58],
  [27, 305, 186, 42],
  [27, 382, 186, 82],
  [27, 485, 186, 50],
  [27, 563, 186, 91],
  [261, 383, 198, 133],
  [302, 529, 115, 29],
  [293, 578, 134, 40],
  [502, 83, 196, 66],
  [502, 186, 196, 116],
  [744, 63, 192, 134],
  [744, 223, 192, 54],
  [744, 303, 192, 39],
  [502, 376, 196, 87],
  [502, 488, 196, 90],
  [528, 597, 145, 78],
  [744, 378, 192, 144],
  [760, 540, 160, 38],
  [764, 621, 152, 39],
];
const names = [
  "路线导航",
  "营收点阵",
  "语音波形",
  "分段切换",
  "容量圆环",
  "页码",
  "图片附件",
  "温控旋钮",
  "倒计时",
  "语音房间",
  "日期条",
  "快捷设置",
  "用户趋势",
  "航程",
  "文字格式",
  "心率",
  "上传",
  "照片堆叠",
  "每周专注",
  "投篮",
  "问候",
];
function Block({
  id,
  children,
  cls = "",
  style,
}: {
  id: number;
  children: ReactNode;
  cls?: string;
  style?: CSSProperties;
}) {
  const [left, top, width, height] = positions[id - 1];
  return (
    <section
      data-id={id}
      aria-label={names[id - 1]}
      className={"tile " + cls}
      style={{ left, top, width, height, ...style }}
    >
      {children}
    </section>
  );
}
const paths = {
  play: "M8 5 20 12 8 19Z",
  pause: "M9 5v14M15 5v14",
  check: "m5 12 5 5 10-11",
  wifi: "M2 9q10-9 20 0 M5 12q7-6 14 0 M8 15q4-3 8 0 M12 18v1",
  bt: "m5 6 13 12-6 4V2l6 4L5 18",
  air: "m2 10 20 1v2L2 14l1-2zM9 11 6 4h2l6 7v2l-6 7H6l3-7z",
  moon: "M11 3a9 9 0 1 0 10 11A9 9 0 0 1 11 3Z",
  volume: "M2 9h4l5-5v16l-5-5H2z M15 8q4 4 0 8 M18 5q7 7 0 14",
  sun: "M18 12a6 6 0 1 0-12 0 6 6 0 0 0 12 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2",
  heart: "M12 21 3 10C-1 2 8 0 12 6c4-6 13-4 9 4Z",
  upload: "M12 16V3m-6 6 6-6 6 6M3 14v7h18v-7",
  left: "M4 5h16M4 10h10M4 15h16M4 20h10",
  middle: "M4 5h16M7 10h10M4 15h16M7 20h10",
  right: "M4 5h16M10 10h10M4 15h16M10 20h10",
  bars: "M3 9v6M7 5v14M11 7v10M15 4v16M19 8v8",
  down: "m7 10 5 5 5-5",
  next: "m9 6 6 6-6 6",
  prev: "m15 6-6 6 6 6",
};
function Icon({ n, size = 16 }: { n: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={n === "pause" ? 3 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={["moon", "air", "play", "volume"].includes(n) ? "currentColor" : "none"}
    >
      <path d={paths[n]} />
    </svg>
  );
}
function useClock(duration: number) {
  const [state, set] = useState<{ base: number; start: number; playing: boolean }>();
  const [at, tick] = useState(0);
  const playing = state?.playing;
  useEffect(() => {
    if (!state || !playing) return;
    let id: number;
    function step() {
      const now = performance.now();
      tick(now);
      if (now < state!.start + 1000 * (duration - state!.base))
        id = requestAnimationFrame(step);
    }
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [duration, state, playing]);
  return {
    now: state
      ? Math.min(duration, state.base + Math.max(0, at - state.start) / 1000)
      : undefined,
    playing,
    go: (base = 0, playing = true) => {
      const start = performance.now();
      tick(start);
      set({ base, start, playing });
    },
  };
}
function Navigation({ t }: { t: number }) {
  const run = useClock(8);
  const time =
    run.now ?? (t > 28 ? 4.65 * (1 - ramp(t, 29.05, 2.22)) : t * (1 - ramp(t, 5.83, 0.98)));
  const turn = ramp(time, 2.03, 2.62);
  const rotate = 31 * ramp(time, 4.28, 1.72);
  const distance = clamp(time / 2.09);
  const speed = round(47 - 21 * ramp(time, 0.08, 3.03) + 17 * ramp(time, 3.25, 2.7));
  // Anchor the marker to the road centerline, then rotate the city about the marker.
  const theta = (turn * Math.PI) / 2,
    px = 112 - 15 * ramp(time, 1.33, 3.16);
  const py = 109 - 41 * ramp(time, 0, 3.42) + 31 * ramp(time, 3.32, 2.68);
  const after = 17 * ramp(time, 4.4, 1.51);
  const shiftX = px - 144 + 32 * Math.cos(theta) - after;
  const shiftY = py - 66 + 32 * Math.sin(theta) - 43 * (1 - distance);
  const remaining = 43 * (1 - distance) + 32 * (Math.PI / 2 - theta) + 240 - after;
  return (
    <Block id={1} cls="nav">
      <button className="map" aria-label="Replay route" onClick={() => run.go()}>
        <svg viewBox="0 0 176 160" width="176" height="160">
          <defs>
            <pattern id="blocks" patternUnits="userSpaceOnUse" width="40" height="40">
              <rect y="3" x="3" width="34" height="34" rx="3" fill="#e7eaeb" />
              <rect y="3" x="3" width="15" height="34" fill="#e4e7e8" />
            </pattern>
          </defs>
          <g transform={`rotate(${-rotate} ${px} ${py}) translate(${shiftX} ${shiftY})`}>
            <rect x="-200" y="-200" width="580" height="580" fill="url(#blocks)" />
            {[-40, 0, 40, 80].map((x) => (
              <text
                key={x}
                x={101 + x}
                y={91}
                fontSize="5"
                fill="#999"
                transform={`rotate(90 ${101 + x} 91)`}
              >
                Pine St.
              </text>
            ))}
            <path
              d="M384 34H144A32 32 0 0 0 112 66V310"
              stroke="white"
              strokeWidth={9}
              fill="none"
            />
            <path
              d="M384 34H144A32 32 0 0 0 112 66V310"
              stroke="#b7d5fb"
              strokeWidth={6}
              fill="none"
            />
            <path
              d="M384 34H144A32 32 0 0 0 112 66V310"
              stroke="var(--accent)"
              strokeWidth={6}
              strokeDasharray={remaining + " 700"}
              fill="none"
            />
          </g>
          <circle cx={px} cy={py} r="14" fill="var(--accent)" opacity=".12" />
          <path
            d="M0 -13 9 10 0 6 -9 10Z"
            fill="var(--accent)"
            stroke="white"
            strokeWidth="1.4"
            transform={`translate(${px} ${py}) rotate(${turn * 90 - rotate})`}
          />
        </svg>
        <span className="directions">
          <span>Destination</span>
          <span>
            {turn > 0.45 ? "Continue" : "Turn right"}
            <br />
            {distance < 1 ? "in " + round(86 * (1 - distance)) + " m" : "on Oak Ave"}
          </span>
          <span>{speed} km/h</span>
        </span>
      </button>
      <div>Smart navigation</div>
      <small>Oak Avenue　·　8 min remaining</small>
    </Block>
  );
}
const monthly = [
  1, 3, 6, 4, 2, 1, 2, 4, 5, 3, 2, 1, 1, 1, 2, 5, 8, 9, 7, 6, 4, 2, 1, 2, 1, 0, 1, 1, 2, 3, 5,
  4, 2,
];
function Revenue({ t }: { t: number }) {
  const [mode, set] = useState<boolean>();
  const k =
    mode !== undefined
      ? +mode
      : windowed(t, 3.57, 6.51, 0.64) + windowed(t, 28.62, 30.53, 0.64);
  const week = [
    8, 9, 8, 6, 4, 3, 2, 1, 1, 1, 2, 3, 6, 8, 9, 8, 5, 3, 2, 2, 2, 2, 3, 3, 4, 6, 8, 9, 8, 6, 5,
    3, 2,
  ];
  const map = monthly.map((n, i) => n * (1 - k) + week[i] * k);
  const weekly = k > 0.19;
  return (
    <Block id={2} cls="pad revenue">
      <div className="between">
        Revenue
        <button onClick={() => set(!weekly)}>
          {" "}
          {weekly ? "Weekly" : "Monthly"} <Icon n="down" size={10} />
        </button>
      </div>
      <strong>+{round(24 + 18 * k)}%</strong>
      <DotMatrixChart
        label="Revenue trend"
        values={map}
        rows={9}
        max={9}
        mutedUntil={16}
        className={weekly ? "accent" : ""}
      />
      <div className="revenue-label">
        <span>{weekly ? "Mon  $560" : "May  $3,250"}</span>
        <span>{weekly ? "Tue  $795" : "Jun  $4,030"}</span>
      </div>
    </Block>
  );
}
const peaks = Array.from(
  { length: 54 },
  (_, i) => 0.2 + 0.78 * Math.abs(Math.sin(i * 1.68) * Math.cos(i * 0.27)),
);
function Voice({ t }: { t: number }) {
  const clock = useClock(6);
  const position =
    clock.now ??
    6 *
      (clamp((t - 4.54) / 2.14) * (1 - ramp(t, 7.15, 1.25)) +
        clamp((t - 28.59) / 1.49) * (1 - ramp(t, 30.55, 1.1)));
  const playing =
    clock.playing !== undefined ? clock.playing && position < 6 : position > 0 && position < 6;
  return (
    <Block id={3} cls="voice">
      <button
        className="black round"
        aria-label={playing ? "Pause voice" : "Play voice"}
        onClick={() => clock.go(position === 6 ? 0 : position, !playing)}
      >
        <Icon n={playing ? "pause" : "play"} />
      </button>
      <div className="grow">
        <div className="between">
          Voice note<small>0:0{Math.ceil(6 - position)}</small>
        </div>
        <Waveform
          label="Playback"
          className="peaks"
          peaks={peaks}
          currentTime={position}
          duration={6}
          onSeek={(s) => clock.go(s, playing)}
        />
      </div>
    </Block>
  );
}
const options = ["Storage", "Files", "Shared"].map((label) => ({ label, value: label }));
function Storage({ t }: { t: number }) {
  const [manual, set] = useState<string>();
  const shift = windowed(t, 5.59, 9.89, 0.45) + windowed(t, 28.61, 30.83, 0.6);
  const which = manual ?? options[round(2 * shift)].value;
  const percent = round(
    manual
      ? ({ Shared: 35, Files: 52, Storage: 72 }[manual] ?? 0)
      : 72 - 37 * (windowed(t, 5.97, 9.93, 0.59) + windowed(t, 28.58, 30.83, 0.68)),
  );
  return (
    <>
      <Block
        id={4}
        cls="storage-switch"
        style={manual ? undefined : ({ "--position": 2 * shift } as CSSProperties)}
      >
        <Segmented
          label="Storage"
          options={options}
          value={which}
          onValueChange={set}
          className="segments"
        />
      </Block>
      <Block id={5} cls={"space " + (percent < 55 ? "shared" : "")}>
        <Meter
          className="ring"
          shape="ring"
          value={percent}
          aria-label="Storage used"
          ringLabel={percent + "%"}
        />
        <div>
          <div>
            {percent < 55
              ? manual === "Files"
                ? "My files"
                : "Shared files"
              : "Cloud storage"}
          </div>
          <small>{percent * 2} of 200 GB</small>
        </div>
      </Block>
    </>
  );
}
function Pages({ t }: { t: number }) {
  const [page, set] = useState<number>();
  const active =
    page ?? 2 + 2 * (windowed(t, 8.03, 10.3, 0.72) + windowed(t, 28.44, 30.52, 0.67));
  const here = round(active);
  return (
    <Block id={6} cls="pages">
      <span className="selected" style={{ left: 3 + 26 * active }} />
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <button
          key={n}
          aria-label={n === 0 ? "Previous" : n === 6 ? "Next" : "Page " + n}
          aria-current={n === here ? "page" : undefined}
          disabled={(n === 0 && here === 1) || (n === 6 && here === 5)}
          onClick={() => set(n === 0 ? here - 1 : n === 6 ? here + 1 : n)}
        >
          {n === 0 ? <Icon size={13} n="prev" /> : n === 6 ? <Icon size={13} n="next" /> : n}
        </button>
      ))}
    </Block>
  );
}
function Files({ t }: { t: number }) {
  const [custom, set] = useState<string>();
  const p = custom ? 1 : windowed(t, 8.81, 14.65, 0.94) + windowed(t, 28.55, 31.32, 0.55);
  return (
    <Block id={7} cls="file-strip">
      {attachments.map((url, i) => (
        <img
          alt=""
          src={i === 3 && custom ? custom : url}
          key={i}
          style={{
            left: 10 + (30 - 9 * p) * i + (i === 3 ? 13 * (1 - p) : 0),
            opacity: i === 3 ? p : 1,
            transform:
              i === 3 ? `rotate(${18 * (1 - p)}deg) scale(${0.06 + 0.94 * p})` : undefined,
          }}
        />
      ))}
      <label title="Add photo">
        <input
          type="file"
          aria-label="Add photo"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => set(String(reader.result));
            reader.readAsDataURL(f);
          }}
        />
        <span>{p > 0.84 ? <Icon n="check" size={11} /> : "+"}</span>
      </label>
    </Block>
  );
}
function Mug({ t }: { t: number }) {
  const [manual, set] = useState<number>();
  const k = windowed(t, 10.04, 12.27, 0.84) + windowed(t, 28.62, 30.5, 0.65);
  const aim = manual ?? round(40 + k * 8);
  const actual =
    manual ??
    round(32 + 16 * (windowed(t, 10.19, 12.28, 0.89) + windowed(t, 28.62, 30.5, 0.62)));
  const angle = 81 - (aim - 40) * 6;
  return (
    <Block id={8} cls="mug pad">
      <div>Studio mug</div>
      <small>
        <Icon n="bt" size={11} /> Connected
      </small>
      <strong>{actual}°C</strong>
      <div className="gauge">
        <svg viewBox="0 0 106 85" width="106" height="85">
          {Array.from({ length: 44 }, (_, i) => (
            <path
              key={i}
              d="M5 83h6"
              stroke="currentColor"
              opacity={i * 3.2 < angle ? 1 : 0.15}
              strokeWidth=".8"
              transform={`rotate(${i * 3.2} 84 83)`}
            />
          ))}
          <circle
            cx="8"
            cy="83"
            r="4"
            stroke="var(--accent)"
            fill="white"
            strokeWidth="2"
            transform={`rotate(${angle} 84 83)`}
          />
        </svg>
        <input
          aria-label="Target temperature"
          type="range"
          min={32}
          max={56}
          value={aim}
          onChange={(e) => set(+e.target.value)}
        />
        <span
          style={{
            top: 75 - 54 * Math.sin((angle * Math.PI) / 180),
            right: 7 + 53 * Math.cos((angle * Math.PI) / 180),
          }}
        >
          {aim}°C
        </span>
      </div>
      <footer>
        <i />
        Battery<span>{47}%</span>
      </footer>
    </Block>
  );
}
function Timer({ t }: { t: number }) {
  const clock = useClock(32);
  const time = clock.now ?? (t >= 31.95 ? 32 : t);
  const digits = formatCountdown(32 - time).split(":");
  return (
    <Block id={9} cls="bare timer">
      <button
        aria-label="Countdown"
        onClick={() => clock.go(time >= 32 ? 0 : time, time >= 32 || !clock.playing)}
      >
        {digits.map((v, i) => (
          <span key={i}>{v}</span>
        ))}
      </button>
    </Block>
  );
}
const people = ["Nia", "Kai", "Elle", "Jax", "Theo", "June", "Milo"];
function Room({ t }: { t: number }) {
  const [open, set] = useState<boolean>();
  const [joined, join] = useState<boolean>();
  const k =
    open !== undefined
      ? +open
      : windowed(t, 11.69, 13.86, 0.42) + windowed(t, 28.84, 30.93, 0.52);
  const connected = joined ?? ((t > 12.75 && t < 13.87) || (t > 29.54 && t < 30.94));
  const active = Math.floor(t * 1.18) % 4;
  // Keep names, speaker markers and thumbnails on one continuous path.
  const heads = people.map((v, i) => {
    const top = i < 4 ? -26 : 16;
    const x0 = i < 4 ? 6 + 22 * i : 70;
    const x1 = 13 + (i % 4) * 48;
    return (
      <span
        key={v}
        className={"person " + (i === active ? "speaking" : "")}
        style={{
          left: x0 + (x1 - x0) * k,
          top: 6 + (57 + top - 6) * k,
          opacity: i < 4 ? 1 : k,
        }}
      >
        <img src={portraits[i]} alt={v} />
        {active === i && (
          <b>
            <Icon n="bars" size={10} />
          </b>
        )}
        {k > 0 && <small style={{ opacity: ramp(k, 0.63, 0.36) }}>{v}</small>}
      </span>
    );
  });
  return (
    <Block
      id={10}
      cls="room"
      style={{
        left: 293 - 32 * k,
        top: 578 - 57 * k,
        width: 134 + 64 * k,
        height: 40 + 113 * k,
        borderRadius: 22 - 7 * k,
      }}
    >
      {heads}
      {k > 0 && (
        <div
          className="expanded"
          style={{ opacity: ramp(k, 0.36, 0.56), pointerEvents: k < 0.5 ? "none" : "auto" }}
        >
          <div>
            After hours
            <button aria-label="Close" onClick={() => set(false)}>
              ×
            </button>
          </div>
          <button className="black" onClick={() => join(!connected)}>
            {connected ? "✓ Connected" : "Join room"}
          </button>
          <small>Join with your mic muted</small>
        </div>
      )}
      {k < 0.5 && (
        <button
          aria-label="Show all participants"
          className="collapsed"
          style={{ opacity: 1 - 2 * k }}
          onClick={() => {
            join(false);
            set(true);
          }}
        >
          <span>
            +3 <Icon n="down" size={8} />
          </span>
        </button>
      )}
    </Block>
  );
}
function Dates({ t }: { t: number }) {
  const [value, set] = useState<Date>();
  const [month, change] = useState(5);
  const day =
    value ??
    new Date(2025, month, (t > 16.55 && t < 21.12) || (t > 28.99 && t < 31.02) ? 8 : 6);
  return (
    <Block id={11} cls="dates">
      <button
        onClick={() => {
          change((month + 1) % 12);
          set(undefined);
        }}
      >
        {new Date(2025, month, 1).toLocaleString("en-US", { month: "long" })}{" "}
        <Icon n="down" size={9} />
      </button>
      <DateStrip
        label="Date"
        start={new Date(2025, month, 5)}
        count={4}
        locale="en-US"
        value={day}
        onValueChange={set}
      />
    </Block>
  );
}
function Controls({ t }: { t: number }) {
  const [values, set] = useState<Record<string, number>>({});
  const toggle = (name: string, n: number) => set({ ...values, [name]: n });
  const level = windowed(t, 17.81, 21.47, 0.59) + windowed(t, 28.7, 31.14, 0.46);
  const options = ["wifi", "bt", "air", "moon"] as const;
  return (
    <Block id={12} cls="controls">
      <div>
        {options.map((name, i) => {
          const on =
            values[name] ??
            +(i < 2 || (i === 3 && ((t > 17.44 && t < 21.9) || (t > 29 && t < 31.1))));
          return (
            <button
              key={name}
              aria-label={["Wi-Fi", "Bluetooth", "Airplane mode", "Do not disturb"][i]}
              aria-pressed={!!on}
              className={"round " + (on ? "black" : "")}
              onClick={() => toggle(name, +!on)}
            >
              <Icon n={name} size={18} />
            </button>
          );
        })}
      </div>
      {(["volume", "sun"] as const).map((name, i) => (
        <Slider
          className="level"
          key={name}
          orientation="vertical"
          aria-label={i ? "Brightness" : "Volume"}
          value={values[name] ?? (i ? 67 : 45 + 43 * level)}
          onValueChange={(v) => toggle(name, Number(v))}
          icon={<Icon n={name} />}
        />
      ))}
    </Block>
  );
}
const ranges = ["7d", "14d", "30d"].map((label) => ({ label, value: label }));
const trend = [
  4, 3, 11, 12, 9, 10, 7, 6, 15, 17, 13, 15, 10, 12, 20, 19, 17, 18, 14, 16, 24, 20, 19, 21, 17,
  21, 27, 24, 25, 22,
];
function Trends({ t }: { t: number }) {
  const [mode, set] = useState<string>();
  const k = mode
    ? ranges.findIndex((x) => x.label === mode) / 2
    : windowed(t, 19.03, 21.82, 0.92) + windowed(t, 28.88, 30.85, 0.74);
  const users = round(1240 + 1640 * k);
  const values = trend.flatMap((a, i) =>
    Array.from({ length: 6 }, (_, j) => {
      const x = j / 6;
      return (
        a +
        ((trend[i + 1] ?? a) - a) * (0.5 - Math.cos(x * Math.PI) * 0.5) +
        Math.sin(i + x) * k * 3
      );
    }),
  );
  return (
    <Block
      id={13}
      cls="pad trend"
      style={mode ? undefined : ({ "--position": 2 * k } as CSSProperties)}
    >
      <div>Active users</div>
      <div className="between">
        <strong>{users.toLocaleString("en-US")}</strong>+{(12.5 + 9 * k).toFixed(1)}%
      </div>
      <Sparkline
        className={k > 0.2 ? "accent" : ""}
        label={users + " users"}
        area
        endPoint
        values={values}
      />
      <Segmented
        className="segments"
        label="Period"
        options={ranges}
        value={mode ?? (k > 0.05 ? "30d" : "7d")}
        onValueChange={set}
      />
    </Block>
  );
}
function Flight({ t }: { t: number }) {
  const [p, set] = useState<number>();
  const v =
    p ??
    (t < 16
      ? ramp(t, 0.2, 8.1)
      : ramp(t, 15.94, 8.17) + ramp(t, 27.53, 3.96) - ramp(t, 27.2, 0.4));
  const left = round((1 - v) * 135);
  return (
    <Block id={14} cls="flight">
      <div>
        LHR<small>London</small>
      </div>
      <button aria-label="Flight progress" onClick={() => set(v >= 0.99 ? 0 : 1)}>
        <small>{left ? left + " min left" : "Landed"}</small>
        <span className="runway">
          <i style={{ width: v * 100 + "%" }} />
          {v > 0.002 && <Icon n="air" size={17} />}
        </span>
      </button>
      <div>
        OPO<small>Porto</small>
      </div>
    </Block>
  );
}
function Tools({ t }: { t: number }) {
  const [flags, set] = useState<Record<string, boolean>>({});
  const [align, choose] = useState<string>();
  return (
    <Block id={15} cls="tools">
      <select aria-label="Font size" defaultValue="14">
        <option value="12">12px</option>
        <option value="14">14px</option>
        <option value="18">18px</option>
      </select>
      <Icon n="down" size={9} />
      {["B", "I", "U"].map((name, i) => {
        const on =
          flags[name] ??
          (i === 0
            ? !((t >= 20.32 && t < 21.05) || (t >= 29.09 && t < 31.05))
            : i === 1 && ((t >= 20.32 && t < 21.05) || (t >= 29.09 && t < 31.05)));
        return (
          <button
            key={name}
            className={on ? "black" : ""}
            aria-pressed={on}
            aria-label={["Bold", "Italic", "Underline"][i]}
            onClick={() => set({ ...flags, [name]: !on })}
          >
            {name}
          </button>
        );
      })}
      {(["left", "middle", "right"] as const).map((name) => (
        <button
          key={name}
          aria-label={name}
          aria-pressed={align === name}
          className={align === name ? "black" : ""}
          onClick={() => choose(name)}
        >
          <Icon n={name} size={15} />
        </button>
      ))}
    </Block>
  );
}
function Heart({ t }: { t: number }) {
  const [frozen, freeze] = useState<number>();
  const at = frozen ?? t;
  const k = windowed(at, 22.8, 25.1, 0.72) + windowed(at, 28.74, 30.71, 0.41);
  const values = Array.from({ length: 145 }, (_, i) => {
    const s = (i + at * 64 + 4) % 68;
    const l = (n: number, w: number) => Math.exp(-((s - n) ** 2) / (w * w));
    return (
      0.19 * l(21, 2.4) -
      0.06 * l(27, 3) +
      l(35, 1.7) -
      0.69 * l(39, 2.5) +
      0.04 * Math.sin(s / 4)
    );
  });
  return (
    <Block id={16} cls={"pad heart " + (k > 0.2 ? "live" : "")}>
      <button className="between" onClick={() => freeze(frozen === undefined ? t : undefined)}>
        <Icon n="heart" size={15} />
        Heart rate <small>{frozen === undefined ? "Live" : "Paused"}</small>
      </button>
      <div className="between">
        <strong>{round(70 + k * 10)}</strong> bpm
        <Sparkline
          className={k > 0.2 ? "accent" : ""}
          label="Heart rate"
          values={values}
          domain={[-1.35, 1.35]}
          endPoint
        />
      </div>
    </Block>
  );
}
function Upload({ t }: { t: number }) {
  const clock = useClock(1);
  const frac = clock.now ?? windowed(t, 23.7, 27.63, 1.11) + windowed(t, 28.67, 30.73, 0.59);
  const done = frac >= 1;
  const paused = clock.playing === false;
  const percent = round(64 + 36 * frac);
  return (
    <Block id={17} cls="upload pad">
      <div>
        <Icon n="upload" size={15} />{" "}
        {done ? "Uploading files" : paused ? "Paused" : "Uploading files"}{" "}
        <span>{percent}%</span>
      </div>
      <div>
        <Progress
          className={"progress " + (done ? "accent" : "")}
          aria-label="Files uploaded"
          value={percent}
        />
        <button
          className="round"
          aria-label={done ? "Restart upload" : paused ? "Resume upload" : "Pause upload"}
          onClick={() => clock.go(done ? 0 : frac, done || paused)}
        >
          <Icon n={done ? "check" : paused ? "play" : "pause"} size={12} />
        </button>
      </div>
      <small>{round(16 + 9 * frac)} of 25 files</small>
    </Block>
  );
}
function Photos({ t }: { t: number }) {
  const [index, set] = useState<number>();
  const p =
    index === undefined ? windowed(t, 24.24, 28.13, 0.65) + windowed(t, 28.67, 31.26, 0.55) : 1;
  const spread =
    index === undefined
      ? 1 - windowed(t, 23.51, 28.36, 0.72) - windowed(t, 28.63, 31.33, 0.5)
      : 0.35;
  const current = index ?? (p > 0.5 ? 3 : 2);
  return (
    <Block id={18} cls="bare photos">
      <button aria-label="Next photo" onClick={() => set((current + 1) % 4)}>
        {pictures.map((src, i) => {
          const url = index === undefined ? src : pictures[(index + i + 1) % 4];
          const x = 22 + i * 13 + spread * (18 * i - 19) + (i === 3 ? (1 - p) * 32 : 0);
          return (
            <img
              key={i}
              src={url}
              alt=""
              style={{
                left: x,
                top: i === 1 ? -3 : 1,
                opacity: i === 3 ? p : 1,
                transform: `rotate(${(i - 1) * 6 + spread * (i - 1) * 6 + (i === 3 ? 14 * (1 - p) : 0)}deg)`,
              }}
            />
          );
        })}
      </button>
    </Block>
  );
}
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function Weekly({ t }: { t: number }) {
  const [index, set] = useState<number>();
  const active = index ?? ((t > 24.63 && t < 28.23) || (t > 29.05 && t < 31.18) ? 4 : 3);
  const minutes = [146, 180, 216, 134, 190, 146, 112];
  const time = (n: number) => Math.floor(n / 60) + "h " + (n % 60) + "m";
  return (
    <Block id={19} cls="pad week">
      <div>Weekly focus</div>
      <strong>
        {index === undefined && active === 3
          ? "18h 20m"
          : days[active] + " · " + time(minutes[active])}
      </strong>
      <MiniBarChart
        className="weekly-bars"
        label="Weekly activity"
        selected={active}
        onSelect={set}
        items={days.map((label, i) => ({
          label,
          caption: label[0],
          value:
            active === 4
              ? [148, 175, 216, 80, 210, 145, 86][i]
              : [146, 180, 216, 134, 88, 146, 112][i],
          valueText: time(minutes[i]),
        }))}
      />
    </Block>
  );
}
function Shoot({ t }: { t: number }) {
  const clock = useClock(3.12);
  const elapsed = clock.now ?? (t > 28.65 ? t - 29.39 : t - 25.55);
  const k = windowed(elapsed, 0, 2.55, 0.31);
  const flight = ramp(elapsed, 0.3, 0.99);
  const burst = ramp(elapsed, 1.12, 0.8);
  return (
    <Block id={20} cls="shoot bare">
      <button onClick={() => clock.go()} className="round">
        <span className="court" style={{ opacity: k }}>
          <i />
          <b />
          <em />
        </span>
        <span>{k < 0.5 ? "Shoot a three" : flight < 0.93 ? "Deep three" : "Swish! +3"}</span>
        <svg
          width={15}
          height={15}
          viewBox="-8 -8 16 16"
          style={{
            opacity: k,
            left: 9 + 122 * flight,
            top: 11 - 27 * Math.sin(flight * Math.PI) + 9 * flight,
            transform: `rotate(${flight * 470}deg)`,
          }}
        >
          <circle r={7} fill="#d94e14" stroke="#111" />
          <path d="M-7 0H7M0 -7V7M-4 -6q6 6 0 12M4 -6q-6 6 0 12" stroke="#151515" fill="none" />
        </svg>
        {burst > 0 &&
          burst < 1 &&
          Array.from({ length: 26 }, (_, i) => (
            <i
              key={i}
              className="confetti"
              style={{
                background: ["#426fff", "#ffc824", "#ff7740"][i % 3],
                opacity: 1 - burst,
                left: 135 + Math.cos(i * 7) * burst * 55,
                top: 17 + Math.sin(i * 7) * 42 * burst + burst * burst * 46,
                transform: `rotate(${i * 62 + burst * 160}deg)`,
              }}
            />
          ))}
      </button>
    </Block>
  );
}
function Eyes({ t }: { t: number }) {
  const [hello, set] = useState<boolean>();
  const [look, move] = useState<number[]>();
  const said = hello ?? ((t > 26.98 && t < 28.8) || (t > 29.55 && t < 31.32));
  const eyes = look ?? [4 * Math.sin(2 * t), 4 * Math.cos(1.5 * t)];
  const blink = [23.4, 27.33, 31].some((v) => Math.abs(t - v) < 0.115);
  return (
    <Block id={21} cls="bare eyes">
      <button
        className="round black"
        onClick={() => set(!said)}
        onPointerLeave={() => move(undefined)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          move([
            (10 * (e.clientX - r.left)) / r.width - 6,
            (8 * (e.clientY - r.top)) / r.height - 4,
          ]);
        }}
      >
        <span>{said ? "Hello there!" : "Say hello"}</span>
        {[1, 2].map((i) => (
          <i key={i} style={{ transform: `scaleY(${blink ? 0.16 : 1})` }}>
            <b style={{ transform: `translate(${eyes[0]}px,${eyes[1]}px)` }} />
          </i>
        ))}
      </button>
    </Block>
  );
}

const taps = [
  [3.48, 429, 97],
  [4.66, 287, 294],
  [5.72, 176, 325],
  [8.23, 146, 510],
  [8.81, 186, 606],
  [10.08, 418, 405],
  [11.84, 405, 599],
  [12.7, 361, 651],
  [16.55, 676, 116],
  [17.39, 576, 268],
  [18.03, 630, 246],
  [19.04, 893, 178],
  [20.32, 828, 322],
  [23.02, 523, 394],
  [24.46, 863, 464],
  [25.55, 839, 558],
  [26.88, 819, 643],
];
function Pointer({ t }: { t: number }) {
  const spot = taps.find(([s]) => t > s - 0.32 && t < s + 0.36);
  if (!spot) return null;
  const [s, x, y] = spot,
    delta = t - s;
  const opacity = windowed(t, s - 0.32, s + 0.13, 0.2);
  return (
    <span
      className="tap"
      style={{
        opacity,
        left: x - 5 + 12 * ramp(-delta, 0.02, 0.32),
        top: y - 5 + 6 * ramp(-delta, 0.02, 0.32),
        transform: `scale(${0.7 + 0.6 * clamp(Math.abs(delta) / 0.15)})`,
      }}
    />
  );
}
export function Widgets({ t }: { t: number }) {
  return (
    <>
      <Navigation t={t} />
      <Revenue t={t} />
      <Voice t={t} />
      <Storage t={t} />
      <Pages t={t} />
      <Files t={t} />
      <Mug t={t} />
      <Timer t={t} />
      <Room t={t} />
      <Dates t={t} />
      <Controls t={t} />
      <Trends t={t} />
      <Flight t={t} />
      <Tools t={t} />
      <Heart t={t} />
      <Upload t={t} />
      <Photos t={t} />
      <Weekly t={t} />
      <Shoot t={t} />
      <Eyes t={t} />
      <Pointer t={t} />
    </>
  );
}
