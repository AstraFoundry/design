// Success: a low disc with a raised check.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "成功",
  tags: ["done", "complete", "ok", "status", "通过"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { stroke: "M8.25 12.25l2.5 2.5 5-5", width: 2.5, join: true },
  ],
};
