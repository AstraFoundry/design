// A folder: its back with the tab in the low tone, the front flap raised and a
// little wider, so that the gap it cuts leaves no sliver of the back.
import { rect } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "文件夹",
  tags: ["directory", "files", "目录"],
  parts: [
    {
      body: "M3 17.5V6.5a2 2 0 0 1 2-2h3.17a2 2 0 0 1 1.66.89l.84 1.22a2 2 0 0 0 1.66.89H19.75a1.25 1.25 0 0 1 1.25 1.25v8.75a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
      tone: "lo",
    },
    { body: rect(2.5, 10.5, 19, 9, 2) },
  ],
};
