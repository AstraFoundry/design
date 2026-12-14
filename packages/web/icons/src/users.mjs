// People: one raised in front of another, low.
import { circle } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "communication",
  zh: "成员",
  tags: ["team", "people", "group", "members", "团队"],
  parts: [
    { body: circle(16, 7.5, 2.75), tone: "lo" },
    {
      body: "M12.25 18.75a4.75 4.75 0 0 1 9.5 0 1 1 0 0 1-1 1h-7.5a1 1 0 0 1-1-1Z",
      tone: "lo",
    },
    { body: circle(8.5, 8, 3.25) },
    { body: "M2.75 19.25a5.75 5.75 0 0 1 11.5 0 1 1 0 0 1-1 1h-9.5a1 1 0 0 1-1-1Z" },
  ],
};
