// The moon: a raised crescent, the rest of the disc low.
import { circle, crescent } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "system",
  zh: "深色",
  tags: ["dark", "night", "theme", "暗色"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { body: crescent(12, 12, 8.25, 16.25, 7.75, 6.25) },
  ],
};
