// Failure: a low disc with a raised cross.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "失败",
  tags: ["error", "failed", "clear", "status", "错误"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { stroke: "M9.25 9.25l5.5 5.5M14.75 9.25l-5.5 5.5", width: 2.5, join: true },
  ],
};
