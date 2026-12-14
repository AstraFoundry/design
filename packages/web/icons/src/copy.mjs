// Copy: a raised sheet over the low one it copies.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "actions",
  zh: "复制",
  tags: ["duplicate", "clipboard", "拷贝"],
  parts: [
    { body: rect(3, 3, 12.5, 12.5, 2.5), tone: "lo" },
    { body: rect(8.5, 8.5, 12.5, 12.5, 2.5) },
  ],
};
