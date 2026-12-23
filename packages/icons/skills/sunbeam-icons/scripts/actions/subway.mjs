import line from "../data/line.json" with { type: "json" };
import { score, trace } from "./score.mjs";
{
  const { move, carry } = score("strawberry", 2220, { separateStrokes: true });
  carry(
    "24%{transform:translateY(1.16px) rotate(-11deg) scale(.83)}59%{transform:rotate(9deg) scale(.89)}79%{transform:rotate(-4deg) scale(.94)}",
    12,
    12,
  );
  move(
    1,
    "21%{transform:scale(.61)}44%{transform:scale(1.18)}64%{transform:scale(.86)}",
    17,
    7,
  );
  move(
    2,
    "27%{transform:rotate(21deg)}52%{transform:rotate(-21deg)}73%{transform:rotate(7deg)}",
    17,
    7,
  );
  for (const [i, j] of [9, 10, 6, 11, 7, 4, 8, 5].entries()) {
    const t = 5 + i * 7;
    move(
      j,
      `${t}%{transform:none}${t + 10}%{transform:scale(.21)}${t + 22}%{transform:scale(1.4)}${t + 34}%{transform:none}`,
    );
  }
}
{
  const { move, reveal } = score("street-lamp", 2360);
  reveal("rays", "0%,100%{opacity:0}14%,81%{opacity:1}");
  const light = [
    [0, 0, 1],
    [14, 0.04, 0.08],
    [23, 0.43, 0.8],
    [31, 0, 0.14],
    [49, 1, 1],
    [66, 0.84, 0.94],
    [81, 0.29, 0.74],
    [100, 0, 1],
  ];
  move(
    1,
    light
      .map(
        ([t, k, a]) =>
          `${t}%{d:path("M12.257 12.47L${12.243 - k * 1.38} ${12.53 + k * 4.25}M15 12.5L15 ${13 + k * 7}M17.743 12.47L${17.757 + k * 1.38} ${12.53 + k * 4.25}");opacity:${a}}`,
      )
      .join(""),
  );
}
for (const horizontal of [false, true]) {
  const name = horizontal ? "stretch-horizontal" : "stretch-vertical";
  const { move } = score(name, 2090);
  // Move the ends as pairs of corners so extension never changes the radius.
  for (const [i, [, rest]] of [...line[name].matchAll(/<path d="([^"]+)"/g)].entries()) {
    const poses = [
      [0, 0, 0],
      [20, 0, 9],
      [41, 4, 4],
      [63, 9, 0],
      [82, 0, 0],
    ];
    move(
      i + 1,
      poses
        .map(([t, a, b]) => {
          let idx = 0;
          const d = rest.replace(/[\d.]+/g, (n) => {
            if (idx++ % 2 !== (horizontal ? 0 : 1)) return n;
            return +(+n + (n < 12 ? (i ? b : a) : -(i ? a : b))).toFixed(3);
          });
          return `${t + i * 9}%{d:path("${d}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("strikethrough", 1870);
  move(
    1,
    "0%,100%{stroke-dasharray:1.2 1.2;stroke-dashoffset:0}21%,37%{stroke-dashoffset:1.18;opacity:0}44%{opacity:1}67%{stroke-dashoffset:0}",
  );
  move(
    2,
    "21%{transform:skewX(-11deg)}49%{transform:skewX(-11deg)}71%{transform:skewX(5deg)}",
    12,
    12,
  );
}
{
  const { move } = score("stroke-width", 2220);
  move(1, "21%,41%{stroke-width:4.68}61%,78%{stroke-width:2.94}");
  move(2, "26%,46%{transform:scaleY(.6)}66%,80%{transform:scaleY(1.59)}", 12, 10.5);
  move(3, "31%,51%{transform:scaleY(.6)}71%,84%{transform:scaleY(.36)}", 12, 19.5);
}
{
  const { move, carry } = score("stroller", 2280);
  carry(
    "23%{transform:translateX(-2.41px) scale(.84)}42%{transform:translateX(-.37px) rotate(-13deg) scale(.79)}61%{transform:translate(1.19px,-1.32px) rotate(4deg) scale(.84)}78%{transform:translateX(2.24px) scale(.83)}",
    12,
    19,
  );
  move(
    2,
    "28%{transform:none}49%{transform:translate(.61px,-1.26px)}65%{transform:translateY(.48px)}83%{transform:none}",
  );
}
{
  const { move } = score("stylus", 2220);
  const taps = [
    [0, 0, 0],
    [18, 1.57, -16],
    [33, -3.42, 0],
    [49, 1.06, 12],
    [63, -3.42, 0],
    [78, -0.74, 9],
    [100, 0, 0],
  ];
  move(
    3,
    taps
      .map(
        ([t, q, r]) =>
          `${t}%{transform:translate(${q}px,${-q}px) rotate(${r}deg) scale(${r ? 0.77 : 1})}`,
      )
      .join(""),
    7.673,
    16.327,
  );
  for (const i of [1, 2]) {
    const f = (i - 1) * 6;
    move(
      i,
      `17%,${30 + f}%{opacity:0;transform:translate(1.33px,-1.33px) scale(.45)}${39 + f}%{opacity:1;transform:none}${51 + f}%,${61 + f}%{opacity:0;transform:translate(1.33px,-1.33px) scale(.45)}${71 + f}%{opacity:1;transform:none}`,
    );
  }
}
{
  const { move, carry, dot } = score("submarine", 2620, { separateStrokes: true });
  carry(
    "23%{transform:translate(1px,1.8px) scale(.84)}56%{transform:translate(-2.28px,-1.61px) rotate(7deg) scale(.79)}74%{transform:translate(-2px,-.26px) rotate(-4deg) scale(.84)}",
    12,
    12,
  );
  const scope = [
    [0, 4],
    [21, 6.5],
    [43, 3],
    [59, 2.61],
    [74, 5.61],
    [100, 4],
  ];
  move(4, scope.map(([t, y]) => `${t}%{d:path("M11 7L11 ${y}")}`).join(""));
  move(5, scope.map(([t, y]) => `${t}%{transform:translateY(${y - 4}px)}`).join(""));
  move(
    7,
    Array.from(
      { length: 11 },
      (_, i) => `${i * 9}%{transform:scaleY(${i % 2 ? 0.14 : 1})}`,
    ).join(""),
    22,
    15,
  );
  for (const i of [0, 1]) {
    const t = 38 + i * 13;
    dot(
      20,
      13,
      1.15 - i * 0.35,
      `${t}%{opacity:0;transform:scale(.2)}${t + 8}%{opacity:1;transform:translate(1px,-2px)}${t + 20}%{opacity:1;transform:translate(-.5px,-5px)}${t + 32}%{opacity:0;transform:translate(1px,-9px)}`,
    );
  }
}
{
  const { move } = score("subtitles", 2130, { separateStrokes: true });
  trace(move, 1, 19, 16);
  trace(move, 2, 38, 14);
  trace(move, 3, 56, 25);
}
// Project each wheel contact with the same translation and scale
// as the carriage. The rail ends nearest the viewer stay fixed.
function railJourney(name, ms, poses) {
  const tram = name === "tram";
  const { move, mask } = score(name, ms);
  move(
    tram ? [1, 2, 3, 5, 6] : [1, 2, 3, 5],
    poses
      .map(([t, q, x = 0]) => {
        const shift = x ? `translateX(${x}px) ` : "";
        return `${t}%{transform:${shift}translateY(${q * 14}px) scale(${1 + q})}`;
      })
      .join(""),
    12,
    19,
  );
  mask("body", tram ? 6 : 5);
  move(
    4,
    poses
      .map(
        ([t, q, x = 0]) =>
          `${t}%{d:path("M${8 - 4 * q + x} ${19 + 14 * q}L6 22M${16 + 4 * q + x} ${19 + 14 * q}L18 22")}`,
      )
      .join(""),
  );
}
railJourney("subway", 2530, [
  [0, 0],
  [16, 0.044],
  [39, -0.36],
  [52, -0.43],
  [76, 0.078],
  [88, -0.046],
  [100, 0],
]);
railJourney("train", 2440, [
  [0, 0],
  [18, -0.11],
  [36, -0.38],
  [48, -0.46],
  [69, 0.084],
  [82, -0.061],
  [91, 0.024],
  [100, 0],
]);
railJourney("tram", 2580, [
  [0, 0],
  [17, -0.12, -1],
  [36, -0.29, 2.8],
  [53, -0.34, 3.3],
  [71, -0.16, -1.82],
  [87, 0.046, 0.3],
  [100, 0],
]);
{
  const { move, carry } = score("suitcase-rolling", 2470);
  // Lower the handle into the case. Pull it out to roll about the right wheel.
  move(1, "15%,26%{transform:scaleY(.12)}39%{transform:none}", 12, 5);
  carry(
    "18%{transform:translateX(-1.33px)}38%{transform:translateX(-2.6px) scale(.88)}53%{transform:translateX(-2.53px) rotate(17deg) scale(.82)}72%{transform:translateX(.61px) rotate(13deg) scale(.82)}84%{transform:translateX(1.28px) scale(.91)}",
    16.5,
    21.4,
  );
}
