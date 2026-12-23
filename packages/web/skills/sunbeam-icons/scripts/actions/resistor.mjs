import { score } from "./score.mjs";
const r = (x) => +x.toFixed(3);
{
  const { move } = score("circuit-resistor", 2360);
  // Send a crest along the actual folds. Both end leads stay level.
  const frames = Array.from({ length: 14 }, (_, i) => {
    const fold = (j) =>
      r(
        12 +
          (j % 2 ? 1 : -1) *
            (5 +
              3.91 * Math.exp(-((i - j - 2) ** 2) / 1.22) -
              2.47 * Math.exp(-((i - j - 5) ** 2) / 2.3)),
      );
    return `${i * 6 + 9}%{d:path("M2 12H4L6 ${fold(0)}L9 ${fold(1)}L12 ${fold(2)}L15 ${fold(3)}L18 ${fold(4)}L19.5 12H22")}`;
  });
  const rest = "M2 12H4L6 7L9 17L12 7L15 17L18 7L19.5 12H22";
  move(1, `0%,100%{d:path("${rest}")}${frames.join("")}`);
}
{
  const { move, ink } = score("circuit-resistor-iec", 2290);
  const stops = [
    [0, 6, 3],
    [18, 3.5, 5.4],
    [39, 7.89, 2.81],
    [54, 5, 4.81],
    [71, 7, 3.14],
    [82, 5.52, 3.27],
    [100, 6, 3],
  ];
  move(
    1,
    stops
      .map(
        ([t, w, h]) =>
          `${t}%{d:path("M${r(12 - w)} ${r(12 - h)}H${r(12 + w)}V${r(12 + h)}H${r(12 - w)}Z")}`,
      )
      .join(""),
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 2 : 3,
      stops
        .map(([t, w]) => `${t}%{d:path("M${12 + s * 10} 12H${r(12 + s * w)}")}`)
        .join(""),
    );
  ink(
    "M10 12H14",
    "16%{opacity:0;transform:scaleX(.26)}39%{opacity:1;transform:scaleX(2.21)}54%{opacity:1;transform:none}71%{opacity:1;transform:scaleX(1.87)}83%{opacity:0;transform:scaleX(.24)}",
    12,
    12,
    1.69,
  );
}
{
  const { move } = score("circuit-potentiometer", 2500);
  move(
    [2, 3],
    "19%{transform:rotate(47deg)}42%{transform:rotate(-53deg)}57%{transform:rotate(-27deg)}73%{transform:rotate(28deg)}85%{transform:rotate(-7deg)}",
    12,
    2,
  );
  const stops = [
    [0, 4],
    [19, 1.91],
    [42, 6.31],
    [57, 5.24],
    [73, 2.69],
    [85, 4.52],
    [100, 4],
  ];
  move(
    1,
    stops
      .map(
        ([t, h]) =>
          `${t}%{d:path("M2 15H4L6 ${r(15 - h)}L9 ${r(15 + h)}L12 ${r(15 - h)}L15 ${r(15 + h)}L18 ${r(15 - h)}L19.5 15H22")}`,
      )
      .join(""),
  );
}
{
  const { move } = score("circuit-photoresistor", 2400);
  for (const j of [0, 1]) {
    const t = 6 + j * 9;
    move(
      [2 + j * 2, 3 + j * 2],
      `${t}%{opacity:0;transform:translate(-1px,-1px) scale(.76)}${t + 11}%{opacity:1;transform:none}${t + 24}%{opacity:0;transform:translate(3px,3px) scale(.55)}${t + 29}%{opacity:0;transform:translate(-1px,-1px) scale(.68)}${t + 41}%{opacity:1;transform:none}${t + 54}%{opacity:0;transform:translate(3px,3px) scale(.55)}${t + 56}%{opacity:0;transform:none}${t + 71}%{opacity:1}`,
      7 + 7 * j,
      4,
    );
  }
  const stops = [
    [0, 4],
    [19, 4],
    [36, 1.14],
    [48, 4.4],
    [65, 1.28],
    [81, 4.64],
    [100, 4],
  ];
  move(
    1,
    stops
      .map(
        ([t, h]) =>
          `${t}%{d:path("M2 16H4L6 ${r(16 - h)}L9 ${r(16 + h)}L12 ${r(16 - h)}L15 ${r(16 + h)}L18 ${r(16 - h)}L19.5 16H22")}`,
      )
      .join(""),
  );
}

{
  const { move } = score("circuit-resistor-variable", 2310);
  // Sweep the adjustment arrow in parallel across the windings.
  move(
    [2, 3],
    "19%{transform:translate(-2px,-2px)}39%{transform:translate(2px,2px)}59%{transform:translate(-1px,-1px)}76%{transform:translate(1.5px,1.5px)}",
  );
  const stops = [
    [0, 4],
    [19, 2],
    [39, 6.16],
    [59, 3],
    [76, 5.48],
    [100, 4],
  ];
  move(
    1,
    stops
      .map(
        ([t, h]) =>
          `${t}%{d:path("M2 12H4L6 ${r(12 - h)}L9 ${r(12 + h)}L12 ${r(12 - h)}L15 ${r(12 + h)}L18 ${r(12 - h)}L19.5 12H22")}`,
      )
      .join(""),
  );
}
{
  const { move, ink } = score("circuit-thermistor", 2360);
  move(
    2,
    "15%{transform:translateY(.88px)}38%,53%{transform:translateY(-3.54px)}74%{transform:translateY(1.46px)}",
  );
  move(
    1,
    "16%{transform:none}41%,54%{transform:scaleY(.66)}75%{transform:scaleY(1.23)}",
    12,
    12,
  );
  for (const j of [0, 1]) {
    const t = 9 + j * 8;
    ink(
      `M${5 + 4 * j} 6Q${6.5 + 4 * j} 5 ${5 + 4 * j} 3`,
      `${t}%{opacity:0;transform:translateY(1px) scaleY(.43)}${t + 14}%{opacity:1;transform:none}${t + 26}%{opacity:1;transform:skewX(14deg)}${t + 42}%{opacity:0;transform:translateY(-.77px) scaleY(.7)}`,
      5 + 4 * j,
      4,
      1.55,
    );
  }
}
