import { family, symbol } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { pose, trace } from "./score.mjs";

family(
  "folder",
  "output pause pin plus question right search share spark sparkle star symlink sync up user x",
);
{
  const { move } = symbol("output");
  move(
    [1, 2],
    "14%{transform:translate(-.39px,.39px) scale(.81)}36%{transform:translate(.69px,-.69px) scale(.78)}54%{transform:translate(-.27px,.27px) scale(.88)}74%{transform:translate(.51px,-.51px) scale(.92)}",
    12,
    12,
  );
}
{
  const { move } = symbol("symlink");
  trace(move, 1, 17, 32);
  move(
    2,
    "14%,36%{transform:translateX(-1.7px) scale(.4);opacity:0}52%{transform:translateX(.45px);opacity:1}64%{transform:translateX(-.18px)}77%{transform:none}",
    14,
    11.6,
  );
}
{
  const { move } = symbol("user");
  move(
    1,
    "15%{transform:scaleX(.53)}33%{transform:scaleX(1.09)}53%{transform:scaleX(.78)}74%{transform:none}",
    12,
    14,
  );
  move(
    2,
    "15%{transform:translate(-.56px,.16px) scale(.7)}34%{transform:translate(.44px,-.44px)}53%{transform:translate(.32px,.07px) scale(.74)}73%{transform:translate(-.34px,-.28px)}",
  );
}
// Step the back tab up first. The front pocket follows and telescopes
// to the lower right. Terminate the rear edge on the front tab.
hinged(
  "folders",
  "alert check clock cog down heart lock minus plus right search sparkle star sync up x",
  [
    [0, 1.57, 4.94, 4.36, 2.06],
    [14, 1.5, 4.81, 4.14, 1.34],
    [33, 3.26, 6.27, 5.94, 2.49],
    [47, 3.14, 6.28, 5.77, 2.04],
    [65, 1.43, 4.77, 4.05, 1.88],
    [78, 2.04, 5.42, 4.63, 2.25],
    [100, 1.57, 4.94, 4.36, 2.06],
  ],
  (x, y, u, v) => [
    `M${u} ${y}V${v + 1.47}Q${u} ${v} ${u + 1.67} ${v}H${u + 2.45}C${u + 3.96} ${v} ${u + 3.63} ${v + 1.98} ${u + 5.07} ${v + 1.98}H12.58Q14.48 ${v + 1.98} 14.48 ${v + 4.11}V7.21`,
    `M7.23 14.13H${x + 2.04}Q${x} 14.13 ${x} 12.09V${y + 1.82}Q${x} ${y} ${x + 1.82} ${y}H${x + 3.08}C${x + 4.58} ${y} ${x + 4.11} ${y + 2.1 - (y - 4.94) * 0.74} ${x + 5.87} ${y + 2.1 - (y - 4.94) * 0.74}H10.8`,
  ],
);
// Slide the freezer door into its right pocket. The handle is attached to
// the door, while the inside shelf is revealed behind it.
{
  const door = [
    [0, 2.58],
    [13, 2.68],
    [34, 8.06],
    [49, 7.88],
    [67, 2.58],
    [79, 3.76],
    [100, 2.58],
  ];
  const { move, ink } = family("fridge", "check lock plus", {
    drawing:
      '<path d="M7.19 14.32H4.57Q2.58 14.32 2.58 12.33V3.67Q2.58 1.68 4.57 1.68H11.43Q13.42 1.68 13.42 3.67V7.42H2.58M4.97 9.97V11.86"/><path d="M2.58 7.42V3.67Q2.58 1.68 4.57 1.68"/><path d="M4.97 3.96V5.21"/>',
  });
  move(
    2,
    door
      .map(([t, x]) => `${t}%{d:path("M${x} 7.42V3.67Q${x} 1.68 ${x + 1.99} 1.68")}`)
      .join(""),
  );
  move(3, door.map(([t, x]) => `${t}%{transform:translateX(${x - 2.58}px)}`).join(""));
  ink(
    "M2.58 4.88H5.89",
    "21%,62%{opacity:0;transform:scaleX(0)}34%,49%{opacity:1;transform:scaleX(1)}",
    2.58,
    4.88,
  );
}
{
  const { move } = family("fries", "plus", {
    drawing:
      '<path d="M2.17 7.56Q7.92 9.02 13.67 7.56M2.17 7.56L3.46 14.08H7.21M5.04 11.21H7.02"/><path d="M4.12 7.91L3.19 3.66"/><path d="M7.68 8.21V2.04"/><path d="M11.29 7.99L12.19 3.27"/>',
  });
  for (const [i, x, y, k] of [
    [2, 4.12, 7.91, 0],
    [3, 7.68, 8.21, 8],
    [4, 11.29, 7.99, 16],
  ]) {
    move(
      i,
      `${12 + k}%{transform:rotate(7deg) scaleY(.63)}${27 + k}%{transform:rotate(-6deg) scaleY(1.1)}${42 + k}%{transform:rotate(4deg) scaleY(.81)}${59 + k}%{transform:none}`,
      x,
      y,
    );
  }
}
{
  // Raise and lower the entire top face as a unit. Only the side
  // lengths and the centre post change.
  const { move } = pose(
    "frustum-plus",
    2580,
    [
      [0, 0],
      [13, 1.6],
      [33, 4.13],
      [51, 1.46],
      [67, 2.84],
      [82, -0.53],
      [100, 0],
    ],
    (y) => [
      `M12.841 21.309a1.945 1.945 0 0 1 -1.682 0l-7.035 -3.365a1.99 1.99 0 0 1 -1.064 -2.278l2.538 ${-10.158 + y}a1.98 1.98 0 0 1 1.11 -1.328l4.496 -2.01a1.95 1.95 0 0 1 1.59 0l4.496 2.01c.554 .246 .963 .736 1.112 1.328l1.67 ${6.683 - y}`,
      `M18 ${4.82 + y}l-5.198 2.324a1.963 1.963 0 0 1 -1.602 0l-5.2 -2.325`,
      `M12 ${7.32 + y}v${14.18 - y}`,
    ],
  );
  trace(move, 4, 26, 18);
  trace(move, 5, 46, 18);
}
hinged(
  "fuel",
  "check clock",
  [
    [0, 5.21, 0],
    [16, 7.31, 0.89],
    [32, 6.42, 1.59],
    [49, 5.44, 1.28],
    [64, 4.34, 0.27],
    [81, 5.58, -0.32],
    [100, 5.21, 0],
  ],
  (y, h) => [
    "M7.28 13.96H4.28Q2.07 13.96 2.07 11.75V4.27Q2.07 2.06 4.28 2.06H7.06Q9.27 2.06 9.27 4.27V7.31",
    `M2.07 ${y}H9.27`,
    `M9.27 7.31H12.86Q14.17 7.31 14.17 5.83V${3.32 + h}L12.29 ${1.73 + h}`,
  ],
);
{
  const { move, ink } = family("game-cartridge", "check plus star", {
    drawing:
      '<path d="M7.18 13.88H2.33V4.36L4.57 2.12H13.67V7.23"/><rect x="5.18" y="4.53" width="5.64" height="2.91" rx=".92"/><path d="M4.79 10.83H7.07"/>',
  });
  move(
    [1, 2, 3],
    "14%{transform:translateY(-.76px)}35%,49%{transform:translateY(1.04px) scale(.84)}69%{transform:translateY(-.57px)}82%{transform:translateY(.29px)}",
    7.22,
    8,
  );
  ink(
    "M3.51 1.84H12.49",
    "29%,55%{opacity:0;transform:scaleX(.38)}36%,48%{opacity:1;transform:scaleX(1)}",
    8,
    1.84,
  );
}
