// Information: a low disc with a raised i.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "信息",
  tags: ["about", "help", "status", "说明"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { stroke: "M12 11.5v4.75", width: 2.5, join: true },
    { body: circle(12, 7.5, 0.5), join: true },
  ],
};
