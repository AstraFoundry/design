// A calendar page: its header band and today's square raised, the rings cut free.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "日历",
  tags: ["date", "schedule", "日期"],
  parts: [
    { body: rect(3.25, 5, 17.5, 15, 2.5), tone: "lo" },
    {
      body: "M3.25 7.5A2.5 2.5 0 0 1 5.75 5h12.5a2.5 2.5 0 0 1 2.5 2.5v2.25H3.25Z",
      join: true,
    },
    { body: rect(13.25, 12.75, 3.75, 3.75, 1), join: true },
    { stroke: "M8 2.75v4.25M16 2.75v4.25" },
  ],
};
