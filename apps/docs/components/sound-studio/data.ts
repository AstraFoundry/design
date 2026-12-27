import {
  encodeWav,
  renderSound,
  soundCatalog,
  soundNames,
  type Material,
  type SoundGroup,
  type SoundName,
} from "@astrafoundry/design/sounds";

export const ANALYSIS_SAMPLE_RATE = 48000;

export const cueGroups: readonly SoundGroup[] = [
  "controls",
  "navigation",
  "objects",
  "feedback",
  "activity",
];

export interface CueMeta {
  name: SoundName;
  group: SoundGroup;
  en: string;
  zh: string;
  intent: { en: string; zh: string };
  pair?: SoundName;
  frequent?: boolean;
}

const CUE_DETAILS: Record<
  SoundName,
  { intent: { en: string; zh: string }; pair?: SoundName; frequent?: boolean }
> = {
  press: {
    intent: { en: "Hold button, key bottoms out", zh: "按住按钮，按键触底" },
    pair: "release",
    frequent: true,
  },
  release: {
    intent: { en: "Release key; omit on cancel", zh: "松开按键，取消时省略" },
    pair: "press",
    frequent: true,
  },
  tap: {
    intent: { en: "Plain button or link activation", zh: "普通按钮或链接激活" },
    frequent: true,
  },
  select: {
    intent: { en: "Segmented, radio, or tab value changed", zh: "分段控件、单选项或标签页切换" },
    frequent: true,
  },
  tick: {
    intent: { en: "Cross discrete step; silent on continuous drag", zh: "跨过离散刻度，连续调整时静音" },
    frequent: true,
  },
  toggleOn: {
    intent: { en: "Switch engages upward", zh: "开关吸合，卡点向上跳" },
    pair: "toggleOff",
  },
  toggleOff: {
    intent: { en: "Switch resets downward", zh: "开关归位，卡点向下落" },
    pair: "toggleOn",
  },
  check: {
    intent: { en: "Check a checkbox", zh: "勾选复选框" },
    pair: "uncheck",
  },
  uncheck: {
    intent: { en: "Clear a checkbox", zh: "清除勾选" },
    pair: "check",
  },
  open: {
    intent: { en: "Overlay begins opening", zh: "浮层开始展开" },
    pair: "close",
  },
  close: {
    intent: { en: "Dismiss an overlay deliberately", zh: "主动关闭浮层" },
    pair: "open",
  },
  expand: {
    intent: { en: "Expand a disclosure or section", zh: "展开折叠项" },
    pair: "collapse",
  },
  collapse: {
    intent: { en: "Collapse a disclosure or section", zh: "收起折叠项" },
    pair: "expand",
  },
  forward: {
    intent: { en: "Move to next step or page", zh: "进入下一步或下一页" },
    pair: "back",
  },
  back: {
    intent: { en: "Return to previous step", zh: "退回上一步" },
    pair: "forward",
  },
  grab: {
    intent: { en: "Drag interaction begins", zh: "拖动正式开始" },
    pair: "drop",
  },
  drop: {
    intent: { en: "Object lands with slight rebound", zh: "对象落位，放下后轻微回弹" },
    pair: "grab",
  },
  snap: {
    intent: { en: "Object locks onto alignment guide", zh: "对象吸附到新的对齐点" },
  },
  remove: {
    intent: { en: "Removal finished", zh: "移除操作完成" },
  },
  undo: {
    intent: { en: "Restore previous state", zh: "恢复上一步" },
  },
  success: {
    intent: { en: "Key task confirmed complete", zh: "重要任务确认完成" },
  },
  error: {
    intent: { en: "Submission failed with recovery text", zh: "提交失败，同时说明修复方式" },
  },
  warning: {
    intent: { en: "Attention needed before proceeding", zh: "操作需要注意，等待用户决定" },
  },
  info: {
    intent: { en: "Notice worth interrupting briefly", zh: "一条值得打断当前任务的提示" },
  },
  confirm: {
    intent: { en: "Confirm a chosen action", zh: "确认已作出的选择" },
    pair: "cancel",
  },
  cancel: {
    intent: { en: "Abandon a pending action", zh: "放弃待执行操作" },
    pair: "confirm",
  },
  start: {
    intent: { en: "User-initiated task started", zh: "用户发起的任务已启动" },
    pair: "finish",
  },
  finish: {
    intent: { en: "Activity ended, e.g. stop recording", zh: "操作结束，如结束录制" },
    pair: "start",
  },
  send: {
    intent: { en: "Message submitted", zh: "消息提交成功" },
    pair: "receive",
  },
  receive: {
    intent: { en: "Subscribed message arrived", zh: "接收到用户已订阅的消息" },
    pair: "send",
  },
  copy: {
    intent: { en: "Written to clipboard", zh: "剪贴板写入成功" },
  },
  refresh: {
    intent: { en: "Manual refresh done; skip for polling", zh: "手动刷新完成，不用于后台轮询" },
  },
};

export const cueMetas: readonly CueMeta[] = Object.freeze(
  soundNames.map((name) => {
    const entry = soundCatalog[name];
    const detail = CUE_DETAILS[name];
    return {
      name,
      group: entry.group,
      en: entry.en,
      zh: entry.zh,
      intent: detail.intent,
      ...(detail.pair ? { pair: detail.pair } : {}),
      ...(detail.frequent ? { frequent: detail.frequent } : {}),
    };
  }),
);

export const cueMetaByName: Record<SoundName, CueMeta> = cueMetas.reduce(
  (acc, meta) => {
    acc[meta.name] = meta;
    return acc;
  },
  {} as Record<SoundName, CueMeta>,
);

export interface CuratedSequence {
  id: string;
  label: { en: string; zh: string };
  cues: readonly SoundName[];
  gapMs: number;
}

export const curatedSequences: readonly CuratedSequence[] = Object.freeze([
  {
    id: "toggle-cycle",
    label: { en: "On → Off", zh: "开启 → 关闭" },
    cues: ["toggleOn", "toggleOff"],
    gapMs: 420,
  },
  {
    id: "drawer",
    label: { en: "Open → Select → Close", zh: "展开 → 选中 → 关闭" },
    cues: ["open", "select", "close"],
    gapMs: 360,
  },
  {
    id: "step-nav",
    label: { en: "Forward → Back", zh: "前进 → 返回" },
    cues: ["forward", "back"],
    gapMs: 380,
  },
  {
    id: "message",
    label: { en: "Send → Receive", zh: "发送 → 接收" },
    cues: ["send", "receive"],
    gapMs: 480,
  },
  {
    id: "save-flow",
    label: { en: "Save flow", zh: "保存确认" },
    cues: ["press", "confirm", "success"],
    gapMs: 300,
  },
]);

export interface CueAnalysis {
  name: SoundName;
  material: Material;
  sampleRate: number;
  pcm: Float32Array;
  durationMs: number;
  onsetMs: number;
  peakMs: number;
  attackMs: number;
  decayMs: number;
  tailEndMs: number;
  peakLinear: number;
  peakDb: number;
  rmsLinear: number;
  rmsDb: number;
  crestDb: number;
}

const analysisCache = new Map<string, CueAnalysis>();
const wavCache = new Map<string, Uint8Array>();
let boundsCache: { maxDurationMs: number; maxPeak: number } | undefined;

function keyFor(name: SoundName, material: Material) {
  return `${material}/${name}`;
}

function toDbfs(linear: number) {
  return linear > 0 ? 20 * Math.log10(linear) : -96;
}

export function getCueAnalysis(name: SoundName, material: Material): CueAnalysis {
  const key = keyFor(name, material);
  const cached = analysisCache.get(key);
  if (cached) return cached;

  const pcm = renderSound(name, material, ANALYSIS_SAMPLE_RATE);
  const sampleRate = ANALYSIS_SAMPLE_RATE;
  const durationMs = (pcm.length / sampleRate) * 1000;

  let peakLinear = 0;
  let peakIndex = 0;
  let sumSq = 0;

  for (let i = 0; i < pcm.length; i++) {
    const sample = pcm[i];
    const abs = Math.abs(sample);
    if (abs > peakLinear) {
      peakLinear = abs;
      peakIndex = i;
    }
    sumSq += sample * sample;
  }

  const rmsLinear = pcm.length > 0 ? Math.sqrt(sumSq / pcm.length) : 0;
  const peakMs = (peakIndex / sampleRate) * 1000;

  let onsetMs = 0;
  let tailEndMs = durationMs;
  if (peakLinear > 0) {
    const onsetThreshold = peakLinear * 0.1;
    const tailThreshold = peakLinear * 0.01;
    for (let i = 0; i < pcm.length; i++) {
      if (Math.abs(pcm[i]) >= onsetThreshold) {
        onsetMs = (i / sampleRate) * 1000;
        break;
      }
    }
    for (let i = pcm.length - 1; i >= 0; i--) {
      if (Math.abs(pcm[i]) >= tailThreshold) {
        tailEndMs = ((i + 1) / sampleRate) * 1000;
        break;
      }
    }
  }

  const attackMs = Math.max(0, peakMs - onsetMs);
  const decayMs = Math.max(0, tailEndMs - peakMs);
  const peakDb = toDbfs(peakLinear);
  const rmsDb = toDbfs(rmsLinear);
  const crestDb = peakDb - rmsDb;

  const analysis: CueAnalysis = {
    name,
    material,
    sampleRate,
    pcm,
    durationMs,
    onsetMs,
    peakMs,
    attackMs,
    decayMs,
    tailEndMs,
    peakLinear,
    peakDb,
    rmsLinear,
    rmsDb,
    crestDb,
  };
  analysisCache.set(key, analysis);
  return analysis;
}

export function getCatalogBounds(): { maxDurationMs: number; maxPeak: number } {
  if (boundsCache) return boundsCache;
  let maxDurationMs = 0;
  let maxPeak = 0;
  for (const name of soundNames) {
    for (const material of ["flat", "raised"] as const) {
      const a = getCueAnalysis(name, material);
      if (a.durationMs > maxDurationMs) maxDurationMs = a.durationMs;
      if (a.peakLinear > maxPeak) maxPeak = a.peakLinear;
    }
  }
  boundsCache = { maxDurationMs, maxPeak };
  return boundsCache;
}

export function getCueWavBytes(name: SoundName, material: Material): Uint8Array {
  const key = keyFor(name, material);
  let bytes = wavCache.get(key);
  if (!bytes) {
    bytes = encodeWav(name, material);
    wavCache.set(key, bytes);
  }
  return bytes;
}

export function getMinMaxRmsBuckets(
  pcm: Float32Array,
  count: number,
): { min: Float32Array; max: Float32Array; rms: Float32Array } {
  const safeCount = Math.max(0, Math.floor(count));
  if (safeCount === 0) {
    return {
      min: new Float32Array(0),
      max: new Float32Array(0),
      rms: new Float32Array(0),
    };
  }
  const min = new Float32Array(safeCount);
  const max = new Float32Array(safeCount);
  const rms = new Float32Array(safeCount);
  if (pcm.length === 0) return { min, max, rms };

  const len = pcm.length;
  for (let i = 0; i < safeCount; i++) {
    const start = Math.floor((i * len) / safeCount);
    const rawEnd = Math.floor(((i + 1) * len) / safeCount);
    const end = Math.max(start + 1, Math.min(len, rawEnd));

    let lo = pcm[start];
    let hi = pcm[start];
    let sumSq = 0;
    let n = 0;
    for (let j = start; j < end; j++) {
      const v = pcm[j];
      if (v < lo) lo = v;
      if (v > hi) hi = v;
      sumSq += v * v;
      n++;
    }
    min[i] = lo;
    max[i] = hi;
    rms[i] = n > 0 ? Math.sqrt(sumSq / n) : 0;
  }
  return { min, max, rms };
}

export function volumeToGain(volume: number): number {
  if (!Number.isFinite(volume)) return 0;
  const clamped = Math.max(0, Math.min(1, volume));
  return clamped * clamped;
}

const PREFS_KEY = "sunbeam-sound-studio-prefs-v1";
export interface StudioPrefs {
  muted: boolean;
  volume: number;
  material: Material;
}

const DEFAULT_PREFS: StudioPrefs = {
  muted: false,
  volume: 0.85,
  material: "flat",
};

export function readStudioPrefs(): StudioPrefs {
  if (typeof window === "undefined") return { ...DEFAULT_PREFS };
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<StudioPrefs>;
    const muted = typeof parsed.muted === "boolean" ? parsed.muted : DEFAULT_PREFS.muted;
    const volume =
      typeof parsed.volume === "number" && Number.isFinite(parsed.volume)
        ? Math.max(0, Math.min(1, parsed.volume))
        : DEFAULT_PREFS.volume;
    const material: Material =
      parsed.material === "flat" || parsed.material === "raised"
        ? parsed.material
        : DEFAULT_PREFS.material;
    return { muted, volume, material };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function writeStudioPrefs(prefs: StudioPrefs): void {
  if (typeof window === "undefined") return;
  try {
    const safe: StudioPrefs = {
      muted: Boolean(prefs.muted),
      volume: Number.isFinite(prefs.volume) ? Math.max(0, Math.min(1, prefs.volume)) : DEFAULT_PREFS.volume,
      material: prefs.material === "raised" ? "raised" : "flat",
    };
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(safe));
  } catch {
    // Ignore storage quota or privacy-mode failures.
  }
}
