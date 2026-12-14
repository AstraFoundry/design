// A megaphone: a raised horn, its back and handle low.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "公告",
  tags: ["announce", "broadcast", "marketing", "广播"],
  parts: [
    { stroke: "M7.25 14.5c.1 2.2.7 4.1 1.75 5.75", tone: "lo" },
    { body: rect(3, 7, 6.5, 6.5, 2), tone: "lo" },
    {
      body: "M11.25 7a12 12 0 0 0 8.15-2.9A1 1 0 0 1 21 4.9v10.7a1 1 0 0 1-1.6.8A12 12 0 0 0 11.25 13.5Z",
    },
  ],
};
