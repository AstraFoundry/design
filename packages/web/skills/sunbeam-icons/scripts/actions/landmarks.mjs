import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move, ink } = score("building-airport", 2580);
  move(
    [6, 7],
    "15%{transform:translate(-1.86px,4.72px) rotate(-46deg) scale(.76)}31%{transform:translate(-1.12px,7.8px) rotate(-4deg) scale(.86)}44%{transform:translate(-.38px,7.74px) scale(.92)}61%{transform:translate(.42px,4.21px) rotate(-65deg)}78%{transform:translate(-.55px,.14px) rotate(-27deg)}89%{transform:translate(-.63px,.4px) rotate(7deg)}",
    18.5,
    5,
  );
  for (const t of [27, 41]) {
    ink(
      "M11.9 3.1Q13 3.78 12.91 5.22",
      `${t}%{opacity:0;transform:scale(.3)}${t + 8}%{opacity:1;transform:scale(1.15)}${t + 19}%{opacity:0;transform:translate(1.34px,-.73px) scale(1.31)}`,
      12,
      4,
      1.52,
    );
  }
}
{
  const { move, dot } = score("building-arch", 2320);
  const poses = [
    [0, 3, 13],
    [18, 2.04, 15.43],
    [42, 4.68, 11.92],
    [61, 4.62, 11.95],
    [78, 2.57, 13.41],
    [100, 3, 13],
  ];
  move(
    3,
    poses
      .map(
        ([t, h, y]) =>
          `${t}%{d:path("M${12 - h} 21V${y}A${h} ${h} 0 0 1 ${12 + h} ${y}V21")}`,
      )
      .join(""),
  );
  dot(
    12,
    16,
    1.67,
    "23%{opacity:0;transform:translateY(-2.75px) scale(.3)}39%{opacity:1;transform:translateY(-1.81px) scale(.71)}57%{opacity:1;transform:translateY(1.63px) scale(1.21)}68%{opacity:0;transform:translateY(2px) scale(1.44)}",
  );
}
{
  const { move, dot } = score("building-bridge", 2470);
  // Cable, deck and central hanger share their attachment points.
  // The moving load follows the deck's shallow quadratic sag.
  const poses = [
    [0, 10, 15, -8.9],
    [18, 9, 14.75, -8],
    [32, 10, 15, -5],
    [48, 12.07, 17, 0],
    [65, 9.8, 15, 5],
    [76, 9.03, 14.68, 8],
    [87, 10.45, 15.41, 9],
    [100, 10, 15, 9],
  ];
  move(
    4,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M3 8Q4.8 7.42 6 6C7.09 ${y - 1.42} 9.22 ${y} 12 ${y}C14.78 ${y} 16.91 ${y - 1.42} 18 6Q19.2 7.42 21 8")}`,
      )
      .join(""),
  );
  move(
    3,
    poses.map(([t, , y]) => `${t}%{d:path("M2 15Q12 ${2 * y - 15} 22 15")}`).join(""),
  );
  move(5, poses.map(([t, y, z]) => `${t}%{d:path("M12 ${y}V${z}")}`).join(""));
  dot(
    12,
    13,
    1.52,
    poses
      .map(
        ([t, , y, x]) =>
          `${t}%{opacity:${t < 18 || t > 76 ? 0 : 1};transform:translate(${x}px,${r((y - 15) * (1 - (x * x) / 100))}px);animation-timing-function:linear}`,
      )
      .join(""),
  );
}
{
  const { move } = score("building-broadcast-tower", 2380);
  move(1, "12%,61%{transform:scale(1.23)}26%,37%,76%,87%{transform:scale(.72)}", 12, 12);
  // Emit successive fronts at a common speed. A front wraps to the
  // mast only once it has faded out, four units from its neighbour.
  for (const [i, radius] of [
    [2, 5],
    [3, 9],
  ]) {
    const reset = (11 - radius) * 12.5;
    const poses = [
      [0, radius, 1],
      [reset - 12.5, 10, 1],
      [reset, 11, 0],
      [reset + 0.01, 3, 0],
      [reset + 12.5, 4, 1],
      [100, radius, 1],
    ];
    move(
      i,
      poses
        .map(([t, h, opacity]) => {
          const x = r(h * Math.cos(Math.PI / 8)),
            y = r(12 + h * Math.sin(Math.PI / 8));
          return `${t}%{d:path("M${r(12 + x)} ${y}A${h} ${h} 0 1 0 ${r(12 - x)} ${y}");opacity:${opacity};animation-timing-function:linear}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("building-burj-al-arab", 2410);
  const poses = [
    [0, 17],
    [16, 15.32],
    [38, 20.17],
    [53, 19.77],
    [73, 15.62],
    [84, 17.7],
    [100, 17],
  ];
  move(
    3,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M7 4C${x - 4.325} 4.908 ${x} 9.613 ${x} 15.28Q${x} 18.42 15.395 21")}`,
      )
      .join(""),
  );
  move(4, poses.map(([t, x]) => `${t}%{d:path("M5 9H${x}")}`).join(""));
  for (const i of [5, 6]) {
    const t = 10 * (6 - i);
    move(
      i,
      `${t}%{transform:none}${t + 19}%{transform:scaleX(.46)}${t + 36}%,${t + 48}%{transform:scaleX(1.84)}${t + 68}%{transform:scaleX(.82)}`,
      7,
      15,
    );
  }
}
{
  const { move, ink } = score("building-carousel", 2980);
  // Space six cars one sixth of a turn apart. Each retracts behind
  // the loading platform before reaching the stationary support.
  const times = [
    0, 9, 15, 20, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 69, 73, 78, 83, 90, 100,
  ];
  for (const [i, [x, y, phase]] of [
    [5, 8, -60],
    [12, 4, 0],
    [19, 8, 60],
    [5, 16, -120],
    [19, 16, 120],
    [12, 20, 180],
  ].entries()) {
    const frames = times
      .map((t, j) => {
        const a = ((phase + j * 18) * Math.PI) / 180;
        const d = Math.cos(a);
        const k = Math.min(1, Math.max(0, (d + 0.76) / 0.26));
        const u = r((8 + 0.083 * Math.sin(a) ** 2) * Math.sin(a)),
          v = r(-8 * d);
        return `${t}%{transform:translate(${r(12 + u - x)}px,${r(12 + v - y)}px) scale(${r(0.23 + 0.77 * k)});opacity:${r(k)};animation-timing-function:linear}`;
      })
      .join("");
    if (i < 5) move(i + 2, frames, x, y);
    else ink("M10 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", frames, x, y, 2.0833);
  }
}
{
  const { move, ink } = score("building-castle", 2470);
  // The portcullis lifts inside the arch, in two short pulls.
  ink(
    "M10.52 16.31V19.91M13.48 16.31V19.91M10.52 18.12H13.48",
    "5%{opacity:0;transform:scaleY(.15)}21%,39%{opacity:1;transform:none}51%,58%{transform:scaleY(.57)}72%{transform:scaleY(.82)}87%{transform:scaleY(.09);opacity:0}",
    12,
    16.31,
    1.32,
  );
  move(
    2,
    "14%{transform:translateY(-1px)}32%{transform:translateY(.96px)}51%{transform:translateY(-.49px)}73%{transform:translateY(.54px)}",
  );
}
{
  const { move, ink } = score("building-church", 2340);
  move(
    2,
    "17%{transform:scale(.62,.77)}34%,61%{transform:scale(1.43,1.22)}76%{transform:scale(.93,.89)}",
    12,
    21,
  );
  for (const s of [-1, 1]) {
    ink(
      `M${12 + 4 * s} 3Q${12 + 5.64 * s} 5 ${12 + 4 * s} 7`,
      `13%,46%{opacity:0;transform:translateX(${-s}px) scale(.59)}26%,57%{opacity:1;transform:none}39%,73%{opacity:0;transform:translateX(${s * 2.45}px) scale(1.16)}`,
      12 + 4 * s,
      5,
      1.59,
    );
  }
}
{
  const { move } = score("building-circus", 2480);
  for (const i of [4, 5]) {
    const s = i === 4 ? -1 : 1;
    move(
      i,
      [
        [0, 4, 0],
        [19, 2.7, 0],
        [42, 6.1, 2.24],
        [55, 5.92, 2.48],
        [74, 2.91, 0],
        [86, 4.21, 0.52],
        [100, 4, 0],
      ]
        .map(
          ([t, w, k]) =>
            `${t}%{d:path("M${12 + 6 * s} 11C${12 + 6.333 * s} 16.33 ${12 + 7 * s} 19.67 ${12 + 8 * s} 21H${12 + w * s}C${12 + (w - 1) * s} 21 ${12 + 2 * k * s} 17 ${12 + k * s} 12L12 11")}`,
        )
        .join(""),
    );
  }
  move(
    6,
    "14%{transform:scaleX(1.84)}29%{transform:scaleX(-1)}47%{transform:scaleX(1.52)}66%{transform:scaleX(-1.27)}82%{transform:scaleX(1.4)}",
    12,
    7,
  );
}
{
  const { move, ink } = score("building-eiffel-tower", 2530);
  // Two lifts travel between the platforms, then a beacon sweeps
  // out from the mast, leaving the ironwork in place.
  for (const s of [-1, 1]) {
    const t = s < 0 ? 0 : 12;
    move(
      s < 0 ? 4 : 5,
      `${t + 15}%{transform:scaleX(.74)}${t + 31}%{transform:scaleX(1.42)}${t + 48}%{transform:none}`,
      12,
      12,
    );
    ink(
      `M${12 + s * 3} 5.91L${12 + s * 6.8} 3.48`,
      "32%{opacity:0;transform:scale(.1)}46%{opacity:1;transform:none}61%{opacity:0;transform:translateY(2px)}68%{opacity:1;transform:scale(.87)}84%{opacity:0;transform:scale(.26)}",
      12 + s * 3,
      5.91,
      1.62,
    );
  }
}
{
  const { move } = score("building-factory", 2540);
  const waves = Array.from({ length: 17 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const y = (x) =>
      r(
        5 -
          Math.sin(((x - 9) * Math.PI) / 4 - a) * (1 + 0.71 * Math.sin(a / 2) ** 2) -
          1.21 * Math.sin(a / 4),
      );
    let d = `M9 ${y(9)}`;
    for (let x = 9; x < 21; x += 2)
      d += `Q${x + 1} ${r(2 * y(x + 1) - (y(x) + y(x + 2)) / 2)} ${x + 2} ${y(x + 2)}`;
    return `${i * 6.25}%{d:path("${d}");animation-timing-function:linear}`;
  });
  move(3, waves.join(""));
  move(2, "15%,58%{transform:scaleY(.84)}31%,73%{transform:scaleY(1.26)}", 12.5, 21);
}

{
  const { move, ink } = score("building-fortress", 2390);
  for (const [j, i] of [4, 7, 3, 6, 2, 5].entries()) {
    const t = 6 + j * 7;
    move(
      i,
      `${t}%{transform:none}${t + 12}%{transform:scale(1.43,.87)}${t + 22}%{transform:scale(.32)}${t + 39}%{transform:none}`,
      i < 5 ? 7 : 17,
      7 + 3 * ((i - 2) % 3),
    );
  }
  ink(
    "M10.54 20V18.98A1.46 1.46 0 0 1 13.46 18.98V20",
    "9%{opacity:0;transform:scaleY(.22)}29%,44%{opacity:1;transform:none}68%{opacity:0;transform:scaleY(.21)}",
    12,
    20,
    1.24,
  );
}
{
  const { move } = score("building-garage", 2330);
  const poses = [
    [0, 17],
    [15, 18.49],
    [37, 13.63],
    [48, 13.38],
    [59, 14.72],
    [76, 19.14],
    [88, 16.46],
    [100, 17],
  ];
  move(4, poses.map(([t, y]) => `${t}%{transform:translateY(${r(y - 17)}px)}`).join(""));
  // The door rolls up inside a fixed lintel.
  move(
    1,
    "14%{transform:scaleY(.91)}37%{transform:scaleY(1.08)}72%{transform:scaleY(.96)}",
    12,
    12,
  );
}
{
  const { move } = score("building-hospital", 2310);
  move(
    [4, 5],
    "13%{transform:scale(.76)}23%{transform:scale(1.48)}33%{transform:scale(.89)}42%{transform:scale(1.27)}55%{transform:scale(.94)}",
    12,
    9,
  );
  move(
    3,
    "21%{transform:scaleX(.72)}44%,62%{transform:scaleX(1.27)}81%{transform:scaleX(.78)}",
    12,
    21,
  );
}
{
  const { move, ink } = score("building-lighthouse", 2490);
  for (const [i, x] of [
    [3, -1],
    [4, 1],
  ]) {
    const t = x === 1 ? 0 : 39;
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 9}%{transform:translateX(${-x * 0.41}px) scaleY(.39);opacity:0}${t + 36}%{transform:translateX(${-x * 0.41}px) scaleY(.23);opacity:0}${t + 48}%{transform:translateX(${x * 0.93}px) scaleY(1.16);opacity:1}${t + 58}%{transform:none}`,
      12 + x * 8,
      9,
    );
    ink(
      `M${12 + x * 4} 9L${12 + x * 10} 6M${12 + x * 4} 9L${12 + x * 10} 12`,
      `${t + 7}%{opacity:0;transform:scale(.17,.33) skewY(${x * 22}deg)}${t + 17}%{opacity:1;transform:none}${t + 28}%{opacity:1;transform:skewY(${-x * 17}deg)}${t + 38}%{opacity:0;transform:scale(.25,.56) skewY(${-x * 27}deg)}`,
      12 + x * 4,
      9,
      1.69,
    );
  }
}
{
  const { move, ink } = score("building-monument", 2450);
  move(
    1,
    "18%{transform:scale(1.08,.58)}37%{transform:scale(.94,1.07)}51%{transform:scale(1.05,.89)}68%{transform:none}",
    12,
    18,
  );
  for (const s of [-1, 1])
    ink(
      `M${12 + s * 6.7} 16V${12 - 2 * s}`,
      "24%{opacity:0;transform:scaleY(.21)}36%{opacity:1;transform:translateY(-1px)}54%{opacity:0;transform:translateY(-6.76px) scaleY(.54)}",
      12 + s * 6.7,
      16,
      1.63,
    );
}
{
  const { move } = score("building-mosque", 2580);
  const poses = [
    [0, 5],
    [20, 2.42],
    [42, 5.46],
    [58, 5.18],
    [78, 3.37],
    [100, 5],
  ];
  move(5, poses.map(([t, y]) => `${t}%{d:path("M17 13A5 ${y} 0 0 0 7 13")}`).join(""));
  move([8, 9], poses.map(([t, y]) => `${t}%{transform:translateY(${5 - y}px)}`).join(""));
  for (const [i, t] of [
    [2, 12],
    [3, 28],
  ]) {
    const frames = [
      [0, 0],
      [t, 0],
      [t + 17, -3.43],
      [t + 36, 0.92],
      [t + 54, -1.18],
      [100, 0],
    ];
    move(
      i,
      frames.map(([t, d]) => `${t}%{transform:scaleY(${r(1 - d / 10)})}`).join(""),
      12,
      21,
    );
    move(9 - i, frames.map(([t, d]) => `${t}%{transform:translateY(${d}px)}`).join(""));
  }
}
{
  const { move } = score("building-pavilion", 2470);
  const poses = [
    [0, 0, 0],
    [19, 3.17, -1.23],
    [38, -1.18, -2.65],
    [54, -0.24, 1.26],
    [68, 1.48, -1.67],
    [86, -0.21, 0.5],
    [100, 0, 0],
  ];
  move(
    [2, 3],
    poses.map(([t, d]) => `${t}%{transform:scaleY(${r(1 - d / 9)})}`).join(""),
    12,
    21,
  );
  move(
    4,
    poses
      .map(
        ([t, d, k]) =>
          `${t}%{d:path("M6 ${12 + d}H18Q21 ${12 + d} 21 ${9 + d + k}Q14 ${9 + d} 12 ${3 + d}Q10 ${9 + d} 3 ${9 + d + k}Q3 ${12 + d} 6 ${12 + d}")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("building-skyscraper", 2510);
  const poses = [
    [0, 0, 0],
    [17, 3.12, -2],
    [37, -1.12, 3.46],
    [56, -0.74, -2.7],
    [77, 1.81, 0.18],
    [100, 0, 0],
  ];
  move(
    2,
    poses.map(([t, a]) => `${t}%{d:path("M5 21V${7 + a}L13 ${3 + a}V21")}`).join(""),
  );
  move(
    3,
    poses
      .map(([t, a, b]) => `${t}%{d:path("M19 21V${11 + b}L13 ${7 + Math.max(a, b)}")}`)
      .join(""),
  );
  for (const i of [0, 1, 2, 3]) {
    const t = 4 + 9 * (3 - i);
    move(
      i + 4,
      `${t}%{transform:none;opacity:1}${t + 13}%{transform:translateY(1.11px) scale(.48);opacity:.4}${t + 28}%{transform:translateY(-.46px) scale(1.27)}${t + 44}%{transform:none;opacity:1}`,
      9,
      9 + i * 3,
    );
  }
}
{
  const { move } = score("building-stadium", 2450);
  for (const [i, x] of [
    [3, 15],
    [4, 7],
  ]) {
    const t = i === 4 ? 0 : 9;
    const poses = [
      [0, 4, 0],
      [t + 12, 1.87, 0.21],
      [t + 23, -3.43, -0.83],
      [t + 38, -2.69, 0.34],
      [t + 54, 3.76, -0.32],
      [t + 68, 2.16, 0.62],
      [t + 84, 4.36, -0.22],
      [100, 4, 0],
    ];
    move(
      i,
      poses
        .map(
          ([t, w, d]) =>
            `${t}%{d:path("M${x} 6Q${x + w / 2} ${6 - d} ${x + w} ${6 + d}V${3 + d}Q${x + w / 2} ${3 - d} ${x} 3V10")}`,
        )
        .join(""),
    );
  }
  move(
    1,
    "24%{transform:scaleY(.62)}43%{transform:scaleY(1.41)}69%{transform:scaleY(.81)}",
    12,
    12,
  );
}
{
  const { move } = score("building-estate", 2370);
  const poses = [
    [0, 0, 0],
    [19, 1.27, 7],
    [41, -3.83, -13],
    [55, -3.42, 9],
    [71, -1.41, -7],
    [85, 0.53, 3],
    [100, 0, 0],
  ];
  move(
    2,
    poses.map(([t, y]) => `${t}%{transform:scaleY(${1 - y / 4})}`).join(""),
    19,
    21,
  );
  move(
    3,
    poses
      .map(([t, y, a]) => `${t}%{transform:translateY(${y}px) rotate(${a}deg)}`)
      .join(""),
    19,
    17,
  );
  for (const i of [5, 6, 7]) {
    const t = (i - 5) * 11;
    move(
      i,
      `${t}%{transform:none}${t + 16}%{transform:scale(.42)}${t + 36}%{transform:scale(1.32)}${t + 55}%{transform:none}`,
      9,
      i === 5 ? 21 : i === 6 ? 13 : 9,
    );
  }
}
{
  const { move, ink } = score("building-community", 2390);
  for (const [i, x, y] of [
    [5, 17, 15],
    [4, 17, 11],
    [3, 17, 7],
    [2, 13, 7],
  ]) {
    const t = 8 + 11 * (5 - i);
    move(
      i,
      `${t}%{transform:none;opacity:1}${t + 10}%{transform:scale(.31);opacity:.34}${t + 22}%{transform:scale(1.53);opacity:1}${t + 41}%{transform:none}`,
      x,
      y,
    );
  }
  ink(
    "M5.61 14.76L8 12.5L10.39 14.76",
    "17%{opacity:0;transform:translateY(1.2px) scale(.62)}32%{opacity:1;transform:none}44%{opacity:0;transform:translateY(-1.1px)}51%{opacity:0;transform:translateY(1.2px) scale(.62)}65%{opacity:1;transform:none}81%{opacity:0;transform:translateY(-1.1px)}",
    8,
    14,
    1.36,
  );
}
{
  const { move, ink } = score("building-cottage", 2330);
  move(
    3,
    "17%{transform:scale(.72)}39%,51%{transform:scale(1.22)}72%{transform:scale(.83)}",
    12,
    9,
  );
  move(
    4,
    "19%{transform:scaleX(.72)}39%,55%{transform:scaleX(1.28)}77%{transform:scaleX(.92)}",
    12,
    21,
  );
  ink(
    "M12 15V21",
    "17%{opacity:0;transform:scaleY(.22)}34%,58%{opacity:1;transform:none}79%{opacity:0;transform:scaleY(.16)}",
    12,
    15,
    1.61,
  );
}
