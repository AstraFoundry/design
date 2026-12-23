import { family } from "./badges.mjs";
import { score, drawSlash } from "./score.mjs";

family("film", "heart lock plus search star up x");
{
  const { move } = family("film-reel", "check plus star", {
    drawing:
      '<circle cx="6.99" cy="7.06" r="5.55"/><path d="M6.955 4.41h.07M4.305 7.06h.07M9.605 7.06h.07M6.955 9.71h.07" stroke-width="1.55"/><circle cx="6.99" cy="7.06" r=".52"/>',
  });
  move(
    2,
    "0%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.52,0,.24,1)}72%{transform:rotate(731deg)}81%{transform:rotate(714deg)}100%{transform:rotate(720deg)}",
    6.99,
    7.06,
  );
}
{
  const { move } = family("filter", "check cog minus off plus x", {
    drawing:
      '<path d="M1.39 3.53H14.61"/><path d="M2.86 7.12H11.83"/><path d="M3.64 10.78H7.31"/>',
  });
  for (const [i, t] of [
    [1, 0],
    [2, 9],
    [3, 18],
  ]) {
    move(
      i,
      `${10 + t}%{transform:translateX(-.74px) scaleX(.52)}${25 + t}%{transform:translateX(.35px) scaleX(.97)}${41 + t}%{transform:translateX(.56px) scaleX(.46)}${57 + t}%{transform:translateX(-.36px)}${76 + t}%{transform:none}`,
    );
  }
}
{
  const { move } = family("first-aid", "alert check plus", {
    drawing:
      '<path d="M7.11 13.59H3.81Q1.52 13.59 1.52 11.3V7.23Q1.52 4.94 3.81 4.94H12.19Q14.48 4.94 14.48 7.23"/><path d="M5.54 4.94V3.31Q5.54 2.16 6.69 2.16H9.31Q10.46 2.16 10.46 3.31V4.94"/><path d="M3.89 9.21H7.29M5.59 7.51V10.91"/>',
  });
  move(
    2,
    "13%{transform:scaleY(.4)}32%{transform:scaleY(1.19)}51%{transform:scaleY(.61)}69%{transform:scaleY(1.09)}",
    8,
    4.94,
  );
  move(
    3,
    "16%{transform:scale(.72)}29%{transform:scale(1.09)}37%{transform:scale(.86)}47%{transform:scale(1.04)}61%{transform:scale(.64)}73%{transform:none}",
  );
}
{
  const { move } = family("fitness-band", "bolt check plus sync", {
    drawing:
      '<path d="M7.21 11.74H5.65Q3.07 11.74 3.07 9.16V6.84Q3.07 4.26 5.65 4.26H9.96Q12.54 4.26 12.54 6.84V7.26M5.45 4.26V1.37H10.16V4.26M5.45 11.74V14.59H7.23"/><path d="M4.97 8.16H5.88L6.94 6.42L8.03 8.69L9.01 7.12H9.86"/>',
  });
  move(
    2,
    [
      [0, 6.42, 8.69],
      [14, 7.59, 8.3],
      [29, 6.06, 9.17],
      [43, 7.42, 8.26],
      [55, 6.42, 8.63],
      [66, 6.16, 9.1],
      [76, 7.37, 8.17],
      [100, 6.42, 8.69],
    ]
      .map(
        ([t, u, v]) =>
          `${t}%{d:path("M4.97 8.16H5.88L6.94 ${u}L8.03 ${v}L9.01 7.12H9.86")}`,
      )
      .join(""),
  );
}

{
  const { move } = family("flag", "alert check plus x", {
    drawing:
      '<path d="M2.71 1.94V14.19"/><path d="M2.71 1.94C6.01 1.94 10.49 1.94 13.64 1.94Q10.87 4.79 13.64 7.64C10.49 7.64 6.01 7.64 2.71 7.64"/>',
  });
  move(
    2,
    [
      [0, 0, 0, 0],
      [14, 1.71, -0.6, -0.39],
      [32, -0.83, 2.24, -1.21],
      [51, 2.06, -0.62, -0.73],
      [69, -0.71, 1.08, -1.47],
      [100, 0, 0, 0],
    ]
      .map(
        ([t, a, b, h]) =>
          `${t}%{d:path("M2.71 1.94C6.01 ${1.94 + a} 10.49 ${1.94 + b} 13.64 ${1.94 + h * 0.36}Q10.87 ${4.79 + h * 0.46} 13.64 ${7.64 + h * 0.44}C10.49 ${7.64 + b} 6.01 ${7.64 + a} 2.71 7.64")}`,
      )
      .join(""),
  );
  const off = score("flag-off", 2730);
  const wind = [
    [0, 21, 0, 0, 0],
    [16, 18.73, 1.2, 4, -3],
    [34, 20.32, 3.83, -1, 4],
    [51, 18.64, -0.87, 4, 1],
    [69, 21, 2.64, -1, 3],
    [83, 19.53, -0.71, 1.68, -1],
    [100, 21, 0, 0, 0],
  ];
  off.move(
    2,
    wind
      .map(
        ([t, x, y, a, b]) =>
          `${t}%{d:path("M4 3C9 ${3 + a} ${x - 5} ${3 + b} ${x} ${3 + y}A5.781 5.781 0 0 0 ${x} ${14 + y}C${x - 5} ${14 + b} 9 ${14 + a} 4 14Z")}`,
      )
      .join(""),
  );
  off.mask("cloth", 2, "M-12 -12H36V36H-12Z");
  drawSlash(off, 3, 52, 29);
}
{
  const { move } = family("flashcards", "check clock plus sparkle", {
    drawing:
      '<path d="M7.24 13.41H4Q1.62 13.41 1.62 11.03V7.52Q1.62 5.14 4 5.14H12Q14.38 5.14 14.38 7.52"/><path d="M3.92 2.43H12.08"/><path d="M4.12 8.12H7.82M4.12 10.64H6.51"/>',
  });
  move(
    [1, 3],
    "14%{transform:translateY(.41px) scale(.95)}32%{transform:scaleX(.41)}49%{transform:scaleX(1.04)}69%{transform:scaleX(.59)}82%{transform:none}",
    8,
    9.27,
  );
  move(
    2,
    "15%{transform:translateY(-.69px)}31%{transform:translateY(.66px) scaleX(1.24)}49%{transform:translateY(-.82px) scaleX(.61)}69%{transform:translateY(.71px) scaleX(1.16)}",
  );
}
{
  const a = score("flashlight-off", 2670, { separateStrokes: true });
  a.move(1, "14%,46%{transform:translate(-.88px,.88px)}27%,58%{transform:none}");
  for (const i of [3, 4, 5]) {
    const t = Math.abs(i - 3) * 3;
    a.move(
      i,
      `${10 + t}%,${36 + t}%{transform:scale(.42);opacity:0}${20 + t}%,${53 + t}%{transform:scale(1.07);opacity:1}${65 + t}%{transform:scale(.46);opacity:0}${81 + t}%{transform:none;opacity:1}`,
    );
  }
  drawSlash(a, 6, 54, 31);
}
{
  const { move } = family("flask", "alert check sparkle", {
    drawing:
      '<path d="M7.27 14.23H3.14Q1.38 14.23 2.14 12.63L5.07 7.02V1.95M3.91 1.95H10.12M8.96 1.95V7.02L9.79 8.14"/><path d="M3.62 9.8Q5.36 9.8 7.32 9.8"/>',
  });
  move(
    2,
    [
      [0, 9.8],
      [14, 11.27],
      [33, 8.14],
      [51, 10.86],
      [69, 8.49],
      [100, 9.8],
    ]
      .map(([t, y]) => `${t}%{d:path("M3.62 9.8Q5.36 ${y} 7.32 ${19.6 - y}")}`)
      .join(""),
  );
  const a = score("flask-off", 2710);
  a.move(
    1,
    [
      [0, 14, 14],
      [18, 11.24, 16.09],
      [37, 16.52, 11.16],
      [51, 12.26, 16.37],
      [68, 15.6, 12.22],
      [100, 14, 14],
    ]
      .map(([t, u, v]) => `${t}%{d:path("M7.308 14C10 ${u} 14 ${v} 16.692 14")}`)
      .join(""),
  );
  drawSlash(a, 4, 46, 31);
}

{
  // Foreshorten the display about the hinge, keeping the keypad still.
  const { move } = family("flip-phone", "check heart off x", {
    drawing:
      '<path d="M4.37 7.61L2.24 3.72Q2.24 1.88 4.08 1.88H8.71Q10.55 1.88 10.55 3.72L8.42 7.61Z"/><path d="M4.37 7.61L2.24 12.27Q2.24 14.11 4.08 14.11H8.71Q10.55 14.11 10.55 12.27L8.42 7.61"/><path d="M5.21 10.91H7.22"/>',
  });
  move(
    1,
    [
      [0, 1],
      [13, 1.09],
      [32, 0.31],
      [39, 0.38],
      [56, 0.97],
      [66, 1.06],
      [81, 0.79],
      [100, 1],
    ]
      .map(([t, v]) => {
        const top = 7.61 - 5.73 * v,
          bend = 7.61 - 3.89 * v;
        return `${t}%{d:path("M4.37 7.61L2.24 ${bend}Q2.24 ${top} 4.08 ${top}H8.71Q10.55 ${top} 10.55 ${bend}L8.42 7.61Z")}`;
      })
      .join(""),
  );
  move(
    3,
    "13%{transform:translateY(.54px) scaleX(.48)}24%{transform:none}54%{transform:translateY(.48px) scaleX(.52)}64%{transform:none}",
  );
}
{
  const { move, ink } = family("floor-lamp", "off");
  move(
    2,
    "14%{transform:rotate(-13deg)}31%{transform:rotate(10deg)}48%{transform:rotate(-7deg)}65%{transform:rotate(3deg)}79%{transform:none}",
    12,
    8,
  );
  for (const k of [-1, 1])
    ink(
      `M${8 + 2.53 * k} 7.24l${1.08 * k} 2.33`,
      "12%,58%{transform:scale(.53);opacity:0}25%,42%{transform:scale(1);opacity:1}33%{transform:scale(.8);opacity:.56}",
      8 + 2.53 * k,
      7.24,
      1,
    );
}
