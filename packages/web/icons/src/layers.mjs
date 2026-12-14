// Layers: a raised sheet over two low ones.
import { rounded } from "../lib/geometry.mjs";

export default {
  kind: "object",
  category: "files",
  zh: "图层",
  tags: ["stack", "levels", "material", "层级"],
  parts: [
    { stroke: "M3.25 12.25 12 16.75l8.75-4.5M3.25 16.5 12 21l8.75-4.5", tone: "lo" },
    {
      body: rounded(
        [
          [12, 3],
          [20.5, 7.5],
          [12, 12],
          [3.5, 7.5],
        ],
        1,
        true,
      ),
    },
  ],
};
