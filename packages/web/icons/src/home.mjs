// A house: the house low, its door raised.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "system",
  zh: "首页",
  tags: ["house", "start", "dashboard", "主页"],
  parts: [
    {
      body: "M3.75 10.2a2 2 0 0 1 .72-1.54l6.25-5.25a2 2 0 0 1 2.56 0l6.25 5.25a2 2 0 0 1 .72 1.54v8.8a2 2 0 0 1-2 2H5.75a2 2 0 0 1-2-2Z",
      tone: "lo",
    },
    { body: rect(10, 14.25, 4, 6.75, 1.5) },
  ],
};
