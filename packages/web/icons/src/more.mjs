// Three dots: more actions.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "symbol",
  category: "navigation",
  zh: "更多",
  tags: ["ellipsis", "overflow", "actions", "更多操作"],
  parts: [{ body: `${circle(5, 12, 1)}${circle(12, 12, 1)}${circle(19, 12, 1)}` }],
};
