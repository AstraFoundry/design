// A clock: a low face with raised hands.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "status",
  zh: "时间",
  tags: ["time", "history", "recent", "时钟"],
  parts: [
    { body: circle(12, 12, 8.25), tone: "lo" },
    { stroke: "M12 7.5V12l3 2", join: true },
  ],
};
