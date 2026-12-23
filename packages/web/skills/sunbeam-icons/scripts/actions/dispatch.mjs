import { score, pose, trace } from "./score.mjs";
{
  const { move } = score("list-details", 2570);
  for (const j of [0, 1]) {
    const t = 6 + j * 19;
    move(
      j + 5,
      `${t}%{transform:none}${t + 12}%{transform:scale(.73) rotate(-12deg)}${t + 31}%{transform:rotate(97deg) scale(1.13)}${t + 44}%{transform:rotate(85deg)}${t + 63}%,100%{transform:rotate(90deg)}`,
    );
    for (let k = 0; k < 2; k++) {
      const h = t + 4 + 7 * k;
      move(
        1 + 2 * j + k,
        `${h}%{transform:none}${h + 11}%{transform:scaleX(.28)}${h + 29}%{transform:scaleX(${k ? 1.66 : 1.11})}${h + 42}%{transform:scaleX(.84)}${h + 56}%{transform:none}`,
        13,
        5 + j * 10 + k * 4,
      );
    }
  }
}
{
  const { move } = score("list-numbers", 2640);
  trace(move, 5, 16, 21, true);
  trace(move, 4, 41, 33);
  for (let i = 1; i <= 3; i++) {
    const t = 6 + i * 13;
    move(
      i,
      `${t}%{transform:scaleX(.41)}${t + 19}%{transform:scaleX(1.23)}${t + 35}%{transform:scaleX(.86)}${t + 49}%{transform:none}`,
      i === 3 ? 12 : 11,
      6 * i,
    );
  }
}
{
  const { move } = score("live-view", 2520);
  move(
    [1, 2, 3, 4],
    "16%{transform:scale(1.18)}36%{transform:scale(1.06)}54%{transform:scale(1.19)}73%{transform:scale(.93)}",
    12,
    12,
  );
  move(
    [5, 6],
    "16%{transform:translate(-1.7px,.33px) scale(.89)}35%{transform:translate(.77px,-2.61px) scale(.85)}51%{transform:translate(1.38px,.72px) scale(.97)}67%{transform:scale(1.06,.87)}83%{transform:translateY(-.81px)}",
    12,
    12,
  );
}
// Project the three shafts from a common hub. Each arrowhead is
// built at the end of its own moving ray, including the return trip.
const round = (x) => +x.toFixed(3);
pose(
  "load-balancer",
  2840,
  [
    [0, 3, 1, 1, 1],
    [13, 3.65, 0.67, 0.74, 0.86],
    [27, 2.7, 1.12, 0.66, 0.82],
    [43, 2.8, 0.73, 1.12, 0.82],
    [59, 2.73, 0.78, 0.75, 1.12],
    [73, 3.56, 0.7, 0.73, 0.72],
    [87, 2.82, 1.04, 1.04, 1.04],
    [100, 3, 1, 1, 1],
  ],
  (r, l, t, h) => {
    const body = [
      `M${12 - r} 13a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0`,
      "M11 20a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
      `M12 ${13 + r}V19`,
    ];
    for (const [d, k] of [
      [-168, l],
      [-90, t],
      [-12, h],
    ]) {
      const a = (d * Math.PI) / 180,
        c = Math.cos(a),
        s = Math.sin(a);
      const p = (u, v = 0) => `${round(12 + c * u - s * v)} ${round(13 + s * u + c * v)}`;
      const b = 8.11 + (k - 0.66) * 5.57,
        w = 2.25 * k;
      body.push(`M${p(r)}L${p(b)}M${p(b - w, w)}L${p(b)}L${p(b - w, -w)}`);
    }
    return body;
  },
);
{
  const { move, ink } = score("location", 2510);
  move(
    1,
    "15%{transform:translate(-.94px,.94px) rotate(-15deg) scale(.81)}34%{transform:translate(2.61px,-2.61px) rotate(7deg) scale(.71)}51%{transform:translate(1.44px,-1.44px) rotate(-6deg) scale(.89)}72%{transform:translate(-.51px,.51px) rotate(4deg) scale(.97)}",
    12,
    12,
  );
  ink(
    "M3 18l3-3M6 21l3-3",
    "18%,73%{opacity:0;transform:translate(1.83px,-1.83px)}35%,49%{opacity:1;transform:none}64%{opacity:0;transform:translate(-1px,1px)}",
    12,
    12,
    1.6,
  );
}
{
  const { move } = score("location-broken", 2450);
  move(
    1,
    "13%{transform:translate(-.54px,.23px) scale(.93)}29%{transform:translate(.47px,-1.47px) rotate(-17deg) scale(.82)}42%{transform:translate(-1.42px,-.53px) rotate(13deg) scale(.83)}55%{transform:rotate(-7deg) scale(.91)}74%{transform:rotate(3deg) scale(.94)}",
    12,
    12,
  );
}
