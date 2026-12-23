import { score } from "./score.mjs";

// A tap depresses an individual key before its value reaches the display.
{
  const { move } = score("calculator", 1870);
  [2, 6, 4, 7, 3, 5].forEach((part, i) => {
    const t = [0, 16, 28, 43, 54, 69][i];
    move(
      part,
      `${t}%{transform:none}${t + 8}%{transform:scale(.44);opacity:.25}${t + 14}%{transform:scale(1.48);opacity:1}${t + 24}%{transform:none}`,
    );
  });
  move(
    1,
    "9%{transform:scaleX(.11)}27%{transform:scaleX(.41)}45%{transform:scaleX(.75)}64%{transform:scaleX(1)}81%{transform:scaleY(.13)}89%{transform:scaleY(1.17)}",
    16,
    7,
  );
}
{
  const { move, ink } = score("calendar-1", 1550);
  move(
    2,
    "18%,29%{transform:scaleY(.08);opacity:0}34%{transform:translateY(-2.1px) scaleY(.11);opacity:0}55%{transform:scaleY(1.13);opacity:1}72%{transform:scaleY(.93)}",
    12,
    14,
  );
  ink(
    "M6 9Q12 10 18 9",
    "3%{opacity:0}19%{opacity:1}39%{transform:translateY(8px) scaleX(.84);opacity:0}",
    12,
    10,
    1.72,
  );
}
for (const week of [true, false]) {
  const { move } = score(week ? "calendar-week" : "calendar-days", week ? 1530 : 1840);
  const n = week ? 3 : 6;
  for (let i = 0; i < n; i++) {
    const t = week ? [11, 28, 42][i] : [0, 11, 20, 29, 38, 51][i];
    move(
      (week ? 3 : 2) + i,
      `${t}%{transform:none}${t + 9}%{transform:scale(.32);opacity:.23}${t + 23}%{transform:scale(1.59);opacity:1}${t + 33}%{transform:scale(.86)}${t + 44}%{transform:none}`,
    );
  }
  if (week)
    move(
      2,
      "18%{transform:scaleX(.14)}32%{transform:scaleX(.37)}48%{transform:scaleX(.64)}66%{transform:scaleX(1.14)}81%{transform:none}",
      7.5,
      12,
    );
}
{
  const { move } = score("calendar-fold", 1660);
  // Endpoints stay under the outer mask while the crease rolls inwards.
  const crease = (p) => `d:path("M${p} 21V${p + 2}Q${p} ${p} ${p + 2} ${p}H21")`;
  move(
    1,
    `0%,100%{${crease(15)}}19%{${crease(16.7)}}44%,54%{${crease(12.74)}}73%{${crease(15.53)}}86%{${crease(14.8)}}`,
  );
  move(
    [4, 5],
    "9%{opacity:1}41%,56%{opacity:.18;transform:scale(.31)}78%{transform:scale(1.14)}",
  );
}
{
  const { move } = score("calendar-range", 1840);
  move(2, "11%{transform:scale(1.47)}23%{transform:scale(.76)}40%{transform:none}");
  move(
    3,
    "9%,18%{transform:scaleX(.08);opacity:.14}39%{transform:scaleX(1.12);opacity:1}54%{transform:none}",
    12,
    12,
  );
  move(
    4,
    "12%,38%{transform:scaleX(.08);opacity:.14}59%{transform:scaleX(1.11);opacity:1}72%{transform:none}",
    7.5,
    16,
  );
  move(
    5,
    "16%,54%{transform:scale(.29);opacity:.17}68%{transform:scale(1.57);opacity:1}83%{transform:scale(.87)}",
  );
}
{
  const { move, mask } = score("calendars", 1680);
  move(
    [1, 3, 4],
    "15%{transform:translate(1.08px,1.12px)}37%,51%{transform:translate(-4px,-3.72px)}74%{transform:translate(.41px,.44px)}",
    15,
    15,
  );
  mask("front", 3);
  move(
    2,
    "28%,46%{transform:translate(-1.34px,-1.34px)}71%{transform:translate(1.32px,.93px)}",
    9,
    9,
  );
}
