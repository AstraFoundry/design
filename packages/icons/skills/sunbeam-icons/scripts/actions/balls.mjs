import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };

const round = (x) => +x.toFixed(3);
const rise = "cubic-bezier(.33,.66,.67,1)",
  fall = "cubic-bezier(.33,0,.67,.34)";

// Keep seams in the ball's local coordinates. The outer group translates
// and absorbs the impact, while the inner drawing spins independently.
// Each pose gives time, horizontal travel, clearance over the floor,
// horizontal and vertical radius scales and the next segment's easing.
function ball(kind, ms, poses, rotation) {
  const name = "ball-" + kind;
  const { carry, move } = score(name, ms);
  const count = outline[name].match(/<path /g).length;
  carry(
    poses
      .map(([t, x, h, w, k, ease = "ease-in-out"]) => {
        const dy = round(9 - 9 * k - h);
        return `${t}%{transform:translate(${x}px,${dy}px) scale(${w},${k});animation-timing-function:${ease}}`;
      })
      .join(""),
    12,
    12,
  );
  move(
    Array.from({ length: count }, (_, i) => i + 1),
    rotation
      .map(
        ([t, r, ease = "linear"]) =>
          `${t}%{transform:rotate(${r}deg);animation-timing-function:${ease}}`,
      )
      .join(""),
    12,
    12,
  );
}

// Two dribbles. The second one loses height and air time.
ball(
  "basketball",
  2440,
  [
    [0, 0, 0, 1, 1],
    [12, -0.55, 0, 0.75, 0.58, rise],
    [31, -0.13, 8.15, 0.61, 0.61, fall],
    [49, 0.41, 0, 0.61, 0.61],
    [52, 0.46, 0, 0.72, 0.51, rise],
    [66, 0.85, 4.8, 0.68, 0.68, fall],
    [79, 0.53, 0, 0.68, 0.68],
    [83, 0.48, 0, 0.81, 0.64],
    [100, 0, 0, 1, 1],
  ],
  [
    [0, 0, "ease-in"],
    [12, -15],
    [51, 190],
    [81, 316, "ease-out"],
    [100, 360],
  ],
);

// A lob followed by a quick change of spin on the return.
ball(
  "tennis",
  2270,
  [
    [0, 0, 0, 1, 1],
    [13, -4.33, 1.67, 0.61, 0.61, rise],
    [29, -1.52, 9.65, 0.54, 0.54, fall],
    [48, 4.73, 0, 0.58, 0.58],
    [51, 4.95, 0, 0.62, 0.49, rise],
    [64, 0.86, 5.84, 0.58, 0.58, fall],
    [77, -3.98, 0, 0.62, 0.62],
    [81, -3.9, 0, 0.69, 0.56],
    [100, 0, 0, 1, 1],
  ],
  [
    [0, 0, "ease-in"],
    [13, -49],
    [49, 222, "ease-out"],
    [54, 235],
    [80, -33, "ease-out"],
    [100, 0],
  ],
);

// Draw back, strike diagonally, drop and roll back along the turf.
ball(
  "football",
  2380,
  [
    [0, 0, 0, 1, 1],
    [17, -4.51, 0, 0.62, 0.62],
    [23, -4.8, 0, 0.63, 0.54, rise],
    [45, 0.94, 8.24, 0.59, 0.59, fall],
    [63, 4.61, 0, 0.61, 0.61],
    [67, 4.34, 0, 0.7, 0.55],
    [85, 1.04, 0, 0.86, 0.86],
    [100, 0, 0, 1, 1],
  ],
  [
    [0, 0, "ease-out"],
    [22, -38, "ease-in"],
    [35, 98],
    [64, 400, "ease-out"],
    [85, 367],
    [100, 360],
  ],
);

// The set hangs above the net before a steep spike.
ball(
  "volleyball",
  2350,
  [
    [0, 0, 0, 1, 1],
    [14, -2.68, 0, 0.74, 0.64, rise],
    [38, -2.25, 8.71, 0.56, 0.56, fall],
    [49, -1.42, 8.21, 0.57, 0.57, "ease-in"],
    [64, 4.44, 0, 0.61, 0.61],
    [67, 4.61, 0, 0.67, 0.55, rise],
    [80, 1.68, 4.51, 0.7, 0.7, fall],
    [94, 0, 0, 0.92, 0.92],
    [100, 0, 0, 1, 1],
  ],
  [
    [0, 0, "ease-in"],
    [14, -16, "ease-out"],
    [46, 41, "ease-in"],
    [64, 228, "ease-out"],
    [92, 359],
    [100, 360],
  ],
);

// A curveball comes across the plate. No deformation at the apex.
ball(
  "baseball",
  2170,
  [
    [0, 0, 0, 1, 1],
    [16, -4.1, 3.41, 0.65, 0.65],
    [31, -4.86, 7.83, 0.5, 0.5],
    [46, 0.05, 8.88, 0.52, 0.52],
    [60, 4.84, 3.52, 0.62, 0.62],
    [76, 1.2, 0.42, 0.85, 0.85],
    [100, 0, 0, 1, 1],
  ],
  [
    [0, 0, "ease-in"],
    [24, 78],
    [64, 610, "ease-out"],
    [100, 720],
  ],
);

{
  const { carry, move } = score("ball-bowling", 2470);
  // No bounce. Roll through the distance travelled at the current radius.
  const poses = [
    [0, 0, 1],
    [16, -3.61, 0.72],
    [30, -5.1, 0.56],
    [57, 5.1, 0.56],
    [70, 3.61, 0.72],
    [86, 0, 1],
    [100, 0, 1],
  ];
  let angle = 0;
  const spin = poses
    .map(([t, x, k], i) => {
      if (i) {
        const [, u, l] = poses[i - 1];
        angle += (x - u) / ((9 * (k + l)) / 2);
      }
      return `${t}%{transform:rotate(${round(angle)}rad)}`;
    })
    .join("");
  move([2, 3, 4], spin, 12, 12);
  carry(
    poses
      .map(
        ([t, x, k]) =>
          `${t}%{transform:translate(${x}px,${round(9 - 9 * k)}px) scale(${k})}`,
      )
      .join(""),
    12,
    12,
  );
}
{
  const { carry } = score("ball-american-football", 2460);
  // The oval turns end over end and rocks on its nose after landing.
  carry(
    "13%{transform:translate(-2.3px,2px) rotate(-32deg) scale(.73)}22%{transform:translate(-3.2px,2.92px) rotate(-44deg) scale(.61)}44%{transform:translate(.14px,-4.07px) rotate(138deg) scale(.58)}64%{transform:translate(3.24px,3.3px) rotate(313deg) scale(.63)}76%{transform:translate(1.43px,1.21px) rotate(388deg) scale(.77)}89%{transform:translate(-.47px,.32px) rotate(347deg) scale(.91)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
