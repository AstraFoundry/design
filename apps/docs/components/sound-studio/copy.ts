import type { SoundGroup } from "@astrafoundry/design/sounds";

export type StudioLang = "zh" | "en";

export interface ShortcutItem {
  keys: readonly string[];
  label: string;
}

export interface StudioCopy {
  groups: Record<SoundGroup, string>;
  studioLabel: string;
  mute: string;
  unmute: string;
  volume: string;
  stop: string;
  flat: string;
  raised: string;
  materialLabel: string;
  readyStatus: string;
  mutedStatus: string;
  pausedStatus: string;
  unavailableStatus: string;
  stoppedStatus: string;
  sequenceDone: string;
  unmuteAction: string;
  unlockHint: string;

  overlay: string;
  normalized: string;
  sharedScale: string;
  trueTime: string;
  fitWidth: string;
  duration: string;
  attack: string;
  decay: string;
  peak: string;
  rms: string;
  crest: string;
  headroom: string;
  comparingLabel: string;
  flatLegend: string;
  raisedLegend: string;
  quietNote: string;
  scaleLabel: string;
  timeAxisLabel: string;
  sampleRateNote: string;
  clipFlag: string;
  waveformAria: (label: string, material: string, durationMs: string) => string;

  play: string;
  playing: string;
  compare: string;
  pair: string;
  rapid: string;
  stopGroup: string;
  playGroup: string;
  wav: string;
  wavTooltip: string;
  playingSequence: (current: number, total: number) => string;
  sequencesLabel: string;
  downloadAria: (label: string, material: string) => string;

  searchPlaceholder: string;
  clearSearch: string;
  allGroups: string;
  noResults: string;
  groupCounts: (count: number) => string;
  quickFlat: string;
  quickRaised: string;
  frequentTag: string;
  pairWith: string;
  jumpToPair: (label: string) => string;
  shortcutsHint: string;
  browserLabel: string;

  handoffTitle: string;
  tabAttr: string;
  tabApi: string;
  tabCli: string;
  copy: string;
  copied: string;
  copyFailed: string;

  playgroundTitle: string;
  playgroundLead: string;
  materialToggle: string;
  traceTitle: string;
  traceEmpty: string;
  traceClear: string;
  silentDemoLabel: string;
  silentDemoNote: string;
  controls: {
    button: string;
    buttonSecondary: string;
    switch: string;
    checkbox: string;
    segmented: string;
    segmentedOptions: readonly [string, string, string];
    slider: string;
    tabs: string;
    tabOptions: readonly [string, string, string];
    dialog: string;
    dialogTitle: string;
    dialogBody: string;
    dialogConfirm: string;
    dialogCancel: string;
    select: string;
    selectPlaceholder: string;
    selectOptions: readonly [string, string, string];
    popover: string;
    popoverBody: string;
    toast: string;
    toastTitle: string;
    toastDesc: string;
    audibleControl: string;
  };

  shortcuts: readonly ShortcutItem[];
}

const COPY: Record<StudioLang, StudioCopy> = {
  zh: {
    groups: {
      controls: "控件",
      navigation: "导航",
      objects: "对象",
      feedback: "反馈",
      activity: "任务",
    },
    studioLabel: "音效试听台",
    mute: "静音",
    unmute: "取消静音",
    volume: "音量",
    stop: "停止",
    flat: "平面",
    raised: "浮起",
    materialLabel: "材质",
    readyStatus: "点击任意音效或控件即可试听。",
    mutedStatus: "当前已静音，取消静音后可试听。",
    pausedStatus: "音频上下文已暂停，再次点击即可恢复。",
    unavailableStatus: "当前环境不支持 Web Audio，波形与导出仍可使用。",
    stoppedStatus: "已停止播放。",
    sequenceDone: "序列试听完成。",
    unmuteAction: "取消静音",
    unlockHint: "浏览器会在首次点击或按键时解锁音频。",

    overlay: "材质叠加",
    normalized: "归一化",
    sharedScale: "统一刻度",
    trueTime: "等时标",
    fitWidth: "铺满",
    duration: "时长",
    attack: "起音",
    decay: "衰减",
    peak: "峰值",
    rms: "RMS",
    crest: "波峰比",
    headroom: "余量",
    comparingLabel: "叠加对比",
    flatLegend: "平面",
    raisedLegend: "浮起",
    quietNote: "短促低电平，建议在统一刻度下对比音量关系。",
    scaleLabel: "振幅刻度",
    timeAxisLabel: "时间轴",
    sampleRateNote: "48 kHz · 单声道",
    clipFlag: "近削波",
    waveformAria: (label, material, durationMs) =>
      `${label}（${material}）波形，时长 ${durationMs} 毫秒`,

    play: "播放",
    playing: "播放中",
    compare: "对比 平面→浮起",
    pair: "配对",
    rapid: "连击 ×4",
    stopGroup: "停止序列",
    playGroup: "播放本组",
    wav: "WAV",
    wavTooltip: "48 kHz 单声道 PCM16，不受试听音量影响",
    playingSequence: (current, total) => `正在播放 ${current} / ${total}`,
    sequencesLabel: "常用序列",
    downloadAria: (label, material) => `下载 ${label} · ${material} WAV`,

    searchPlaceholder: "搜索名称、中文、英文或用途…",
    clearSearch: "清除搜索",
    allGroups: "全部",
    noResults: "没有匹配的音效",
    groupCounts: (count) => `${count}`,
    quickFlat: "F",
    quickRaised: "R",
    frequentTag: "高频",
    pairWith: "配对",
    jumpToPair: (label) => `切换至 ${label}`,
    shortcutsHint: "↑↓ 浏览 · Space 试听 · F/R 切换材质 · C 对比 · M 静音 · Esc 停止",
    browserLabel: "音效目录",

    handoffTitle: "接入代码",
    tabAttr: "data-sound",
    tabApi: "API",
    tabCli: "CLI",
    copy: "复制",
    copied: "已复制",
    copyFailed: "请手动复制",

    playgroundTitle: "在真实控件中试听",
    playgroundLead: "切换材质观察同一套控件如何通过 data-material 改变共鸣，并在右侧查看实时触发记录。",
    materialToggle: "舞台材质",
    traceTitle: "触发记录",
    traceEmpty: "操作左侧任意控件，查看实际触发的音效。",
    traceClear: "清空",
    silentDemoLabel: "静音控件",
    silentDemoNote: "data-sound=\"off\"",
    controls: {
      button: "主要操作",
      buttonSecondary: "次要操作",
      switch: "桌面通知",
      checkbox: "记住材质偏好",
      segmented: "视图密度",
      segmentedOptions: ["紧凑", "标准", "宽松"],
      slider: "离散刻度",
      tabs: "面板标签",
      tabOptions: ["概览", "参数", "日志"],
      dialog: "打开确认弹窗",
      dialogTitle: "归档当前草稿？",
      dialogBody: "浮层内部控件会继承 raised 材质，点击按钮听出更长的边缘共振。",
      dialogConfirm: "确认归档",
      dialogCancel: "取消",
      select: "导出格式",
      selectPlaceholder: "选择格式",
      selectOptions: ["WAV 48 kHz", "WAV 44.1 kHz", "清单 JSON"],
      popover: "浮动面板",
      popoverBody: "菜单与气泡挂载于浮层中，点击内部选项同样会触发 raised 声效。",
      toast: "触发提示",
      toastTitle: "草稿已保存",
      toastDesc: "所有变更已同步。",
      audibleControl: "有声按钮",
    },

    shortcuts: [
      { keys: ["Space", "Enter"], label: "试听当前焦点音效" },
      { keys: ["↑", "↓", "Home", "End"], label: "静默浏览列表" },
      { keys: ["F", "R"], label: "切换平面 / 浮起材质" },
      { keys: ["C"], label: "对比平面 → 浮起" },
      { keys: ["M"], label: "切换静音" },
      { keys: ["Esc"], label: "停止当前播放" },
    ],
  },
  en: {
    groups: {
      controls: "Controls",
      navigation: "Navigation",
      objects: "Objects",
      feedback: "Feedback",
      activity: "Activity",
    },
    studioLabel: "Sound studio",
    mute: "Mute",
    unmute: "Unmute",
    volume: "Volume",
    stop: "Stop",
    flat: "Flat",
    raised: "Raised",
    materialLabel: "Material",
    readyStatus: "Click any cue or control to audition.",
    mutedStatus: "Preview is muted. Unmute to hear cues.",
    pausedStatus: "Audio context is paused. Click again to resume.",
    unavailableStatus: "Web Audio is unavailable here. Waveforms and WAV export still work.",
    stoppedStatus: "Playback stopped.",
    sequenceDone: "Sequence finished.",
    unmuteAction: "Unmute",
    unlockHint: "Browsers unlock audio on your first click or key press.",

    overlay: "Overlay",
    normalized: "Normalized",
    sharedScale: "Shared",
    trueTime: "True time",
    fitWidth: "Fit",
    duration: "Duration",
    attack: "Attack",
    decay: "Decay",
    peak: "Peak",
    rms: "RMS",
    crest: "Crest",
    headroom: "Headroom",
    comparingLabel: "Overlay",
    flatLegend: "Flat",
    raisedLegend: "Raised",
    quietNote: "Short, low-level cue. Compare loudness on the shared scale.",
    scaleLabel: "Amplitude scale",
    timeAxisLabel: "Time axis",
    sampleRateNote: "48 kHz · Mono",
    clipFlag: "Hot",
    waveformAria: (label, material, durationMs) =>
      `${label} (${material}) waveform, ${durationMs} ms`,

    play: "Play",
    playing: "Playing",
    compare: "Compare",
    pair: "Pair",
    rapid: "×4",
    stopGroup: "Stop sequence",
    playGroup: "Play group",
    wav: "WAV",
    wavTooltip: "48 kHz mono PCM16, ignores preview volume",
    playingSequence: (current, total) => `Playing ${current} / ${total}`,
    sequencesLabel: "Sequences",
    downloadAria: (label, material) => `Download ${label} · ${material} WAV`,

    searchPlaceholder: "Search name, label, or intent…",
    clearSearch: "Clear search",
    allGroups: "All",
    noResults: "No matching cues",
    groupCounts: (count) => `${count}`,
    quickFlat: "F",
    quickRaised: "R",
    frequentTag: "Frequent",
    pairWith: "Pair",
    jumpToPair: (label) => `Jump to ${label}`,
    shortcutsHint: "↑↓ browse · Space play · F/R material · C compare · M mute · Esc stop",
    browserLabel: "Cue browser",

    handoffTitle: "Use this cue",
    tabAttr: "data-sound",
    tabApi: "API",
    tabCli: "CLI",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Select to copy",

    playgroundTitle: "Try in real controls",
    playgroundLead: "Flip the stage material to hear how data-material shifts resonance across real Sunbeam controls.",
    materialToggle: "Stage material",
    traceTitle: "Live cue trace",
    traceEmpty: "Interact with any control to see which cue fires.",
    traceClear: "Clear",
    silentDemoLabel: "Muted control",
    silentDemoNote: "data-sound=\"off\"",
    controls: {
      button: "Primary action",
      buttonSecondary: "Secondary action",
      switch: "Desktop alerts",
      checkbox: "Remember material",
      segmented: "Density",
      segmentedOptions: ["Compact", "Default", "Relaxed"],
      slider: "Discrete steps",
      tabs: "Inspector tabs",
      tabOptions: ["Overview", "Specs", "Logs"],
      dialog: "Open dialog",
      dialogTitle: "Archive this draft?",
      dialogBody: "Controls inside the overlay inherit raised material for a slightly longer rim resonance.",
      dialogConfirm: "Confirm",
      dialogCancel: "Cancel",
      select: "Export format",
      selectPlaceholder: "Choose format",
      selectOptions: ["WAV 48 kHz", "WAV 44.1 kHz", "Manifest JSON"],
      popover: "Open popover",
      popoverBody: "Portaled menus and popovers inherit raised material so selections ring slightly longer.",
      toast: "Show toast",
      toastTitle: "Draft saved",
      toastDesc: "Changes are synced.",
      audibleControl: "Audible button",
    },

    shortcuts: [
      { keys: ["Space", "Enter"], label: "Audition focused cue" },
      { keys: ["↑", "↓", "Home", "End"], label: "Browse list silently" },
      { keys: ["F", "R"], label: "Switch flat / raised" },
      { keys: ["C"], label: "Compare flat → raised" },
      { keys: ["M"], label: "Toggle mute" },
      { keys: ["Esc"], label: "Stop playback" },
    ],
  },
};

export function getStudioCopy(lang: StudioLang): StudioCopy {
  return COPY[lang];
}
