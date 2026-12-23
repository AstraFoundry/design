import { score } from "./score.mjs";

{
  const { move, ink } = score("fire-hydrant", 2490);
  // Back the valve out, discharge both outlets, then close the cap.
  move(
    3,
    "19%{transform:scale(.68)}31%{transform:scale(1.43,.87)}45%{transform:scale(.84,1.23)}62%{transform:scale(1.25)}81%{transform:scale(.87)}",
    12,
    14,
  );
  for (const s of [-1, 1]) {
    const start = 12 + s * 6.94;
    for (const j of [0, 1]) {
      const t = 18 + 26 * j + (s > 0 ? 4 : 0);
      ink(
        `M${start} 14q${s * 4.44} -1.6 ${s * 4.49} 4.63`,
        `${t}%{opacity:0;stroke-dasharray:10;stroke-dashoffset:10}${t + 4}%{opacity:1}${t + 13}%{stroke-dashoffset:0}${t + 22}%{opacity:1}${t + 25}%{opacity:0;stroke-dasharray:10;stroke-dashoffset:-10}`,
        12,
        14,
        1.68,
      );
    }
  }
}
{
  const { move, carry, ink } = score("firetruck", 2560);
  // Raise and extend the ladder about its mounting point. Park
  // the wheels before extending it over the cab.
  const lift = [
    [0, 1, 0],
    [19, 1.01, 0.4],
    [43, 0.87, -8.5],
    [61, 1.04, -5.5],
    [74, 0.8, -6],
    [90, 1, 0],
    [100, 1, 0],
  ];
  move(
    6,
    lift.map(([t, k, a]) => `${t}%{transform:rotate(${a}deg) scaleX(${k})}`).join(""),
    6,
    6.5,
  );
  carry(
    "14%{transform:translateX(-1.43px)}32%{transform:translate(1.11px,.4px)}46%,62%{transform:translate(.72px,1.79px)}82%{transform:translateX(-.91px)}",
  );
  ink(
    "M3 21h6",
    "11%{opacity:0;transform:scaleX(.07)}28%{opacity:1;transform:none}38%{opacity:0;transform:scaleX(.38)}",
    3,
    21,
    1.48,
  );
}
{
  const { move, carry } = score("first-aid-kit", 2370);
  // A handle rises under tension before the case leaves the ground.
  move(
    1,
    "17%{transform:scaleY(.46)}29%,55%{transform:scaleY(1.24)}68%{transform:scaleY(.63)}80%{transform:none}",
    12,
    8,
  );
  move(
    [3, 4],
    "16%{transform:scale(.79)}31%{transform:scale(1.47)}44%{transform:none}56%{transform:scale(1.33)}72%{transform:scale(.91)}",
    12,
    14,
  );
  carry(
    "22%{transform:translateY(.83px)}39%{transform:translateY(-1.27px) rotate(-8deg)}56%{transform:translateY(-.79px) rotate(6deg)}69%{transform:translateY(.97px)}82%{transform:translateY(-.31px)}",
    12,
    8,
  );
}
{
  const { move, carry } = score("fish-bone", 2440);
  // Sample the wave at the fin, two ribs and the gill. A smooth
  // cubic runs through all four joints at every instant.
  const beats = [
    [0, 0, 0, 0],
    [12, 1.53, 0.34, -1.02],
    [24, -2.98, -1.38, 0.92],
    [37, 2.73, 1.31, -0.86],
    [49, -3.16, -1.71, 1.2],
    [62, 2.28, 1.46, -0.34],
    [76, -1.78, -0.63, 0.32],
    [89, 0.96, 0.46, -0.28],
    [100, 0, 0, 0],
  ];
  move(
    4,
    beats
      .map(
        ([t, f, a, b]) =>
          `${t}%{d:path("M4.422 ${12.008 + f}C5.31 ${12 + f} 6.1 ${12 + a + (f - b) * 0.14} 7 ${12 + a}S9.8 ${12 + b + a * 0.2} 11 ${12 + b}S13.67 12 15 12")}`,
      )
      .join(""),
  );
  for (const [i, x, y] of [
    [2, 4.422, 12.008],
    [5, 7, 12],
    [6, 11, 12],
  ]) {
    move(
      i,
      beats
        .map(
          ([t, f, a, b]) =>
            `${t}%{transform:translateY(${i === 2 ? f : i === 5 ? a : b}px) rotate(${i === 2 ? -f * 6 : i === 5 ? (b - f) * 4 : -a * 6}deg)}`,
        )
        .join(""),
      x,
      y,
    );
  }
  move(3, "37%,48%{transform:none}43%{transform:scaleY(.07)}");
  carry(
    "11%{transform:translateX(-.81px)}36%{transform:translateX(.84px)}58%{transform:translateX(-.73px)}79%{transform:translateX(.72px)}",
  );
}
{
  const { move } = score("fish-hook", 2600);
  // The line pays out vertically. The hook swings from the lower
  // eyelet with successively smaller arcs.
  const beats = [
    [0, 0, 0],
    [16, 1.38, 18],
    [34, 0.57, -30],
    [51, -1.29, 24],
    [67, -1.02, -14],
    [82, 0.47, 7],
    [100, 0, 0],
  ];
  move(3, beats.map(([t, y]) => `${t}%{d:path("M16 ${5 + y}V3")}`).join(""));
  move(2, beats.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(
    1,
    beats
      .map(([t, y, a]) => `${t}%{transform:translateY(${y}px) rotate(${a}deg)}`)
      .join(""),
    16,
    9,
  );
}
{
  const { move } = score("flare", 2280);
  const pulses = [
    [0, 9, 9, 3],
    [18, 4.51, 8.83, 2.25],
    [37, 11, 5.28, 1.87],
    [54, 6.85, 10.76, 2.21],
    [73, 10.42, 10.42, 3.94],
    [87, 8.13, 8.13, 2.65],
    [100, 9, 9, 3],
  ];
  move(
    1,
    pulses
      .map(
        ([t, x, y, r]) =>
          `${t}%{d:path("M12 ${12 - y}L${12 + r} ${12 - r}L${12 + x} 12L${12 + r} ${12 + r}L12 ${12 + y}L${12 - r} ${12 + r}L${12 - x} 12L${12 - r} ${12 - r}Z")}`,
      )
      .join("") +
      "13%{transform:rotate(-8deg)}54%{transform:rotate(53deg)}79%{transform:rotate(94deg)}100%{transform:rotate(90deg)}",
    12,
    12,
  );
}
for (const straps of [true, false]) {
  const { move } = score(straps ? "flip-flops" : "footsteps", 2530);
  for (const side of [-1, 1]) {
    const left = side < 0;
    const parts = straps ? (left ? [4, 5, 6] : [1, 2, 3]) : left ? [1, 3] : [2, 4];
    const t = left ? 6 : 34;
    // Land heel first. For footprints the sole fills a beat later.
    for (const [j, part] of parts.entries()) {
      const delta = straps ? 0 : j * 4;
      const a = t + delta;
      const dy = straps ? -2.86 : left ? -1.86 : -3.88;
      const slide = `${a}%{transform:none}${a + 14}%{transform:translateY(${dy}px) rotate(${side * 10}deg) scale(.9)}${a + 28}%{transform:translateY(${dy * 0.61}px) rotate(${side * 4}deg)}${a + 45}%{transform:translateY(1.47px) rotate(${-side * 5}deg)}${a + 59}%{transform:none}`;
      move(
        part,
        slide +
          (straps ? "" : `${a}%{opacity:1}${a + 7}%{opacity:.09}${a + 20}%{opacity:1}`),
        left ? 6 : 18,
        12,
      );
    }
  }
}
