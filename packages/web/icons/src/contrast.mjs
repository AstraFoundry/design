// Contrast: a disc half low, half raised.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "system",
  zh: "对比度",
  tags: ["theme", "appearance", "light and dark", "主题"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { body: "M12.5 3.75a8.25 8.25 0 0 1 0 16.5Z" },
  ],
};
