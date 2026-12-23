import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { carry, ink } = score("ship", 2480);
  carry(
    "17%{transform:translate(-2.05px,-.4px) rotate(7deg) scale(.76)}39%{transform:translate(-.76px,-2.41px) rotate(-11deg) scale(.72)}61%{transform:translate(2.08px,.26px) rotate(6deg) scale(.74)}78%{transform:translate(1.38px,-1.49px) rotate(-5deg) scale(.78)}",
    12,
    12,
  );
  ink(
    "M5 21.4q2 -1.31 4 0t4 0t4 0",
    "10%{opacity:0;transform:translateX(4px)}29%{opacity:1;transform:translateX(1px)}65%{opacity:1;transform:translateX(-1px)}83%{opacity:0;transform:translateX(-3px)}",
    12,
    21.4,
    1.38,
  );
}
{
  const { move } = score("ship-wheel", 2390);
  move(
    1,
    "13%{transform:rotate(-14deg)}42%{transform:rotate(162deg)}57%{transform:rotate(144deg)}76%{transform:rotate(192deg)}88%{transform:rotate(176deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { carry, ink } = score("shipping-container", 2200);
  // Lift straight up first, then transfer the load across the rail.
  const poses = [
    [0, 0, 0, 1, 0],
    [12, -2.66, 2.28, 0.73, 0],
    [23, -2.66, 2.28, 0.73, 1],
    [38, -2.66, -1.25, 0.73, 1],
    [59, 2.65, -1.25, 0.73, 1],
    [73, 2.65, 2.28, 0.73, 1],
    [81, 2.65, 2.28, 0.73, 0],
    [100, 0, 0, 1, 0],
  ];
  carry(
    poses
      .map(([t, x, y, k]) => `${t}%{transform:translate(${x}px,${y}px) scale(${k})}`)
      .join(""),
    12,
    12,
  );
  ink(
    "M6 4L12 1.6L18 4",
    poses
      .map(
        ([t, x, y, k, o]) =>
          `${t}%{d:path("M${12 + x - 7 * k} ${12 + y - 8 * k}L${12 + x} 1.65L${12 + x + 7 * k} ${12 + y - 8 * k}");opacity:${o}}`,
      )
      .join(""),
    12,
    12,
    1.54,
  );
}
{
  const { move } = score("shipping-label", 2060, { separateStrokes: true });
  move(
    4,
    "14%{transform:scaleX(.05)}36%{transform:scaleX(2.88)}69%{transform:none}",
    4.5,
    5,
  );
  move(
    5,
    "26%{transform:scale(.15)}51%{transform:scale(2.16,1.45)}68%{transform:scale(.71)}81%{transform:none}",
    10.75,
    10,
  );
  move(
    3,
    "18%{transform:translateX(-1.71px)}53%{transform:translateX(-2.05px)}76%{transform:translateX(.46px)}",
  );
}
{
  const { move } = score("shirt", 2390);
  // Fabric at the hem lags behind the sleeves. Keep the collar fixed.
  const shirt = line.shirt.match(/<path d="([^"]+)"/)[1];
  move(
    1,
    [
      [0, 0, 0],
      [16, 1.81, -0.69],
      [32, 0.57, 2.85],
      [49, -1.64, 1.32],
      [65, -0.43, -2.57],
      [81, 0.68, 0.88],
      [100, 0, 0],
    ]
      .map(([t, a, b]) => {
        const d = shirt.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
          const sleeve = Math.min(1, Math.max(0, (Math.abs(x - 12) - 4.2) / 3));
          const fabric = Math.min(1, Math.max(0, (y - 8) / 11));
          const dx = a * sleeve * (1 - fabric) + b * fabric;
          const dy = -0.54 * dx * Math.sign(x - 12);
          return `${+(+x + dx).toFixed(3)} ${+(+y + dy).toFixed(3)}`;
        });
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
}
{
  const { move, carry } = score("shopping-bag", 2280);
  // Lift from the handle. The loaded bag follows a fraction later.
  carry(
    "16%{transform:translateY(1px) scale(.84)}35%{transform:translateY(-1.37px) rotate(11deg) scale(.8)}55%{transform:translateY(-1.06px) rotate(-13deg) scale(.82)}72%{transform:rotate(6deg) scale(.85)}86%{transform:rotate(-3deg) scale(.95)}",
    12,
    12,
  );
  const poses = [
    [0, 0],
    [15, -2.22],
    [33, 1.57],
    [48, 0.73],
    [65, 1.34],
    [82, -0.94],
    [100, 0],
  ];
  move(
    1,
    poses
      .map(([t, y]) => `${t}%{d:path("M8 ${9 + y}V6A4 4 0 0 1 16 6V${9 + y}")}`)
      .join(""),
  );
  move(2, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
}
{
  const { carry, ink } = score("shopping-cart", 2530);
  // Drop one parcel into the basket before rolling off with the load.
  carry(
    "16%,38%{transform:translate(-3.08px,3px) scale(.63)}48%{transform:translate(-2.77px,3.64px) scale(.65,.59)}70%{transform:translate(3.89px,2.82px) scale(.62)}83%{transform:translate(3px,1.6px) scale(.69)}",
    12,
    12,
  );
  ink(
    "M6 3H12V8H6Z",
    "11%{opacity:0;transform:translateY(-1px) rotate(-8deg)}19%{opacity:1;transform:rotate(9deg)}36%{opacity:1;transform:translateY(2px)}43%{opacity:0;transform:translateY(4px) scale(.71)}",
    9,
    6,
    1.46,
  );
}
{
  const { move } = score("shortcut", 1870, { separateStrokes: true });
  const poses = [
    [0, 0, 0],
    [22, -2.88, 1.13],
    [33, -2.72, 1.06],
    [56, 0.96, -0.74],
    [71, -0.66, 0.38],
    [100, 0, 0],
  ];
  move(
    1,
    poses
      .map(
        ([t, x, y]) =>
          `${t}%{d:path("M8 17V${14 + y}A3 3 0 0 1 11 ${11 + y}H${17 + x}")}`,
      )
      .join(""),
  );
  move(2, poses.map(([t, x, y]) => `${t}%{transform:translate(${x}px,${y}px)}`).join(""));
}
{
  const { carry, dot } = score("shovel", 2380);
  carry(
    "18%{transform:translate(1.69px,-1.58px) rotate(-18deg) scale(.73)}35%{transform:translate(-2.31px,2.43px) rotate(-9deg) scale(.67)}47%{transform:translate(-1.48px,2.69px) rotate(12deg) scale(.69)}63%{transform:translate(1.96px,-1.4px) rotate(28deg) scale(.59)}80%{transform:translate(.77px,-.62px) rotate(-6deg) scale(.77)}",
    12,
    12,
  );
  for (const [t, x, y] of [
    [52, 3.62, 12.38],
    [57, 2.47, 8.61],
    [61, 6.89, 7.44],
  ])
    dot(
      x,
      y,
      1.04,
      `${t}%{opacity:0;transform:translate(2px,3px)}${t + 9}%{opacity:1;transform:none}${t + 24}%{opacity:0;transform:translate(-.65px,6px)}`,
    );
}
