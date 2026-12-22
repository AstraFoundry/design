import { score } from "./score.mjs";
{
  const { move } = score("cheese", 2330);
  const poses = [
    [0, 2],
    [18, 1.31],
    [34, 3.45],
    [48, 3.22],
    [61, 1.44],
    [74, 2.77],
    [100, 2],
  ];
  move(
    1,
    poses
      .map(
        ([t, h]) =>
          `${t}%{d:path("M4.519 20.008L21 20V${14.5 + h}A${h} ${h} 0 0 1 21 ${14.5 - h}V9H4.278")}`,
      )
      .join(""),
  );
  for (const [i, x, y] of [
    [3, 15, 13],
    [5, 11, 16],
    [4, 8, 13],
  ]) {
    const t = (15 - x) * 4;
    move(
      i,
      `${t}%{transform:none}${t + 13}%{transform:scale(1.48)}${t + 24}%{transform:scale(.38)}${t + 41}%{transform:scale(1.18)}${t + 57}%{transform:none}`,
      x,
      y,
    );
  }
}
// Anchor every piece to the board. The resting square is (12,21).
// A pawn advances one rank, a bishop follows its diagonal.
function play(name, poses, ms = 2410) {
  const { carry, ink } = score(name, ms);
  carry(
    poses
      .map(
        ([t, x, y, w, h, a]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${a}deg) scale(${w},${h})}`,
      )
      .join(""),
    12,
    20,
  );
  ink(
    "M7.68 21H16.32",
    "8%{opacity:0;transform:scaleX(.34)}24%,69%{opacity:.52;transform:none}84%{opacity:0;transform:scaleX(.32)}",
    12,
    21,
    1.52,
  );
}
play("chess", [
  [0, 0, 0, 1, 1, 0],
  [14, 0, 0.19, 1.12, 0.78, 0],
  [29, 0, -5.63, 0.75, 0.71, 0],
  [43, 0, -3.21, 0.83, 0.62, 0],
  [56, 0, -3.21, 0.74, 0.75, 0],
  [71, 0, -5.12, 0.81, 0.73, 0],
  [83, 0, 0.16, 1.1, 0.84, 0],
  [92, 0, 0, 0.96, 1.04, 0],
  [100, 0, 0, 1, 1, 0],
]);
play("chess-bishop", [
  [0, 0, 0, 1, 1, 0],
  [14, -1.78, 0.11, 1.03, 0.85, -8],
  [34, 4.27, -5.33, 0.73, 0.7, 7],
  [46, 4.72, -3.67, 0.81, 0.71, 0],
  [58, 4.62, -3.71, 0.72, 0.78, 0],
  [73, -0.67, -4.63, 0.81, 0.73, -11],
  [84, -1.48, 0, 1.07, 0.87, 4],
  [100, 0, 0, 1, 1, 0],
]);
