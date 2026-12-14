// A magnifying glass: the lens in the low tone inside a raised rim and handle.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "actions",
  zh: "搜索",
  tags: ["find", "magnifier", "lookup", "查找"],
  parts: [
    { body: circle(10.5, 10.5, 6), tone: "lo" },
    { stroke: circle(10.5, 10.5, 6.5), join: true },
    { stroke: "M15.6 15.6 20 20", width: 2.5, join: true },
  ],
};
