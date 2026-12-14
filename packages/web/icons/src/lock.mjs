// A padlock: a raised shackle over a low body with a keyhole.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "锁定",
  tags: ["secure", "private", "password", "安全"],
  parts: [
    { stroke: "M8 11.5V8a4 4 0 0 1 8 0v3.5" },
    { body: rect(4.5, 11, 15, 9.25, 2.5), tone: "lo" },
    { body: rect(11.1, 14, 1.8, 3.25, 0.9), join: true },
  ],
};
