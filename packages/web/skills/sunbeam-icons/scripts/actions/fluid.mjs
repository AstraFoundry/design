import { score, trace } from "./score.mjs";
// Derive the base radius and the peak from one deformation. Each splash
// has an independent impact time, but all end on the original contour.
for (const plural of [false, true]) {
  const { move, ink } = score(plural ? "droplets" : "droplet", plural ? 2140 : 1820);
  function fall(i, t, c, top, shoulder, half, r, h) {
    const shape = (y, mid, w, height) =>
      `d:path("M${c} ${y}L${+(c + half * w).toFixed(3)} ${mid}A${+(r * w).toFixed(3)} ${+(r * height).toFixed(3)} 0 1 1 ${+(c - half * w).toFixed(3)} ${mid}Z")`;
    const rest = shape(top, shoulder, 1, 1);
    move(
      i,
      `0%,${t}%,100%{${rest}}${t + 14}%{${shape(top + 0.53, shoulder - 1.24, 0.85, 0.91)};animation-timing-function:ease-in}${t + 29}%{${shape(top + 1.63, shoulder + h * 0.22, 0.75, 0.69)}}${t + 39}%{${shape(top + 0.63 * h, shoulder + h * 0.39, 1.1, 0.53)}}${t + 54}%{${shape(top + 1.21, shoulder + h * 0.053, 0.89, 0.86)}}${t + 68}%{${shape(top + h * 0.14, shoulder + h * 0.12, 1.04, 0.82)}}${t + 78}%{${rest}}`,
    );
  }
  if (plural) {
    fall(1, 1, 4.75, 2.3, 6.979, 2.439, 2.75, 10);
    fall(2, 18, 16, 4.8, 12.786, 5.066, 6, 11);
  } else {
    fall(1, 1, 12, 2.3, 9.889, 5.915, 7.5, 14);
    for (const s of [-1, 1])
      ink(
        `M${12 + 8.3 * s} 17.21l${s * 1.76} -2.1`,
        "36%,57%{opacity:0;transform:scale(.23)}44%{opacity:.88;transform:none}",
        12 + s * 9,
        16,
        1.59,
      );
  }
}
{
  const { move } = score("faucet", 2110);
  move(3, "13%,48%{transform:rotate(37deg)}29%,66%{transform:none}", 9, 8);
  const drip = (t) =>
    `${t}%{opacity:0;transform:translateY(-2.4px) scale(.26)}${t + 9}%{opacity:1;transform:translateY(-.37px) scale(.94,1.36);animation-timing-function:ease-in}${t + 24}%{opacity:1;transform:translateY(7.46px) scale(1.24,.79)}${t + 29}%{opacity:0;transform:translateY(8.1px) scale(.31)}`;
  move(
    1,
    "9%{opacity:0}" +
      drip(10) +
      drip(43) +
      "75%{opacity:0;transform:translateY(-2.48px) scale(.23)}91%{opacity:1;transform:none}",
  );
}
{
  const { move, ink } = score("eye-drops", 1970);
  move(
    1,
    "15%{transform:translateY(1.31px)}38%{opacity:0;transform:translateY(-1.88px) scale(.35)}65%{opacity:0;transform:translateY(1px) scale(.23)}89%{opacity:1;transform:none}",
  );
  move(2, "17%,75%{transform:scaleY(.66)}41%,56%{transform:scaleY(.39)}", 12, 11);
  ink(
    "M12 2L13.2 4.44A1.34 1.34 0 1 1 10.8 4.44Z",
    "29%{opacity:0;transform:translateY(2px) scale(.18)}45%,58%{opacity:1;transform:none}69%{opacity:0;transform:translateY(-.51px) scale(.35)}",
    12,
    4,
    1.36,
  );
}
{
  const { move } = score("eclipse", 2230);
  // Sweep the edge of the occluding disk across the fixed circular rim.
  // Sample the endpoints on the rim. Interpolating between only the
  // extreme poses would leave the arc floating across a chord.
  const frames = [];
  for (let i = 0; i <= 28; i++) {
    const phase = (1 - Math.cos((2 * Math.PI * i) / 28)) / 2;
    const a = ((-5.278 + 44 * phase) * Math.PI) / 180;
    const x = +(12 + 10 * Math.cos(a)).toFixed(3),
      y = +(12 + 10 * Math.sin(a)).toFixed(3);
    const r = +(8.05 + 2.04 * Math.sin((phase * Math.PI) / 2)).toFixed(3);
    frames.push(
      `${+((100 * i) / 28).toFixed(3)}%{d:path("M${x} ${y}A${r} ${r} 0 0 1 ${24 - y} ${24 - x}");animation-timing-function:linear}`,
    );
  }
  move(1, frames.join(""));
}
{
  const { move, carry } = score("egg", 2020);
  carry(
    "14%{transform:translateX(.38px) rotate(9deg)}33%{transform:translateX(-.32px) rotate(-12deg)}51%{transform:rotate(8deg)}67%{transform:rotate(-5deg)}82%{transform:rotate(2deg)}",
    12,
    19,
  );
  move(
    1,
    "21%{transform:translateX(1.62px) rotate(19deg)}41%{transform:translateX(-1.38px) rotate(-21deg)}59%{transform:translateX(.94px)}81%{transform:none}",
  );
}
{
  const { move } = score("eject", 1560);
  move(
    1,
    "18%{transform:scaleY(.71)}38%{transform:translateY(-1.81px)}54%{transform:translateY(1.16px) scaleY(.89)}73%{transform:translateY(-.65px)}",
    12,
    17,
  );
  move(
    2,
    "18%{transform:translateY(1px) scaleX(1.1)}38%{transform:scaleX(.51)}54%{transform:scaleX(1.1)}78%{transform:none}",
  );
}
for (const invert of [false, true]) {
  const { move } = score(invert ? "equal-not" : "equal", 1610);
  for (const s of [-1, 1]) {
    const t = s < 0 ? 0 : 8;
    move(
      s < 0 ? 1 : 2,
      `${t}%{transform:none}${t + 18}%{transform:translate(${s * 3.41}px,${-s * 1.98}px) scaleX(.54)}${t + 39}%{transform:translate(${-s * 2.32}px,${s * 1.44}px) scaleX(.66)}${t + 61}%{transform:scaleX(1.02)}${t + 81}%{transform:none}`,
    );
  }
  if (invert) trace(move, 3, 41, 34);
}
{
  const { move } = score("exclamation-mark", 1410);
  move(
    1,
    "17%{transform:scaleY(.61)}35%{transform:translateY(2px) scaleY(1.08)}51%{transform:scaleY(.82)}68%{transform:translateY(.71px)}",
    12,
    16,
  );
  move(
    2,
    "17%{transform:translateY(-1px)}35%{transform:scale(1.27,.78)}50%{transform:translateY(-2.26px)}68%{transform:scale(1.18,.83)}82%{transform:translateY(-.68px)}",
  );
}
{
  const { move } = score("expand", 1620);
  for (const s of [-1, 1])
    move(
      s === 1 ? 2 : 1,
      `21%{transform:translate(${-s * 3.5}px,${-s * 3.5}px) scale(.67)}44%{transform:translate(${s * 0.99}px,${s * 0.99}px)}59%{transform:translate(${-s * 0.81}px,${-s * 0.81}px)}76%{transform:translate(${s * 0.51}px,${s * 0.51}px)}`,
      12 + 9 * s,
      12 + 9 * s,
    );
}
{
  const { move } = score("export", 1650);
  const arrow = (x, end) =>
    `d:path("M${x} 14L${end} 14M${end - 4.5} 9.5L${end} 14L${end - 4.5} 18.5")`;
  move(
    1,
    `0%,100%{${arrow(8, 22)}}17%{${arrow(6.41, 18.7)}}39%{${arrow(14, 22.42)}}54%{${arrow(10, 19.4)}}73%{${arrow(12, 22.36)}}`,
  );
}
{
  const { move, ink } = score("face-mask", 2250);
  move(1, "37%{transform:scaleY(1.47)}68%{transform:scaleY(.62)}", 12, 12);
  move(3, "37%{transform:scaleY(1.19)}68%{transform:scaleY(.89)}", 12, 12);
  for (const s of [-1, 1])
    ink(
      `M${12 + s * 2.2} 3.41Q${12 + s * 3} 2.74 ${12 + s * 2.1} 1.83`,
      "55%,89%{opacity:0;transform:translateY(1.44px) scaleY(.31)}72%{opacity:.66;transform:none}",
      12,
      3,
      1.24,
    );
}
