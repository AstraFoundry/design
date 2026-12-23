import { family } from "./badges.mjs";
import { hinged } from "./pockets.mjs";
import { score } from "./score.mjs";
import { destination } from "./destinations.mjs";
import { liftBags } from "./parcels.mjs";
family("shopping-bag", "search star x");
liftBags("pin plus question share up");

// Roll into view, tilt back on the axle and settle. The basket and
// the wheel share a pivot, while the corner result writes independently.
const roll =
  "14%{transform:translateX(-.62px) rotate(-5deg) scale(.92)}34%{transform:translate(.44px,-1.83px) rotate(-3deg) scale(.84)}49%{transform:translate(-.21px,-.62px) rotate(-6deg) scale(.91)}70%{transform:translate(.12px,-1.06px) rotate(-3deg) scale(.94)}83%{transform:translateX(-.48px) rotate(-4deg) scale(.96)}";
for (const mark of "bolt check code cog dollar down exclamation flame key minus pause pin plus question search share spark star up".split(
  " ",
)) {
  const { move, ink } = score("shopping-cart-" + mark, 2540);
  const line = ["check", "minus", "plus"].includes(mark);
  const split = ["flame", "key", "spark"].includes(mark);
  const x = line ? 8 : 6,
    y = line ? 20.25 : 19;
  move(split ? [1, 2, 3, 4] : [1, 2, 3], roll, x, y);
  ink(
    "M1.32 10.34H2.55",
    "18%,51%{opacity:0;transform:scaleX(.17)}31%,39%{opacity:1;transform:none}",
    1.32,
    10.34,
    1.6,
  );
  if (mark === "plus")
    move(
      4,
      "18%{transform:scale(.32,1)}39%{transform:scale(1,.33)}62%{transform:scale(.53,1)}81%{transform:scale(1,.72)}",
      18,
      18,
    );
  else if (mark === "minus")
    move(
      4,
      "19%{transform:scaleX(.34)}38%{transform:translateY(1.23px)}61%{transform:translateY(-.23px) scaleX(.54)}",
    );
  else if (mark !== "check") destination(move, mark, split ? 5 : 4);
}
{
  const { move } = family("shopping-cart", "alert clock heart x", {
    drawing:
      '<path d="M1.96 2.55H2.47Q3.78 2.55 3.78 3.86V10.67Q3.78 11.33 4.44 11.33H7.16M3.78 4.67H12.46Q13.81 4.67 13.81 6.02V7.21"/><circle cx="5.19" cy="13.78" r=".88"/>',
  });
  move(
    [1, 2],
    "14%{transform:translateX(-.64px) rotate(-3deg) scale(.93)}36%{transform:translateX(.19px) rotate(-3deg) scale(1.01)}51%{transform:translateX(-.31px) rotate(-7deg) scale(.97)}74%{transform:translateX(.03px) rotate(-2deg)}",
    5.19,
    13.78,
  );
}
hinged(
  "shortcut",
  "cog plus",
  [
    [0, 9.49, 5.89],
    [15, 8.44, 6.73],
    [36, 10.94, 5.36],
    [55, 8.96, 6.17],
    [73, 10.46, 5.62],
    [100, 9.49, 5.89],
  ],
  (x, y) => [
    "M7.22 13.78H5.84Q2.22 13.78 2.22 10.16V5.84Q2.22 2.22 5.84 2.22H10.16Q13.78 2.22 13.78 5.84V7.23",
    `M5.13 10.74V${y + 1.62}Q5.13 ${y} 6.75 ${y}H${x}M${x - 1.51} ${y - 1.51}L${x} ${y}L${x - 1.51} ${y + 1.51}`,
  ],
);
{
  const { move } = family("signal", "alert check off x", {
    drawing: (_, mark) => {
      const off = mark === "off";
      return [1.72, 5.89, 10.06, 14.23]
        .map((x, j) => {
          const y = j > 1 && !off ? 7.23 : 14.07;
          return `<g transform="translate(${x} ${y})"><path d="M0 0V${[10.89, 7.83, 4.71, 1.77][j] - y}"/></g>`;
        })
        .join("");
    },
  });
  for (let j = 0; j < 4; j++)
    move(
      j + 1,
      `${10 + 6 * j}%,${43 + 6 * j}%{transform:scaleY(.34)}${25 + 6 * j}%,${59 + 6 * j}%{transform:none}`,
      0,
      0,
    );
}
{
  const { move } = family("sim-card", "alert check lock x", {
    drawing:
      '<path d="M7.22 14.13H5.62Q2.63 14.13 2.63 11.14V4.86Q2.63 1.87 5.62 1.87H9.72L13.37 5.52V7.21"/><rect x="5.04" y="5.38" width="3.09" height="3.11" rx=".91"/><path d="M6.585 8.49V11.17"/>',
  });
  move(
    [2, 3],
    "17%{transform:translateY(1.52px)}39%{transform:translateY(-1.48px)}57%{transform:translateY(.81px)}73%{transform:translateY(-.48px)}",
    6.68,
    7,
  );
}
{
  const { move } = family("siren", "off");
  move(1, "17%,49%{transform:translateX(-2.31px)}33%,68%{transform:translateX(2.31px)}");
  for (let j = 0; j < 3; j++)
    move(
      2 + j,
      `${9 + 6 * j}%,${42 + 6 * j}%{opacity:.17;transform:scale(.51)}${20 + 6 * j}%,${53 + 6 * j}%{opacity:1;transform:scale(1.47)}`,
    );
}
