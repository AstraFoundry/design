export const FPS = 30;
export const frames = 960;
export const clamp = (n: number) => Math.min(1, Math.max(n, 0));
export const smooth = (t: number) => t * t * t * (10 + t * (-15 + 6 * t));
export const ramp = (t: number, start: number, duration: number) =>
  smooth(clamp((t - start) / duration));
export function windowed(t: number, start: number, end: number, duration = 0.42) {
  return ramp(t, start, duration) - ramp(t, end, duration);
}
export const sections = [
  { start: 0.8, end: 6.05, x: 0, y: 0, title: "导航与语音", count: 4 },
  { start: 7.45, end: 14.02, x: 0, y: 1, title: "容量与附件", count: 6 },
  { start: 15.4, end: 20.8, x: 1, y: 0, title: "日期与趋势", count: 5 },
  { start: 22.1, end: 27.7, x: 1, y: 1, title: "状态与反馈", count: 6 },
];
// The camera animates both its center and its zoom, hence the quadratic translation.
export function camera(t: number) {
  for (const s of sections) {
    const p = windowed(t, s.start, s.end, 0.84);
    if (p <= 0) continue;
    const left = s.x ? 720 + 240 * p : 240 - 240 * p;
    const top = s.y ? 525 + 165 * p : 195 - 165 * p;
    return { z: 1 + p, x: -p * left, y: -p * top };
  }
  return { z: 1, x: 0, y: 0 };
}
export const toTime = (f: number) =>
  [Math.floor(f / 1800), Math.floor(f / 30) % 60, f % 30]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
export const chapterTimes = [0, 2.4, 8.55, 16.3, 23.4, 29];
export const chapterLabels = ["全景", ...sections.map((s) => s.title), "收尾"];
