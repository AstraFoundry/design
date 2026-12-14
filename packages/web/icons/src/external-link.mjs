// An external link: a raised arrow leaving a low box.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "navigation",
  zh: "外部链接",
  tags: ["open", "new tab", "outside", "新窗口"],
  parts: [
    { body: rect(3.25, 7.25, 13.5, 13.5, 2.5), tone: "lo" },
    { stroke: "M14 3.25h6.75V10M20.75 3.25 11 13" },
  ],
};
