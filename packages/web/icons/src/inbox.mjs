// An inbox: a raised tray under the low back of the box.
import { rounded } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "收件箱",
  tags: ["mail", "messages", "tray", "邮件"],
  parts: [
    {
      body: rounded(
        [
          [3.25, 11.5],
          [5.75, 4.5],
          [18.25, 4.5],
          [20.75, 11.5],
        ],
        [0, 1.6, 1.6, 0],
        true,
      ),
      tone: "lo",
    },
    {
      body: "M3 12h4.36a1.2 1.2 0 0 1 .95.47l.9 1.16a1.2 1.2 0 0 0 .95.47h3.68a1.2 1.2 0 0 0 .95-.47l.9-1.16a1.2 1.2 0 0 1 .95-.47H21v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
    },
  ],
};
