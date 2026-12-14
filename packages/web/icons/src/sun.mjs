// The sun: a raised disc in a ring of low rays.
import { circle, polar } from "../lib/geometry.mjs";

const rays = Array.from({ length: 8 }, (_, k) => {
  const [x1, y1] = polar(12, 12, 8, k * 45 - 90);
  const [x2, y2] = polar(12, 12, 9.75, k * 45 - 90);
  return `M${x1} ${y1}L${x2} ${y2}`;
}).join("");

export default {
  kind: "object",
  category: "system",
  zh: "浅色",
  tags: ["light", "day", "theme", "亮色"],
  parts: [{ stroke: rays, tone: "lo" }, { body: circle(12, 12, 4) }],
};
