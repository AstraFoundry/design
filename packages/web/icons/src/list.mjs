// A bulleted list.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "symbol",
  category: "text",
  zh: "列表",
  tags: ["bullets", "items", "条目"],
  parts: [
    { body: `${circle(4, 6, 0.5)}${circle(4, 12, 0.5)}${circle(4, 18, 0.5)}` },
    { stroke: "M8.5 6H20M8.5 12H20M8.5 18H20" },
  ],
};
