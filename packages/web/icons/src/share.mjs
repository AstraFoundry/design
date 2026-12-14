// Share: an arrow leaving an open box.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "actions",
  zh: "分享",
  tags: ["send", "export", "转发"],
  parts: [
    { body: rect(4.5, 10, 15, 10.75, 2.5), tone: "lo" },
    { stroke: "M12 15V3.75M8 7.5l4-4 4 4" },
  ],
};
