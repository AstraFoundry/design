// A globe: a low disc inside a raised rim, meridian and equator.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "网站",
  tags: ["web", "world", "internet", "language", "地球"],
  parts: [
    { body: circle(12, 12, 8), tone: "lo" },
    { stroke: circle(12, 12, 8.5), join: true },
    {
      stroke: "M12 3.5a4 8.5 0 0 0 0 17a4 8.5 0 0 0 0-17ZM3.5 12h17",
      join: true,
    },
  ],
};
