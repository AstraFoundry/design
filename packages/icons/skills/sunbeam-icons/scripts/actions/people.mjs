import { score } from "./score.mjs";
// Two half strides are identical silhouettes with opposite limbs leading.
// Sample a support phase and a passing phase between each contact. The
// hands swing against the advancing knee and share the shoulder joint.
// Poses: time, head lift, shoulder, hip, hands & elbows, feet & knees.
const run = [
  [
    0,
    0,
    [13.1, 8.7],
    [10.35, 14.75],
    [5.95, 10.35, 8.7, 8.15, 15.85, 11.45, 19.15, 10],
    [4.85, 17.85, 8.15, 18.4, 14.75, 17.5, 13.65, 22],
  ],
  [
    25,
    0.69,
    [12.95, 9.4],
    [10.83, 15.42],
    [7.69, 13.27, 9.48, 10.18, 14.35, 12.71, 17.56, 11.87],
    [6.63, 21.11, 10.67, 19.41, 13.38, 18.71, 10.39, 22.04],
  ],
  [
    49,
    0.08,
    [13.44, 8.78],
    [10.96, 14.83],
    [9.55, 14.01, 10.03, 10.76, 14.94, 12.37, 18.04, 11.76],
    [12.13, 21.04, 14.53, 17.13, 9.32, 18.82, 6.42, 21.94],
  ],
  [
    73,
    -0.48,
    [13.3, 8.19],
    [10.29, 14.21],
    [6.43, 12.13, 9.02, 9.46, 14.48, 11.7, 17.82, 11.04],
    [17.83, 18.97, 14.84, 15.71, 7.51, 17.39, 3.67, 19.15],
  ],
];
const walk = [
  [
    0,
    0,
    [12.8, 8.95],
    [11.2, 14.75],
    [7.05, 13.1, 9, 10.1, 15.6, 11.75, 17.5, 14.2],
    [6.5, 22, 9, 18.35, 14.6, 18.05, 15.7, 22],
  ],
  [
    27,
    0.38,
    [12.64, 9.36],
    [11.4, 15.17],
    [8.01, 14.33, 9.54, 11.24, 15, 12.18, 16.61, 15.13],
    [7.79, 21.33, 11.27, 19.12, 13.95, 18.18, 13.18, 22],
  ],
  [
    53,
    -0.44,
    [12.55, 8.56],
    [11.43, 14.32],
    [9.16, 14.33, 10.4, 11.58, 14.42, 11.59, 16.36, 14.36],
    [11.94, 20.16, 15.1, 16.92, 10.8, 18.35, 9.41, 22],
  ],
  [
    78,
    -0.27,
    [12.53, 8.7],
    [11.35, 14.51],
    [7.83, 13.95, 9.3, 10.58, 15.17, 11.31, 16.85, 14.1],
    [15.42, 21.03, 14.66, 17.61, 10.04, 18.33, 7.43, 21.84],
  ],
];
for (const fast of [false, true]) {
  const { move } = score(fast ? "person-running" : "person-walking", fast ? 1860 : 2310);
  const phases = fast ? 6 : 4,
    heads = [],
    bodies = [];
  function pose([p, lift, shoulder, hip, arms, legs], step) {
    const t = +((step * 100 + p) / phases).toFixed(3);
    const joint = (pair) => pair.join(" ");
    // Preserve a little visible width between the elbows in profile.
    // Swap leg order each stride so the forward foot can pass the hip.
    const limbs = ([ax, ay, bx, by, cx, cy, dx, dy], pivot, reverse = false) => {
      const first = [ax, ay],
        second = [bx, by],
        third = [cx, cy],
        fourth = [dx, dy];
      const points = [first, second, pivot, third, fourth];
      return "M" + (reverse ? points.reverse() : points).map(joint).join("L");
    };
    const body =
      limbs(arms, shoulder) +
      "M" +
      joint(shoulder) +
      "L" +
      joint(hip) +
      limbs(legs, hip, step % 2);
    heads.push(`${t}%{transform:translateY(${lift}px);animation-timing-function:linear}`);
    bodies.push(`${t}%{d:path("${body}");animation-timing-function:linear}`);
  }
  const poses = fast ? run : walk;
  for (let i = 0; i < phases; i++) for (const frame of poses) pose(frame, i);
  pose(poses[0], phases);
  move(1, heads.join(""));
  move(2, bodies.join(""));
}
{
  const { move } = score("person-standing", 2470);
  // Stretch up from the planted feet, then relax the shoulders.
  const poses = [
    [0, 0, 7, 14],
    [17, 1.1, 8, 15],
    [46, -0.41, 5.19, 5.87],
    [58, -0.39, 5.47, 5.43],
    [78, 0.52, 6.4, 13],
    [100, 0, 7, 14],
  ];
  move(1, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(
    2,
    poses
      .map(
        ([t, y, x, v]) =>
          `${t}%{d:path("M${x} ${v}L12 ${9.5 + y}L${24 - x} ${v}M12 ${9.5 + y}L12 15M8 22L12 15L16 22")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("person-waving", 1980, { separateStrokes: true });
  move(
    1,
    "19%,48%{transform:translate(-.54px,.3px)}33%,65%{transform:translateX(.41px)}",
    12,
    3.5,
  );
  move(
    3,
    "16%,46%{transform:rotate(36deg)}31%,62%{transform:rotate(-28deg)}77%{transform:rotate(19deg)}89%{transform:rotate(-8deg)}",
    16.75,
    7,
  );
}
{
  const { move } = score("pet-food-bag", 2220, { separateStrokes: true });
  // The tied top stays closed as the bag expands and the face smiles.
  move(
    1,
    '0%,100%{d:path("M4 2H12L11 5Q15 13 12 14H4Q1 13 5 5Z")}17%{d:path("M4 2H12L11 5Q12 13 11.5 14H4.5Q4 13 5 5Z")}41%,66%{d:path("M4 2H12L11 5Q17 13 12.5 14H3.5Q-1 13 5 5Z")}',
  );
  move(
    [3, 4],
    "23%,71%{transform:scaleY(.14)}42%,58%{transform:translateY(-.48px) scale(1.21)}",
    8,
    8,
  );
  move(
    5,
    '0%,100%{d:path("M7 11Q8 9.5 9 11")}36%,67%{d:path("M6.5 10.4Q8 13.1 9.5 10.4")}',
  );
}
{
  const { move } = score("petri-dish", 2600);
  // A swirl carries the spots around the dish while the reflection stays still.
  move(
    [2, 3, 4],
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
