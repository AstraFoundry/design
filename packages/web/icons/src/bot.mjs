// A bot: a raised head with knocked-out eyes, its antenna and ears low.
import { circle, rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "智能体",
  tags: ["agent", "ai", "assistant", "robot", "机器人"],
  parts: [
    { stroke: "M12 8.5V5M2.75 13.25v3M21.25 13.25v3", tone: "lo" },
    { body: circle(12, 4.25, 1), tone: "lo", join: true },
    { body: rect(5, 8.75, 14, 11.25, 3) },
    { mark: "M9.25 13.5v1.75M14.75 13.5v1.75", width: 2 },
  ],
};
