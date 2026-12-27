export type SoundGroup = "controls" | "navigation" | "objects" | "feedback" | "activity";

interface SoundLabel {
  group: SoundGroup;
  en: string;
  zh: string;
}

/** Stable action names in audition order. Labels are optional in consumer UIs. */
export const soundCatalog = {
  press: { group: "controls", en: "Press", zh: "按下" },
  release: { group: "controls", en: "Release", zh: "回弹" },
  tap: { group: "controls", en: "Tap", zh: "轻点" },
  select: { group: "controls", en: "Select", zh: "选中" },
  tick: { group: "controls", en: "Tick", zh: "刻度" },
  toggleOn: { group: "controls", en: "Switch on", zh: "开启" },
  toggleOff: { group: "controls", en: "Switch off", zh: "关闭" },
  check: { group: "controls", en: "Check", zh: "勾选" },
  uncheck: { group: "controls", en: "Uncheck", zh: "取消勾选" },
  open: { group: "navigation", en: "Open", zh: "打开浮层" },
  close: { group: "navigation", en: "Close", zh: "关闭浮层" },
  expand: { group: "navigation", en: "Expand", zh: "展开" },
  collapse: { group: "navigation", en: "Collapse", zh: "收起" },
  forward: { group: "navigation", en: "Forward", zh: "前进" },
  back: { group: "navigation", en: "Back", zh: "返回" },
  grab: { group: "objects", en: "Pick up", zh: "拾起" },
  drop: { group: "objects", en: "Drop", zh: "落下" },
  snap: { group: "objects", en: "Snap", zh: "吸附" },
  remove: { group: "objects", en: "Remove", zh: "移除" },
  undo: { group: "objects", en: "Undo", zh: "撤销" },
  success: { group: "feedback", en: "Success", zh: "成功" },
  error: { group: "feedback", en: "Error", zh: "出错" },
  warning: { group: "feedback", en: "Warning", zh: "警告" },
  info: { group: "feedback", en: "Notice", zh: "提示" },
  confirm: { group: "feedback", en: "Confirm", zh: "确认" },
  cancel: { group: "feedback", en: "Cancel", zh: "取消" },
  start: { group: "activity", en: "Start", zh: "开始" },
  finish: { group: "activity", en: "Finish", zh: "结束" },
  send: { group: "activity", en: "Send", zh: "发送" },
  receive: { group: "activity", en: "Receive", zh: "接收" },
  copy: { group: "activity", en: "Copy", zh: "复制" },
  refresh: { group: "activity", en: "Refresh", zh: "刷新" },
} as const satisfies Record<string, SoundLabel>;

export type SoundName = keyof typeof soundCatalog;
export const soundNames = Object.freeze(Object.keys(soundCatalog) as SoundName[]);
