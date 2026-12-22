import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };
{
  const { move } = score("heart", 1510);
  // Two contractions and a longer diastole, anchored at the point.
  move(
    1,
    "14%{transform:scale(.77,.82)}25%{transform:scale(1.055,1.07)}37%{transform:scale(.87,.89)}49%{transform:scale(1.036,1.045)}69%{transform:scale(.94,.95)}",
    12,
    21.6,
  );
}
{
  const { move, carry } = score("heart-pulse", 2010);
  // Propagate a single beat across the chest, flattening the trace at
  // either end before its peaks can hit the heart's rim.
  const sweep = (x, h) =>
    `M3.419 13L${7 + x} 13L${9 + x} ${13 - 3 * h}L${12 + x} ${13 + 3.5 * h}L${14.5 + x} ${13 - 2.75 * h}L${16.5 + x} 13L20.581 13`;
  const frames = [
    [0, 0, 1],
    [14, 3.45, 0],
    [23, -3.4, 0],
    [42, 0, 1.19],
    [55, 3.39, 0],
    [65, -3.4, 0],
    [83, 0, 1.12],
    [100, 0, 1],
  ];
  move(1, frames.map(([t, x, h]) => `${t}%{d:path("${sweep(x, h)}")}`).join(""));
  carry("28%,69%{transform:scale(.89)}43%,84%{transform:scale(1.05)}", 12, 12);
}
{
  const { move } = score("heater", 2090);
  for (let i = 0; i < 3; i++) {
    const x = 7 + 5 * i;
    const wave = (b, y) =>
      `M${x} ${7 + y}C${x + b} ${9 + y} ${x - b} ${13 + y} ${x} ${15 + y}`;
    move(
      i + 1,
      [
        [0, 0, 0],
        [13, -2.81, 0.88],
        [27, 3.76, -0.85],
        [44, -3.56, 0.81],
        [59, 2.91, -0.7],
        [76, 0, 0],
      ]
        .map(([t, b, y]) => `${t + 8 * i}%{d:path("${wave(b, y)}")}`)
        .join(""),
    );
  }
}
{
  const { move } = score("heatmap", 1990);
  // The hot region turns one quadrant at a time around the centre cell.
  // Fold each tile into its own centre before changing cells.
  const cells = [
    [12, 5.5],
    [18.5, 12],
    [12, 18.5],
    [5.5, 12],
  ];
  const shape = (k, s) => {
    const [x, y] = cells[k % 4],
      w = (k % 2 ? 2.5 : 2) * s,
      h = (k % 2 ? 2 : 2.5) * s;
    return `M${x - w} ${y - h}L${x + w} ${y - h}L${x + w} ${y + h}L${x - w} ${y + h}Z`;
  };
  for (const n of [0, 1]) {
    const steps = [[0, 0, 1]];
    for (let j = 0; j < 4; j++) {
      const t = j * 21 + 9 + 6 * n;
      steps.push([t, j, 0], [t + 1, j + 1, 0], [t + 10, j + 1, 1]);
    }
    move(
      n ? 4 : 2,
      steps.map(([t, k, s]) => `${t}%{d:path("${shape(k + n, s)}")}`).join(""),
    );
  }
  move(3, "12%,32%,52%,72%{transform:scale(.24)}22%,42%,60%,84%{transform:none}");
}
{
  const { move, carry } = score("helicopter", 2400, { separateStrokes: true });
  // A rotor blade in side view foreshortens twice each revolution.
  const sweep = [0, 13, 23, 30, 36, 41, 46, 51, 56, 61, 66, 71, 77, 86, 100];
  move(
    1,
    sweep.map((t, i) => `${t}%{transform:scaleX(${i % 2 ? 0.109 : 1})}`).join(""),
    10,
    3,
  );
  move(
    4,
    sweep.map((t, i) => `${t}%{transform:scaleY(${i % 2 ? 0.2 : 1})}`).join(""),
    22,
    13,
  );
  carry(
    "16%{transform:translateY(.58px)}37%{transform:translate(-1.13px,-1.26px) rotate(-3deg)}58%{transform:translate(-.3px,-.94px) rotate(2deg)}78%{transform:translateY(.51px)}88%{transform:translateY(-.28px)}",
    10,
    13,
  );
}
{
  const { move, ink } = score("hexagon", 1890);
  // Fold three interior edges into an isometric cube.
  move(1, "25%,58%{transform:rotate(30deg)}79%{transform:rotate(-3deg)}", 12, 12);
  const edges = "M12 12L21.7 12M12 12L7.16 3.61M12 12L7.16 20.39";
  ink(
    edges,
    "21%,62%{opacity:0;transform:scale(.02)}37%,49%{opacity:1;transform:none}",
    12,
    12,
    1.82,
  );
}
{
  const { carry, ink } = score("high-heel", 1890);
  carry(
    "21%{transform:translate(-.68px,-.9px) rotate(14deg) scale(.85)}38%{transform:none}61%{transform:translate(-.68px,-.9px) rotate(11deg) scale(.87)}75%{transform:none}",
    20,
    21,
  );
  ink(
    "M2 21H8",
    "26%,58%{opacity:0;transform:scaleX(.1)}39%,76%{opacity:1;transform:none}53%,92%{opacity:0;transform:scaleX(1.16)}",
    5,
    21,
    1.69,
  );
}
{
  const { move } = score("highlighter", 2110);
  // The chisel edge runs from (7.157,15.057) to (8.943,16.843).
  // Rotate it flat onto the baseline, then carry the ink with its centre.
  const frames = [
    [0, 0, 0, 0, 1],
    [17, -4.05, 5.05, -45, 0.68],
    [26, -4.05, 5.05, -45, 0.68],
    [65, 6.95, 5.05, -45, 0.68],
    [73, 6.95, 5.05, -45, 0.68],
    [89, -0.49, -0.68, 3, 0.95],
    [100, 0, 0, 0, 1],
  ];
  move(
    [2, 3],
    frames
      .map(
        ([t, x, y, a, s]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${a}deg) scale(${s})}`,
      )
      .join(""),
    8.05,
    15.95,
  );
  move(
    1,
    '0%,100%{d:path("M3 21L15 21")}65%,73%{d:path("M4 21L15 21")}17%,26%{d:path("M4 21L4 21")}',
  );
}
{
  const { carry, ink } = score("hiking-boot", 1900);
  carry(
    "18%{transform:rotate(13deg) scale(.85)}38%{transform:translate(-1px,-2.1px) rotate(7deg) scale(.8)}56%{transform:translate(-.3px,-1.42px) rotate(-9deg) scale(.83)}69%{transform:translateY(.38px)}83%{transform:none}",
    8,
    12,
  );
  ink(
    "M2 14.19h2.7M6.7 14.19h2.7M11.4 14.19h2.7",
    "57%{opacity:0;transform:scaleX(.43)}71%{opacity:1;transform:none}89%{opacity:0;transform:scaleX(1.12)}",
    8,
    14.19,
    0.9,
  );
}
{
  const { move } = score("history", 2030);
  move(1, "12%{transform:rotate(12deg)}81%,100%{transform:rotate(-720deg)}", 12, 12.75);
  move(2, "12%{transform:rotate(1deg)}81%{transform:rotate(-60deg)}", 12, 12.75);
  move(
    [3, 4],
    "12%{transform:rotate(12deg)}81%,100%{transform:rotate(-360deg)}",
    12,
    12.75,
  );
}
{
  const { move } = score("hockey-stick", 1980, { separateStrokes: true });
  // The puck's elliptical face and side wall slide as one.
  move(
    [1, 4],
    "23%{transform:translate(-.51px,4.38px)}37%{transform:translate(.34px,6.38px)}52%{transform:translate(3.21px,-.47px) scale(.72)}68%{transform:translate(2.49px,1.14px) scale(.81)}",
    6.5,
    6,
  );
  move(
    [2, 3],
    "21%{transform:translateY(-.78px) rotate(-4deg)}36%{transform:translateY(-.51px)}47%{transform:translateX(-1.74px) rotate(17deg) scale(.86)}64%{transform:translateX(-1.15px) rotate(8deg) scale(.94)}",
    14,
    15,
  );
}
{
  const { move } = score("hook", 2230);
  move(
    1,
    "19%{transform:rotate(-15deg)}41%{transform:rotate(16deg)}60%{transform:rotate(-13deg)}77%{transform:rotate(12deg)}90%{transform:rotate(-4deg)}",
    16,
    6,
  );
}
{
  const { move } = score("hospital", 1990);
  move(
    2,
    "16%{transform:scale(1.29)}36%{transform:scale(.81)}58%{transform:scale(1.12)}",
  );
  move(
    1,
    '0%,100%{d:path("M10 21V19A2 2 0 0 1 14 19V21")}32%,54%{d:path("M8 21V18A4 3 0 0 1 16 18V21")}75%{d:path("M10.4 21V19A1.6 2 0 0 1 13.6 19V21")}',
  );
}
{
  const { move } = score("hospital-bed", 2060, { separateStrokes: true });
  move(
    5,
    '0%,100%{d:path("M3 15L12 15L21 15")}33%,51%{d:path("M3 10.34L12 16.28L21 16.28")}71%{d:path("M3 15.52L12 15.52L21 15.52")}',
  );
  move(
    [1, 2],
    "24%,52%{transform:translate(2px,-1.14px)}76%{transform:translate(-.53px,.91px)}",
  );
}
{
  const { move } = score("hospital-cross", 1810);
  const cross = line["hospital-cross"].match(/<path d="([^"]+)"/)[1];
  const arm = (v, len) => +(v < 10 ? v + len : v > 14 ? v - len : v).toFixed(3);
  const extend = (x, y) =>
    cross.replace(/([.\d]+) ([.\d]+)/g, (_, a, b) => arm(+a, x) + " " + arm(+b, y));
  move(
    1,
    [
      [0, 0, 0],
      [17, 4.51, 0],
      [36, 0, 4.51],
      [53, 4.51, 4.51],
      [69, -0.68, -0.68],
      [83, 0.58, 0.58],
      [100, 0, 0],
    ]
      .map(([t, x, y]) => `${t}%{d:path("${extend(x, y)}")}`)
      .join(""),
  );
}
{
  const { move, carry } = score("hot-air-balloon", 2410);
  // The basket trails the envelope as the wind changes direction.
  carry(
    "22%{transform:translate(-2.56px,.09px) scale(.87)}53%{transform:translate(2.61px,-1.97px) scale(.79)}77%{transform:translate(-.89px,-.61px) scale(.91)}",
    12,
    12,
  );
  move(
    [3, 4],
    "27%{transform:rotate(-21deg)}55%{transform:rotate(23deg)}76%{transform:rotate(-11deg)}",
    12,
    18,
  );
  move(
    1,
    '0%,100%{d:path("M12 2Q12 10 12 18")}25%{d:path("M12 2Q4 10 12 18")}56%{d:path("M12 2Q20 10 12 18")}78%{d:path("M12 2Q9 10 12 18")}',
  );
}
{
  const { move, ink } = score("hot-dog", 2170);
  move(
    2,
    "15%{transform:translate(-1.2px,1.2px) scale(.87)}30%{transform:none}76%{transform:none}88%{transform:translate(.61px,-.61px) scale(.95)}",
  );
  ink(
    "M6 18C5 14 12 17 10 13C8 9 16 12.5 14 9Q13 7 18 6",
    "26%{opacity:0;stroke-dasharray:24;stroke-dashoffset:24}35%{opacity:1}66%,74%{stroke-dashoffset:0;opacity:1}85%{opacity:0;stroke-dashoffset:-24;stroke-dasharray:24}",
    undefined,
    undefined,
    1.15,
  );
}
{
  const { move } = score("hotel", 2110, { separateStrokes: true });
  // The mattress lands on its stationary frame. Pillows settle a beat apart.
  move(
    4,
    "18%{transform:scaleY(.62)}43%{transform:scaleY(1.48)}59%{transform:scaleY(.91)}74%{transform:scaleY(1.14)}",
    12,
    18,
  );
  for (const i of [1, 2]) {
    const t = 8 * (i - 1);
    move(
      i,
      `${t + 12}%{transform:translateY(1.81px)}${t + 35}%{transform:translateY(-1.27px) rotate(${i === 1 ? -13 : 13}deg)}${t + 53}%{transform:translateY(.71px)}${t + 71}%{transform:translateY(-.41px)}`,
    );
  }
}
{
  const { move, carry } = score("hourglass", 2520);
  // Transfer the sand within one translucent fill. The upper and lower
  // cones swap roles when the frame lands upside down.
  const sand = line.hourglass.match(/<path d="([^"]+)"/)[1];
  const round = (v) => +v.toFixed(3);
  function cone(k, top) {
    return sand.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
      const h = k * (22 - y);
      return round(12 + k * (x - 12)) + " " + round(top ? 2 + h : 22 - h);
    });
  }
  const frames = [
    [0, 1, 0, 0],
    [30, 1, 0, 0],
    [41, 0.86, 0.19, 0.42],
    [53, 0.72, 0.59, 0.42],
    [69, 0.44, 0.87, 0.42],
    [78, 0, 0.97, 0.3],
    [85, 0, 1, 0],
    [100, 0, 1, 0],
  ];
  move(
    1,
    frames
      .map(
        ([t, a, b, r]) =>
          `${t}%{d:path("${cone(a, false)}${cone(b, true)}M${12 - r} ${2 + 4.458 * b}L${12 + r} ${2 + 4.458 * b}L${12 + r} ${22 - 4.458 * a}L${12 - r} ${22 - 4.458 * a}Z")}`,
      )
      .join(""),
  );
  carry(
    "7%{transform:rotate(-9deg) scale(.94)}21%{transform:rotate(97deg) scale(.84)}32%{transform:rotate(186deg) scale(.96)}39%,100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { carry } = score("hurricane", 2170);
  carry(
    "14%{transform:rotate(-12deg) scale(.86)}59%{transform:rotate(498deg) scale(.83)}86%{transform:rotate(720deg) scale(.85)}100%{transform:rotate(720deg)}",
    12,
    12,
  );
}
{
  const { move, mask } = score("ice-cream", 2110);
  move(
    2,
    "17%{transform:translateY(1.43px) scale(1.04,.79)}37%{transform:translate(-1.12px,-.31px) rotate(-6deg)}55%{transform:translate(.8px,.27px) rotate(8deg)}76%{transform:rotate(-4deg)}",
    12,
    10.8,
  );
  mask("scoop", 2);
}
{
  const { move } = score("ice-cream-bowl", 1910);
  move(
    1,
    "15%{transform:translate(-2.91px,1.57px)}37%{transform:translate(3.18px,-.96px)}58%{transform:translate(.33px,5.35px)}74%{transform:translate(-1.13px,-.71px)}88%{transform:translate(.41px,1.04px)}",
  );
}
