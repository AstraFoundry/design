// A gear with its hub cut through.
import { circle, gear } from "../lib/geometry.mjs";

export default {
  kind: "object",
  zh: "设置",
  tags: ["preferences", "gear", "options", "偏好"],
  parts: [{ body: gear(12, 12), tone: "lo" }, { body: circle(12, 12, 2.6) }],
};
