import { family } from "./badges.mjs";
import { paper } from "./paperwork.mjs";
import { trace } from "./score.mjs";

family("file-audio", "star sync up x");
family("file", "bolt check clock cog");
export const variants =
  "alert check clock down heart info lock minus plus right search sparkle star sync up x";
{
  // A price marker leads the line through the trough and up the final
  // slope. Repeated vertices keep the unrevealed edges at the tip.
  const series = [
    [0, 5.89, 6.94, 7.94, 8.11, 10.13, 4.67],
    [14, 4.38, 10.53, 4.38, 10.53, 4.38, 10.53],
    [27, 5.89, 6.94, 5.89, 6.94, 5.89, 6.94],
    [39, 5.89, 6.94, 7.94, 8.11, 7.94, 8.11],
    [55, 5.89, 6.94, 7.94, 8.11, 10.13, 4.33],
    [67, 6.04, 7.83, 7.36, 8.55, 9.54, 6.25],
    [81, 5.73, 6.51, 7.75, 7.55, 10.11, 4.61],
    [100, 5.89, 6.94, 7.94, 8.11, 10.13, 4.67],
  ];
  const { move, dot } = family("file-chart", variants, {
    drawing: paper + '<path d="M4.38 10.53L5.89 6.94L7.94 8.11L10.13 4.67"/>',
  });
  move(
    2,
    series
      .map(
        ([t, x, y, u, v, a, b]) =>
          `${t}%{d:path("M4.38 10.53L${x} ${y}L${u} ${v}L${a} ${b}")}`,
      )
      .join(""),
  );
  dot(
    0,
    0,
    0.9,
    series
      .map(
        ([t, , , , , x, y]) =>
          `${t}%{opacity:${t > 0 && t < 81 ? 1 : 0};transform:translate(${x}px,${y}px)}`,
      )
      .join(""),
  );
}
{
  // The brackets spread before the caret appears. Pin the baseline
  // of the cursor instead of letting it float with either bracket.
  const { move, ink } = family("file-code", variants, {
    drawing:
      paper +
      '<path d="M6.25 5.01L4.54 6.74L6.25 8.47"/><path d="M8.64 5.01L10.35 6.74L8.64 8.47"/>',
  });
  for (const [i, d] of [
    [2, -1],
    [3, 1],
  ]) {
    move(
      i,
      `13%{transform:translateX(${d * -0.26}px) scale(.89)}27%,61%{transform:translateX(${d * 0.75}px) scale(.82)}72%{transform:translateX(${d * -0.24}px)}83%{transform:translateX(${d * 0.24}px)}`,
    );
  }
  ink(
    "M7.44 5.41V8.07",
    "22%{opacity:0}28%,37%{opacity:1}42%,46%{opacity:0}51%,58%{opacity:1}63%{opacity:0}",
    7.44,
    8.07,
    1.04,
  );
}
{
  // Remove the old line, then write the replacement and its plus
  // stroke. The lower line returns after the pen lifts.
  const { move } = family("file-diff", "alert check", {
    drawing:
      paper +
      '<path d="M4.68 6.28H8.87"/><path d="M6.775 4.28V8.28"/><path d="M4.49 11.13H7.18"/>',
  });
  trace(move, 2, 20, 18);
  trace(move, 3, 40, 19);
  move(
    4,
    "14%{transform:translateY(-.81px) scaleX(.46)}29%{transform:translateY(-.51px) scaleX(.93)}45%{transform:scaleX(.27)}60%{transform:translateY(.32px) scaleX(1.04)}79%{transform:translateY(-.18px) scaleX(.89)}",
  );
}
