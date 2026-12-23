import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
// The terminal leads stay anchored at the case. Put the pointer on
// a pivot below centre so there is room for a full scale deflection.
for (const [name, levels] of [
  ["ammeter", [-61, 51, 19, 28, 26, -61]],
  ["ohmmeter", [61, -44, -19, -32, -30, 61]],
  ["voltmeter", [-54, 60, 32, 54, 46, -54]],
  ["wattmeter", [-59, 25, -19, 55, 37, -59]],
]) {
  const { move, ink } = score("circuit-" + name, 2580);
  move(
    name === "ammeter" ? [4, 5] : 4,
    "7%{opacity:1;transform:none}17%,74%{opacity:0;transform:scale(.62)}88%{opacity:1;transform:none}",
    12,
    12,
  );
  const times = [16, 34, 45, 54, 64, 77];
  ink(
    "M12 14.44V8.93M11.4 14.44a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0",
    levels
      .map(
        (a, i) =>
          `${times[i]}%{transform:rotate(${a}deg);opacity:${i === 0 || i === 5 ? 0 : 1}}`,
      )
      .join("") + "22%,71%{opacity:1}",
    12,
    14.44,
    1.86,
  );
}
{
  const { move } = score("circuit-galvanometer", 2460);
  move(
    [4, 5],
    "16%{transform:rotate(-39deg)}32%{transform:rotate(-108deg)}45%{transform:rotate(-16deg)}59%{transform:rotate(-63deg)}72%{transform:rotate(-37deg)}82%{transform:rotate(-46deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("circuit-generator", 2410);
  move(
    4,
    "15%{transform:scale(.8)}32%{transform:scale(1.17)}51%{transform:scale(.86)}68%{transform:scale(1.12)}",
    12,
    12,
  );
  // Successive output pulses leave the right terminal.
  for (const t of [11, 41])
    ink(
      "M18.61 6.76Q19.76 7.81 20.46 9.33M20.46 14.67Q19.76 16.19 18.61 17.24",
      `${t}%{opacity:0;transform:translateX(-.62px) scaleY(.39)}${t + 12}%{opacity:1;transform:translateX(.41px)}${t + 27}%{opacity:0;transform:translateX(1.68px) scaleY(1.34)}`,
      21,
      12,
      1.45,
    );
}
{
  const { move, ink } = score("circuit-motor", 2550);
  move(
    4,
    "17%{transform:rotate(-22deg) scale(.94)}35%{transform:rotate(112deg)}51%{transform:rotate(372deg)}67%{transform:rotate(625deg)}81%{transform:rotate(734deg)}100%{transform:rotate(720deg)}",
    12,
    12,
  );
  ink(
    "M7 3.86Q12 .9 17 3.86M17 20.14Q12 23.1 7 20.14",
    "14%{opacity:0;transform:scaleX(.34)}29%,66%{opacity:1;transform:none}83%{opacity:0;transform:scaleX(.32)}",
    12,
    12,
    1.55,
  );
}
{
  const { move } = score("circuit-oscilloscope", 2620);
  // Sweep a periodic trace inside the display. Sample the same
  // abscissas in each frame so no segment jumps across the circle.
  const start = "M9 13.5L12 10.5L12 13.5L15 10.5";
  const frames = Array.from({ length: 19 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const points = Array.from({ length: 17 }, (_, j) => {
      const x = 7.7 + j * 0.5375;
      const y = 12 + (1.36 + 1.29 * Math.sin(a / 3)) * Math.sin((j * Math.PI) / 6 - a);
      return `${j ? "L" : "M"}${r(x)} ${r(y)}`;
    }).join("");
    return `${14 + i * 4}%{d:path("${points}");animation-timing-function:linear}`;
  });
  move(
    4,
    `0%,10%,90%,100%{d:path("${start}")}7%,20%,80%,94%{opacity:1}10%,14%,86%,90%{opacity:0}${frames.join("")}`,
  );
}
{
  const { move, ink } = score("circuit-opamp", 2320);
  const poses = [
    [0, 6, 19],
    [17, 7.4, 17.2],
    [38, 4.71, 20.45],
    [52, 5.12, 20.21],
    [69, 7.1, 17.71],
    [83, 5.43, 19.61],
    [100, 6, 19],
  ];
  move(1, poses.map(([t, x, y]) => `${t}%{d:path("M${x} 4L${y} 12L${x} 20Z")}`).join(""));
  for (const [i, h] of [
    [2, 8],
    [3, 16],
  ])
    move(i, poses.map(([t, x]) => `${t}%{d:path("M2 ${h}H${x}")}`).join(""));
  move(4, poses.map(([t, , y]) => `${t}%{d:path("M${y} 12H22")}`).join(""));
  ink(
    "M8 12Q9 8.5 10 12T12 12",
    "13%{opacity:0;transform:scale(.32)}34%,53%{opacity:1;transform:none}77%{opacity:0;transform:scale(.37)}",
    10,
    12,
    1.44,
  );
}
