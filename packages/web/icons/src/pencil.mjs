// A pencil: a raised shaft, its point and its eraser low.
import { rounded, turn } from "../lib/geometry.mjs";

const shape = (points, r) => rounded(turn(points, 12, 12, -45), r, true);

export default {
  kind: "object",
  category: "actions",
  zh: "编辑",
  tags: ["edit", "write", "rename", "修改"],
  parts: [
    {
      body: shape(
        [
          [-5, -2],
          [-9, 0],
          [-5, 2],
        ],
        [0.4, 0.8, 0.4],
      ),
      tone: "lo",
    },
    {
      body: shape(
        [
          [-4.25, -2],
          [5.75, -2],
          [5.75, 2],
          [-4.25, 2],
        ],
        0.4,
      ),
    },
    {
      body: shape(
        [
          [7.25, -2],
          [8.25, -2],
          [9.25, -1],
          [9.25, 1],
          [8.25, 2],
          [7.25, 2],
        ],
        0.6,
      ),
      tone: "lo",
    },
  ],
};
