"use client";

import { ArrowRight } from "@astrafoundry/design/icons/arrow-right";
import { Bell } from "@astrafoundry/design/icons/bell";
import { Check } from "@astrafoundry/design/icons/check";
import { Copy } from "@astrafoundry/design/icons/copy";
import { Download } from "@astrafoundry/design/icons/download";
import { Globe } from "@astrafoundry/design/icons/globe";
import { Layers } from "@astrafoundry/design/icons/layers";
import { Link as LinkIcon } from "@astrafoundry/design/icons/link";
import { Lock } from "@astrafoundry/design/icons/lock";
import { Moon } from "@astrafoundry/design/icons/moon";
import { Search } from "@astrafoundry/design/icons/search";
import { Send } from "@astrafoundry/design/icons/send";
import { Sparkles } from "@astrafoundry/design/icons/sparkles";
import type { SunbeamIcon } from "@astrafoundry/design/icons/runtime";
import {
  Badge,
  Button,
  Kbd,
  Panel,
  Progress,
  Segmented,
  Separator,
  Slider,
  StatusDot,
  Switch,
  cn,
  useReducedMotion,
} from "@astrafoundry/design";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { DocsLang } from "@/lib/lang";

const SCENE_COUNT = 5;
const SCENE_DURATION_MS = 3400;
const CAMERA_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Channel = "preview" | "staging" | "production";
type MaterialDemo = "flat" | "raised";

interface CameraState {
  x: number;
  y: number;
  scale: number;
}

interface CursorState {
  x: number;
  y: number;
  visible: boolean;
  clicking: boolean;
  instant?: boolean;
}

interface RippleState {
  id: number;
  x: number;
  y: number;
}

interface StepDef {
  at: number;
  run: () => void;
}

const ICON_TILES: readonly { id: string; Icon: SunbeamIcon }[] = [
  { id: "bell", Icon: Bell },
  { id: "globe", Icon: Globe },
  { id: "search", Icon: Search },
  { id: "link", Icon: LinkIcon },
  { id: "sparkles", Icon: Sparkles },
  { id: "layers", Icon: Layers },
  { id: "download", Icon: Download },
  { id: "lock", Icon: Lock },
];

const COPY = {
  zh: {
    sceneLabels: ["控件", "指令", "图标", "按钮", "材质"],
    controls: {
      channelLabel: "部署环境",
      preview: "预览",
      staging: "预发",
      production: "生产",
      autoRollback: "异常回滚",
      liveLogs: "实时日志",
      rollout: "发布比例",
    },
    command: {
      placeholder: "搜索组件或操作…",
      typed: "sun",
      rows: [
        { label: "发布组件", meta: "sunbeam release", tone: "success" as const, Icon: Send },
        { label: "查看图标", meta: "sunbeam icons", tone: "info" as const, Icon: Sparkles },
        { label: "切换主题", meta: "sunbeam theme", tone: "neutral" as const, Icon: Moon },
      ],
    },
    icons: {
      weight: "线宽",
    },
    buttons: {
      ready: "已就绪",
      syncing: "同步中",
      copy: "复制",
      copied: "已复制",
      export: "导出",
    },
    material: {
      label: "表面材质",
      flat: "平面",
      raised: "浮起",
      refTitle: "平面",
      liveTitle: "浮起",
      sampleAction: "操作",
      switchLabel: "光影",
    },
    jumpToScene: "切换到第 {n} 幕",
    showcaseLabel: "Sunbeam 组件与图标演示",
  },
  en: {
    sceneLabels: ["Controls", "Command", "Icons", "Buttons", "Material"],
    controls: {
      channelLabel: "Environment",
      preview: "Preview",
      staging: "Staging",
      production: "Live",
      autoRollback: "Auto rollback",
      liveLogs: "Live logs",
      rollout: "Rollout",
    },
    command: {
      placeholder: "Search actions…",
      typed: "sun",
      rows: [
        { label: "Publish release", meta: "sunbeam release", tone: "success" as const, Icon: Send },
        { label: "Browse icons", meta: "sunbeam icons", tone: "info" as const, Icon: Sparkles },
        { label: "Toggle theme", meta: "sunbeam theme", tone: "neutral" as const, Icon: Moon },
      ],
    },
    icons: {
      weight: "Weight",
    },
    buttons: {
      ready: "Ready",
      syncing: "Syncing",
      copy: "Copy",
      copied: "Copied",
      export: "Export",
    },
    material: {
      label: "Surface material",
      flat: "Flat",
      raised: "Raised",
      refTitle: "Flat",
      liveTitle: "Raised",
      sampleAction: "Action",
      switchLabel: "Depth",
    },
    jumpToScene: "Jump to scene {n}",
    showcaseLabel: "Sunbeam component and icon showcase",
  },
} as const;

const REEL_STYLES = `
@keyframes hero-reel-progress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes hero-reel-ripple {
  0% { transform: translate(-50%, -50%) scale(0.35); opacity: 0.72; }
  100% { transform: translate(-50%, -50%) scale(2.25); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .hero-reel-anim {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;

function getLocalRect(el: HTMLElement | null, root: HTMLElement | null) {
  if (!el || !root) return null;
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return {
    left,
    top,
    width: el.offsetWidth,
    height: el.offsetHeight,
    cx: left + el.offsetWidth / 2,
    cy: top + el.offsetHeight / 2,
  };
}

function getZoomScaleFactor(width: number) {
  if (width < 430) return 0.42;
  if (width < 560) return 0.72;
  return 1;
}

function computeCamera(
  target: { cx: number; cy: number } | null,
  root: HTMLElement | null,
  rawZoom: number,
  pull = 0.36,
): CameraState {
  if (!target || !root || rawZoom <= 1) {
    return { x: 0, y: 0, scale: 1 };
  }
  const w = root.offsetWidth;
  const h = root.offsetHeight;
  if (w === 0 || h === 0) return { x: 0, y: 0, scale: 1 };
  const cappedZoom = Math.min(rawZoom, 1.16);
  const scale = 1 + (cappedZoom - 1) * getZoomScaleFactor(w);
  const dx = target.cx - w / 2;
  const dy = target.cy - h / 2;
  const maxTx = Math.min(28, ((scale - 1) * w) / 2);
  const maxTy = Math.min(18, ((scale - 1) * h) / 2);
  const tx = Math.max(-maxTx, Math.min(maxTx, -dx * scale * pull));
  const ty = Math.max(-maxTy, Math.min(maxTy, -dy * scale * pull));
  return { x: tx, y: ty, scale };
}

function findSegmentButton(container: HTMLElement | null, index: number): HTMLElement | null {
  if (!container) return null;
  const buttons = container.querySelectorAll<HTMLElement>('[role="radio"]');
  return buttons[index] ?? null;
}

function CursorArrow({ clicking }: { clicking: boolean }) {
  return (
    <svg
      width="22"
      height="24"
      viewBox="0 0 22 24"
      fill="none"
      aria-hidden="true"
      className="block drop-shadow-[0_3px_8px_rgb(0_0_0/0.28)] transition-transform duration-150 ease-out"
      style={{
        transformOrigin: "4px 3px",
        transform: `translate(-4px, -3px) scale(${clicking ? 0.84 : 1})`,
      }}
    >
      <path
        d="M4.2 2.4L17.9 12.1L11.5 13.0L14.5 19.6L11.7 20.9L8.7 14.3L4.2 18.8V2.4Z"
        fill="#151311"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Apple-Event / Screen-Studio-style looping showcase reel built entirely with
 * native `@astrafoundry/design` components and animated Sunbeam icons.
 */
export function HeroReel({ lang }: { lang: DocsLang }) {
  const t = COPY[lang];
  const reduced = useReducedMotion();

  const [scene, setScene] = useState(0);
  const [sceneRunId, setSceneRunId] = useState(0);
  const [paused, setPaused] = useState(false);

  const [camera, setCamera] = useState<CameraState>({ x: 0, y: 0, scale: 1 });
  const [cursor, setCursor] = useState<CursorState>({
    x: 180,
    y: 180,
    visible: false,
    clicking: false,
  });
  const [ripple, setRipple] = useState<RippleState | null>(null);

  // Scene 0: Controls
  const [channel, setChannel] = useState<Channel>("preview");
  const [autoRollback, setAutoRollback] = useState(false);
  const [liveLogs, setLiveLogs] = useState(true);
  const [rollout, setRollout] = useState(38);

  // Scene 1: Command
  const [kbdPressed, setKbdPressed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [typedQuery, setTypedQuery] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [enterPressed, setEnterPressed] = useState(false);

  // Scene 2: Animated Icons
  const [activeIconSet, setActiveIconSet] = useState<number[]>([]);
  const [iconWaveKey, setIconWaveKey] = useState(0);
  const [heroStroke, setHeroStroke] = useState(1.25);
  const [hoveredIconIdx, setHoveredIconIdx] = useState<number | null>(null);

  // Scene 3: Buttons & Optical Craft
  const [copied, setCopied] = useState(false);
  const [secondaryHover, setSecondaryHover] = useState(false);

  // Scene 4: Material Morph
  const [demoMaterial, setDemoMaterial] = useState<MaterialDemo>("flat");
  const [materialSwitch, setMaterialSwitch] = useState(false);

  // DOM refs for exact layout coordinate measurement inside camera rig
  const stageRef = useRef<HTMLDivElement>(null);
  const controlsSegRef = useRef<HTMLDivElement>(null);
  const controlsSwitchRef = useRef<HTMLDivElement>(null);
  const controlsSliderRef = useRef<HTMLDivElement>(null);
  const commandRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconTileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyBtnRef = useRef<HTMLDivElement>(null);
  const exportBtnRef = useRef<HTMLDivElement>(null);
  const materialSegRef = useRef<HTMLDivElement>(null);
  const materialSwitchRef = useRef<HTMLDivElement>(null);

  // Pause-safe timeline tracking refs
  const timersRef = useRef<number[]>([]);
  const dragRafRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);
  const elapsedRef = useRef(0);
  const segmentStartRef = useRef(0);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    if (dragRafRef.current !== null) {
      window.cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
  }, []);

  const triggerClick = useCallback((pos: { x: number; y: number } | null) => {
    if (!pos) return;
    setCursor((prev) => ({ ...prev, x: pos.x, y: pos.y, visible: true, clicking: true }));
    rippleIdRef.current += 1;
    setRipple({ id: rippleIdRef.current, x: pos.x, y: pos.y });
    const releaseId = window.setTimeout(() => {
      setCursor((prev) => ({ ...prev, clicking: false }));
    }, 170);
    timersRef.current.push(releaseId);
  }, []);

  const moveToElement = useCallback(
    (
      el: HTMLElement | null,
      rawZoom: number,
      opts?: { pull?: number; instant?: boolean; offsetX?: number; offsetY?: number },
    ) => {
      const root = stageRef.current;
      const rect = getLocalRect(el, root);
      if (!rect) return null;
      const target = {
        cx: rect.cx + (opts?.offsetX ?? 0),
        cy: rect.cy + (opts?.offsetY ?? 0),
      };
      setCursor({
        x: target.cx,
        y: target.cy,
        visible: true,
        clicking: false,
        instant: opts?.instant,
      });
      setCamera(computeCamera(target, root, rawZoom, opts?.pull ?? 0.36));
      return { x: target.cx, y: target.cy };
    },
    [],
  );

  const moveToSliderRatio = useCallback(
    (ratio: number, rawZoom: number, opts?: { instant?: boolean }) => {
      const root = stageRef.current;
      const rect = getLocalRect(controlsSliderRef.current, root);
      if (!rect) return null;
      const clamped = Math.max(0.06, Math.min(0.94, ratio));
      const target = { cx: rect.left + rect.width * clamped, cy: rect.cy };
      setCursor({
        x: target.cx,
        y: target.cy,
        visible: true,
        clicking: false,
        instant: opts?.instant,
      });
      setCamera(computeCamera(target, root, rawZoom, 0.28));
      return { x: target.cx, y: target.cy };
    },
    [],
  );

  // Reset visual state cleanly whenever a scene starts
  const resetSceneState = useCallback((idx: number) => {
    setCamera({ x: 0, y: 0, scale: 1 });
    setCursor((prev) => ({ ...prev, visible: false, clicking: false, instant: false }));
    setRipple(null);

    if (idx === 0) {
      setChannel("preview");
      setAutoRollback(false);
      setLiveLogs(true);
      setRollout(38);
    } else if (idx === 1) {
      setKbdPressed(false);
      setPaletteOpen(false);
      setTypedQuery("");
      setCommandIdx(0);
      setEnterPressed(false);
    } else if (idx === 2) {
      setActiveIconSet([]);
      setIconWaveKey((k) => k + 1);
      setHeroStroke(1.25);
      setHoveredIconIdx(null);
    } else if (idx === 3) {
      setCopied(false);
      setSecondaryHover(false);
    } else if (idx === 4) {
      setDemoMaterial("flat");
      setMaterialSwitch(false);
    }
  }, []);

  // Jump cleanly to any scene via the progress segments
  const jumpToScene = useCallback(
    (next: number) => {
      clearTimers();
      segmentStartRef.current = 0;
      elapsedRef.current = 0;
      resetSceneState(next);
      setScene(next);
      setSceneRunId((r) => r + 1);
    },
    [clearTimers, resetSceneState],
  );

  // Reduced motion: hold calmly on Scene 0 with no zoom, cursor, or auto-advance
  useLayoutEffect(() => {
    if (!reduced) return;
    clearTimers();
    setScene(0);
    setChannel("staging");
    setAutoRollback(true);
    setLiveLogs(true);
    setRollout(64);
    setCamera({ x: 0, y: 0, scale: 1 });
    setCursor((prev) => ({ ...prev, visible: false, clicking: false }));
    setRipple(null);
  }, [reduced, clearTimers]);

  // Choreography scheduler (pause-safe on pointer hover)
  useEffect(() => {
    if (reduced || paused) return;

    const alreadyElapsed = elapsedRef.current;
    segmentStartRef.current = performance.now();

    let steps: StepDef[] = [];

    if (scene === 0) {
      const targetStaging = () => findSegmentButton(controlsSegRef.current, 1);
      const targetLive = () => findSegmentButton(controlsSegRef.current, 2);
      const startSliderDrag = (fromVal: number, toVal: number, durationMs: number, initialOffsetMs = 0) => {
        if (dragRafRef.current !== null) window.cancelAnimationFrame(dragRafRef.current);
        const t0 = performance.now() - initialOffsetMs;
        const tick = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - t0) / durationMs));
          const eased = 1 - (1 - p) ** 3;
          const v = Math.round(fromVal + (toVal - fromVal) * eased);
          setRollout(v);
          moveToSliderRatio(v / 100, 1.14, { instant: true });
          if (p < 1) {
            dragRafRef.current = window.requestAnimationFrame(tick);
          } else {
            dragRafRef.current = null;
          }
        };
        dragRafRef.current = window.requestAnimationFrame(tick);
      };

      if (alreadyElapsed > 2480 && alreadyElapsed < 3000) {
        startSliderDrag(38, 76, 520, alreadyElapsed - 2480);
      }

      steps = [
        {
          at: 260,
          run: () => {
            moveToElement(targetStaging(), 1.15);
          },
        },
        {
          at: 760,
          run: () => {
            const p = moveToElement(targetStaging(), 1.15);
            triggerClick(p);
            setChannel("staging");
          },
        },
        {
          at: 1120,
          run: () => {
            moveToElement(targetLive(), 1.16);
          },
        },
        {
          at: 1450,
          run: () => {
            const p = moveToElement(targetLive(), 1.16);
            triggerClick(p);
            setChannel("production");
          },
        },
        {
          at: 1760,
          run: () => {
            moveToElement(controlsSwitchRef.current, 1.14);
          },
        },
        {
          at: 2050,
          run: () => {
            const p = moveToElement(controlsSwitchRef.current, 1.14);
            triggerClick(p);
            setAutoRollback(true);
          },
        },
        {
          at: 2260,
          run: () => {
            moveToSliderRatio(0.38, 1.14);
          },
        },
        {
          at: 2480,
          run: () => {
            startSliderDrag(38, 76, 520);
          },
        },
        {
          at: 3080,
          run: () => {
            setCamera({ x: 0, y: 0, scale: 1 });
            setCursor((prev) => ({ ...prev, visible: false }));
          },
        },
      ];
    } else if (scene === 1) {
      const fullQuery = t.command.typed;
      steps = [
        { at: 260, run: () => setKbdPressed(true) },
        {
          at: 520,
          run: () => {
            setKbdPressed(false);
            setPaletteOpen(true);
          },
        },
        { at: 780, run: () => setTypedQuery(fullQuery.slice(0, 1)) },
        { at: 910, run: () => setTypedQuery(fullQuery.slice(0, 2)) },
        { at: 1040, run: () => setTypedQuery(fullQuery) },
        {
          at: 1320,
          run: () => {
            setCommandIdx(0);
            moveToElement(commandRowRefs.current[0] ?? null, 1.12, { offsetX: 36 });
          },
        },
        {
          at: 1780,
          run: () => {
            setCommandIdx(1);
            moveToElement(commandRowRefs.current[1] ?? null, 1.14, { offsetX: 36 });
          },
        },
        {
          at: 2240,
          run: () => {
            setCommandIdx(2);
            moveToElement(commandRowRefs.current[2] ?? null, 1.15, { offsetX: 36 });
          },
        },
        {
          at: 2660,
          run: () => {
            const p = moveToElement(commandRowRefs.current[2] ?? null, 1.15, { offsetX: 36 });
            triggerClick(p);
            setEnterPressed(true);
          },
        },
        {
          at: 2920,
          run: () => setEnterPressed(false),
        },
        {
          at: 3060,
          run: () => {
            setCamera({ x: 0, y: 0, scale: 1 });
            setCursor((prev) => ({ ...prev, visible: false }));
          },
        },
      ];
    } else if (scene === 2) {
      // Trigger Globe (index 1) right before zoom so its 3D longitude spin runs center-stage.
      const waveOrder = [0, 4, 2, 5, 3, 6, 7, 1];
      steps = [
        ...waveOrder.map((tileIdx, stepIdx) => ({
          at: 220 + stepIdx * 130,
          run: () => {
            setActiveIconSet((prev) =>
              prev.includes(tileIdx) ? prev : [...prev, tileIdx],
            );
          },
        })),
        {
          at: 1240,
          run: () => {
            setHoveredIconIdx(1);
            moveToElement(iconTileRefs.current[1] ?? null, 1.16, {
              pull: 0.42,
              offsetX: 16,
              offsetY: 16,
            });
          },
        },
        {
          at: 1620,
          run: () => {
            setHeroStroke(1.0);
          },
        },
        {
          at: 2040,
          run: () => {
            setHeroStroke(1.5);
          },
        },
        {
          at: 2500,
          run: () => {
            setHeroStroke(1.25);
          },
        },
        {
          at: 2960,
          run: () => {
            setHoveredIconIdx(null);
            setCamera({ x: 0, y: 0, scale: 1 });
            setCursor((prev) => ({ ...prev, visible: false }));
          },
        },
      ];
    } else if (scene === 3) {
      steps = [
        {
          at: 420,
          run: () => {
            moveToElement(copyBtnRef.current, 1.15, { pull: 0.36 });
          },
        },
        {
          at: 1080,
          run: () => {
            const p = moveToElement(copyBtnRef.current, 1.15, { pull: 0.36 });
            triggerClick(p);
            setCopied(true);
          },
        },
        {
          at: 1960,
          run: () => {
            setSecondaryHover(true);
            moveToElement(exportBtnRef.current, 1.14, { pull: 0.32 });
          },
        },
        {
          at: 2660,
          run: () => {
            setSecondaryHover(false);
          },
        },
        {
          at: 2960,
          run: () => {
            setCamera({ x: 0, y: 0, scale: 1 });
            setCursor((prev) => ({ ...prev, visible: false }));
          },
        },
      ];
    } else if (scene === 4) {
      const targetRaised = () => findSegmentButton(materialSegRef.current, 1);
      steps = [
        {
          at: 420,
          run: () => {
            moveToElement(targetRaised(), 1.1);
          },
        },
        {
          at: 960,
          run: () => {
            const p = moveToElement(targetRaised(), 1.1);
            triggerClick(p);
            setDemoMaterial("raised");
          },
        },
        {
          at: 1580,
          run: () => {
            moveToElement(materialSwitchRef.current, 1.13, { pull: 0.34 });
          },
        },
        {
          at: 2040,
          run: () => {
            const p = moveToElement(materialSwitchRef.current, 1.13, { pull: 0.34 });
            triggerClick(p);
            setMaterialSwitch(true);
          },
        },
        {
          at: 2940,
          run: () => {
            setCamera({ x: 0, y: 0, scale: 1 });
            setCursor((prev) => ({ ...prev, visible: false }));
          },
        },
      ];
    }

    for (const step of steps) {
      const remaining = step.at - alreadyElapsed;
      if (remaining > 0) {
        timersRef.current.push(window.setTimeout(step.run, remaining));
      }
    }

    const remainingScene = Math.max(80, SCENE_DURATION_MS - alreadyElapsed);
    timersRef.current.push(
      window.setTimeout(() => {
        const next = (scene + 1) % SCENE_COUNT;
        segmentStartRef.current = 0;
        elapsedRef.current = 0;
        resetSceneState(next);
        setScene(next);
      }, remainingScene),
    );

    return () => {
      if (segmentStartRef.current > 0) {
        elapsedRef.current += performance.now() - segmentStartRef.current;
        segmentStartRef.current = 0;
      }
      clearTimers();
    };
  }, [
    scene,
    sceneRunId,
    paused,
    reduced,
    t.command.typed,
    clearTimers,
    resetSceneState,
    moveToElement,
    moveToSliderRatio,
    triggerClick,
  ]);

  const channelStatusTone =
    channel === "production"
      ? "success"
      : channel === "staging"
        ? "info"
        : "neutral";

  const channelStatusLabel =
    channel === "production"
      ? t.buttons.ready
      : channel === "staging"
        ? t.controls.staging
        : t.controls.preview;

  const sceneClass = (idx: number) =>
    cn(
      "hero-reel-anim absolute inset-0 flex items-center justify-center p-6 pt-10 pb-9 sm:p-7 sm:pt-9",
      "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
      scene === idx
        ? "pointer-events-auto opacity-100 translate-y-0 scale-100"
        : "pointer-events-none opacity-0 translate-y-2.5 scale-[0.985]",
    );

  return (
    <>
      <style href="hero-reel-motion" precedence="default">
        {REEL_STYLES}
      </style>

      <Panel
        material="raised"
        role="region"
        aria-label={t.showcaseLabel}
        onMouseEnter={() => {
          if (!reduced) setPaused(true);
        }}
        onMouseLeave={() => {
          if (!reduced) setPaused(false);
        }}
        className="relative h-[370px] w-full overflow-hidden rounded-continuous-2xl p-0 shadow-5 sm:h-[410px] lg:h-[440px]"
      >
        {/* Soft ambient stage light + subtle spatial dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% -10%, var(--panel-sheen), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 50%, black 30%, transparent 100%)",
          }}
        />

        {/* Ultra-minimal Apple-Event corner index */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-5 z-20 flex items-center gap-2 text-[11px] font-medium tracking-wide text-muted-foreground/85 select-none"
        >
          <span className="font-mono tabular-nums">
            {String(scene + 1).padStart(2, "0")}
          </span>
          <span className="h-2.5 w-px bg-foreground/15" />
          <span>{t.sceneLabels[scene]}</span>
        </div>

        {/* Camera rig stage */}
        <div
          ref={stageRef}
          className="hero-reel-anim relative size-full overflow-hidden"
          style={{
            transformOrigin: "50% 50%",
            transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`,
            transition: `transform 950ms ${CAMERA_EASE}`,
            willChange: reduced ? "auto" : "transform",
          }}
        >
          {/* Scene 0: Controls (Segmented + Switch + Slider) */}
          <div className={sceneClass(0)} aria-hidden={scene !== 0}>
            <div className="flex w-full max-w-[290px] flex-col gap-5 sm:max-w-[460px] lg:max-w-[500px]">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="material-text text-sm font-medium text-foreground">
                  {t.controls.channelLabel}
                </span>
                <Badge tone={channelStatusTone}>{channelStatusLabel}</Badge>
              </div>

              <div ref={controlsSegRef}>
                <Segmented
                  label={t.controls.channelLabel}
                  value={channel}
                  onValueChange={setChannel}
                  className="w-full"
                  options={[
                    { value: "preview", label: t.controls.preview },
                    { value: "staging", label: t.controls.staging },
                    { value: "production", label: t.controls.production },
                  ]}
                />
              </div>

              <Separator />

              <div className="flex flex-col gap-3.5 px-0.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="material-text text-sm text-foreground">
                    {t.controls.autoRollback}
                  </span>
                  <div ref={controlsSwitchRef} className="inline-flex">
                    <Switch
                      aria-label={t.controls.autoRollback}
                      size="sm"
                      checked={autoRollback}
                      onCheckedChange={setAutoRollback}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="material-text text-sm text-foreground">
                    {t.controls.liveLogs}
                  </span>
                  <Switch
                    aria-label={t.controls.liveLogs}
                    size="sm"
                    checked={liveLogs}
                    onCheckedChange={setLiveLogs}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2 px-0.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-muted-foreground">
                    {t.controls.rollout}
                  </span>
                  <span className="font-mono text-foreground tabular-nums">
                    {rollout}%
                  </span>
                </div>
                <Progress
                  value={rollout}
                  aria-label={t.controls.rollout}
                  className="[&_*]:transition-none"
                />
                <div ref={controlsSliderRef} className="w-full">
                  <Slider
                    aria-label={t.controls.rollout}
                    value={rollout}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={(value) => {
                      const next = Array.isArray(value) ? value[0] : value;
                      if (typeof next === "number") setRollout(next);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scene 1: Command (⌘ K + raised list) */}
          <div className={sceneClass(1)} aria-hidden={scene !== 1}>
            <div className="relative flex w-full max-w-[290px] flex-col items-center justify-center sm:max-w-[460px] lg:max-w-[500px]">
              {/* Opening tactile keycap pair */}
              <div
                className={cn(
                  "hero-reel-anim flex items-center gap-2.5 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  paletteOpen
                    ? "pointer-events-none absolute -top-12 scale-90 opacity-0"
                    : "scale-100 opacity-100",
                )}
              >
                <Kbd
                  className={cn(
                    "h-14 min-w-14 rounded-continuous-xl text-2xl font-normal text-foreground transition-transform duration-150 ease-out",
                    kbdPressed && "translate-y-[2px] scale-[0.92] shadow-none",
                  )}
                >
                  ⌘
                </Kbd>
                <Kbd
                  className={cn(
                    "h-14 min-w-14 rounded-continuous-xl text-2xl font-normal text-foreground transition-transform duration-150 ease-out",
                    kbdPressed && "translate-y-[2px] scale-[0.92] shadow-none",
                  )}
                >
                  K
                </Kbd>
              </div>

              {/* Raised inline command list */}
              <div
                data-material="raised"
                className={cn(
                  "hero-reel-anim material-panel w-full overflow-hidden rounded-continuous-2xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  paletteOpen
                    ? "translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none absolute translate-y-4 scale-95 opacity-0",
                )}
              >
                <div className="material-groove-b flex h-11 items-center gap-2.5 px-3.5">
                  <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                  <div className="flex min-w-0 flex-1 items-center text-sm">
                    {typedQuery ? (
                      <span className="font-medium text-foreground">{typedQuery}</span>
                    ) : (
                      <span className="text-muted-foreground/75">
                        {t.command.placeholder}
                      </span>
                    )}
                    <span
                      aria-hidden
                      className="ms-0.5 inline-block h-4 w-[1.5px] animate-caret rounded-full bg-foreground"
                    />
                  </div>
                  <Kbd className="h-5 min-w-5 text-[10px]">⌘K</Kbd>
                </div>

                <div className="flex flex-col gap-0.5 p-1.5">
                  {t.command.rows.map((row, idx) => {
                    const active = commandIdx === idx;
                    const RowIcon = row.Icon;
                    return (
                      <div
                        key={row.meta}
                        ref={(node) => {
                          commandRowRefs.current[idx] = node;
                        }}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-continuous-lg px-2.5 py-2.5 text-sm transition-colors duration-200 ease-out",
                          active
                            ? "bg-flat-face-hover text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <RowIcon
                            aria-hidden
                            size={16}
                            active={active && paletteOpen}
                            className={cn(
                              "shrink-0 transition-colors",
                              active ? "text-foreground" : "text-muted-foreground",
                            )}
                          />
                          <span className="truncate font-medium">{row.label}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">
                            {row.meta}
                          </span>
                          <StatusDot tone={row.tone} className="size-1.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="material-groove-t flex h-9 items-center justify-between px-3.5 text-[11px] text-muted-foreground">
                  <span className="font-mono tabular-nums">
                    {commandIdx + 1} / {t.command.rows.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Kbd
                      className={cn(
                        "h-5 min-w-5 transition-transform duration-150",
                        enterPressed && "translate-y-px scale-[0.9]",
                      )}
                    >
                      ↵
                    </Kbd>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2: Animated Sunbeam Icons Wave */}
          <div className={sceneClass(2)} aria-hidden={scene !== 2}>
            <div className="flex w-full max-w-[272px] flex-col items-center gap-5 sm:max-w-[436px] lg:max-w-[484px]">
              <div className="grid w-full grid-cols-4 gap-2.5 sm:gap-3.5 lg:gap-4">
                {ICON_TILES.map(({ id, Icon }, idx) => {
                  const isActive = activeIconSet.includes(idx);
                  const isHero = hoveredIconIdx === idx;
                  const stroke = isHero ? heroStroke : 1.25;
                  return (
                    <div
                      key={`${id}-${iconWaveKey}`}
                      ref={(node) => {
                        iconTileRefs.current[idx] = node;
                      }}
                      className={cn(
                        "material-well flex aspect-square items-center justify-center rounded-continuous-xl text-foreground transition-[background-color,box-shadow,transform] duration-300 ease-out",
                        isHero && "bg-card shadow-2 scale-[1.06]",
                      )}
                    >
                      <Icon
                        aria-hidden
                        size={28}
                        strokeWidth={stroke}
                        active={isActive || isHero}
                        className="transition-[color] duration-200"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{t.icons.weight}</span>
                <span className="font-mono font-medium text-foreground tabular-nums">
                  {heroStroke.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Scene 3: Optical Button & Status Craft */}
          <div className={sceneClass(3)} aria-hidden={scene !== 3}>
            <div className="flex w-full max-w-[290px] flex-col items-center gap-7 sm:max-w-[480px] lg:max-w-[520px]">
              <div className="flex items-center gap-2.5">
                <Badge tone={copied ? "success" : "info"}>
                  {copied ? t.buttons.copied : t.buttons.syncing}
                </Badge>
                <Badge variant="outline" tone="neutral">
                  v0.3.0
                </Badge>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
                <div ref={copyBtnRef} className="inline-flex">
                  <Button
                    variant="primary"
                    size="lg"
                    tabIndex={-1}
                    onClick={() => setCopied((v) => !v)}
                    className={cn(
                      "transition-transform duration-150",
                      cursor.clicking && scene === 3 && "scale-[0.95]",
                    )}
                  >
                    {copied ? (
                      <Check aria-hidden active={copied} />
                    ) : (
                      <Copy aria-hidden />
                    )}
                    {copied ? t.buttons.copied : t.buttons.copy}
                  </Button>
                </div>

                <div ref={exportBtnRef} className="inline-flex">
                  <Button
                    variant="secondary"
                    size="lg"
                    tabIndex={-1}
                    className={cn(
                      secondaryHover && "scale-[1.015]",
                    )}
                  >
                    <Download aria-hidden />
                    {t.buttons.export}
                    <ArrowRight aria-hidden className="rtl:rotate-180" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Kbd className="h-7 min-w-7 text-xs">⌘</Kbd>
                <Kbd className="h-7 min-w-7 text-xs">K</Kbd>
                <Kbd className="h-7 min-w-7 text-xs">↵</Kbd>
              </div>
            </div>
          </div>

          {/* Scene 4: Flat <-> Raised Material Morph */}
          <div className={sceneClass(4)} aria-hidden={scene !== 4}>
            <div className="flex w-full max-w-[290px] flex-col items-center gap-5 sm:max-w-[480px] lg:max-w-[520px]">
              <div ref={materialSegRef}>
                <Segmented
                  label={t.material.label}
                  value={demoMaterial}
                  onValueChange={setDemoMaterial}
                  options={[
                    { value: "flat", label: t.material.flat },
                    { value: "raised", label: t.material.raised },
                  ]}
                />
              </div>

              <div className="grid w-full grid-cols-2 items-stretch gap-3 sm:gap-5">
                {/* Reference Flat Surface */}
                <div
                  data-material="flat"
                  className="flex h-full flex-col gap-3 rounded-continuous-2xl border border-foreground/15 bg-background p-3.5 text-foreground sm:gap-3.5 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {t.material.refTitle}
                    </span>
                    <StatusDot tone="neutral" className="size-1.5" />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {t.material.switchLabel}
                    </span>
                    <Switch
                      aria-label={t.material.refTitle}
                      size="sm"
                      checked={false}
                      tabIndex={-1}
                      onCheckedChange={() => {}}
                      className="ring-1 ring-inset ring-foreground/15"
                    />
                  </div>
                  <div className="material-well h-1.5 w-full overflow-hidden rounded-full">
                    <div className="h-full w-3/5 rounded-full bg-foreground/65" />
                  </div>
                  <Button variant="secondary" size="sm" tabIndex={-1} className="mt-auto w-full">
                    {t.material.sampleAction}
                  </Button>
                </div>

                {/* Live Morphing Surface (Flat <-> Raised) */}
                <div
                  data-material={demoMaterial}
                  className={cn(
                    "flex h-full flex-col gap-3 rounded-continuous-2xl p-3.5 text-foreground transition-[background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-3.5 sm:p-5",
                    demoMaterial === "raised"
                      ? "material-panel"
                      : "border border-foreground/15 bg-background shadow-none",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="material-text text-xs font-medium text-foreground">
                      {t.material.liveTitle}
                    </span>
                    <StatusDot
                      tone={demoMaterial === "raised" ? "success" : "neutral"}
                      className="size-1.5"
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between gap-2">
                    <span className="material-text text-xs text-foreground">
                      {t.material.switchLabel}
                    </span>
                    <div ref={materialSwitchRef} className="inline-flex">
                      <Switch
                        aria-label={t.material.liveTitle}
                        size="sm"
                        checked={materialSwitch}
                        onCheckedChange={setMaterialSwitch}
                      />
                    </div>
                  </div>
                  <div className="material-well h-1.5 w-full overflow-hidden rounded-full">
                    <div
                      className={cn(
                        "material-bar h-full rounded-full bg-foreground transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        demoMaterial === "raised" ? "w-4/5" : "w-3/5",
                      )}
                    />
                  </div>
                  <Button variant="secondary" size="sm" tabIndex={-1} className="mt-auto w-full">
                    {t.material.sampleAction}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Click ripple overlay inside camera rig */}
          {!reduced && ripple ? (
            <span
              key={ripple.id}
              aria-hidden="true"
              className="pointer-events-none absolute z-30 size-7 rounded-full border border-foreground/45"
              style={{
                left: ripple.x,
                top: ripple.y,
                animation: "hero-reel-ripple 480ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
              }}
            />
          ) : null}

          {/* Animated macOS-style vector cursor overlay */}
          {!reduced ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-40"
              style={{
                opacity: cursor.visible ? 1 : 0,
                transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
                transition: cursor.instant
                  ? "opacity 180ms ease-out"
                  : `transform 460ms ${CAMERA_EASE}, opacity 200ms ease-out`,
              }}
            >
              <CursorArrow clicking={cursor.clicking} />
            </div>
          ) : null}
        </div>

        {/* Minimal Apple-Event bottom progress segments */}
        <div
          className="absolute inset-x-5 bottom-2 z-30 flex items-center gap-1.5 sm:inset-x-6 sm:bottom-2.5"
          role="tablist"
          aria-label={lang === "zh" ? "场景切换" : "Scene navigation"}
        >
          {Array.from({ length: SCENE_COUNT }, (_, idx) => {
            const isCurrent = idx === scene;
            const isPast = idx < scene;
            const barStyle: CSSProperties = isCurrent && !reduced
              ? {
                  animation: `hero-reel-progress ${SCENE_DURATION_MS}ms linear forwards`,
                  animationPlayState: paused ? "paused" : "running",
                }
              : {
                  transform: `scaleX(${isPast || (isCurrent && reduced) ? 1 : 0})`,
                };
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={t.jumpToScene.replace("{n}", String(idx + 1))}
                onClick={() => jumpToScene(idx)}
                className="group flex flex-1 cursor-pointer items-center py-2.5 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring"
              >
                <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-foreground/15 transition-colors group-hover:bg-foreground/25">
                  <span
                    key={isCurrent ? `run-${scene}-${sceneRunId}` : `static-${idx}`}
                    className={cn(
                      "block size-full origin-left rounded-full rtl:origin-right",
                      isCurrent ? "bg-foreground/85" : "bg-foreground/45",
                    )}
                    style={barStyle}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </Panel>
    </>
  );
}
