import { score, trace } from "./score.mjs";
{
  const { move } = score("component", 1830);
  // The diamonds move apart to turn, then index one slot clockwise.
  for (let i = 0; i < 4; i++) {
    const t = i * 1.7;
    move(
      i + 1,
      `${t}%{transform:none}${t + 15}%{transform:rotate(-6deg) scale(.92)}${t + 33}%{transform:rotate(16deg) scale(1.12)}${t + 59}%{transform:rotate(93deg) scale(1.05)}${t + 79}%,100%{transform:rotate(90deg)}`,
      12,
      12,
    );
  }
}
{
  const { move, ink } = score("computer", 1960);
  move(
    1,
    "11%,26%{opacity:.22}18%,34%{opacity:1;transform:scale(1.3)}51%{transform:none}",
  );
  move(
    2,
    "17%{transform:scaleX(.14)}48%{transform:scaleX(1.1)}63%{transform:none}",
    11,
    17,
  );
  move(
    3,
    "12%,28%{transform:scaleY(.26)}49%{transform:scaleY(1.11)}63%{transform:none}",
    12,
    5.5,
  );
  ink(
    "M9.51 5.5H14.49",
    "38%,87%{opacity:0;transform:scaleX(.11)}60%,75%{opacity:.76;transform:none}",
    9.51,
    5.5,
    1.51,
  );
}
{
  const { move, mask, ink } = score("concierge-bell", 1640);
  move(
    2,
    "17%{transform:translateY(2.34px)}31%{transform:translateY(-.95px)}45%{transform:translateY(.36px)}58%{transform:none}",
  );
  move(
    3,
    "17%{transform:translateY(.81px)}26%,49%{transform:rotate(-5deg)}37%{transform:rotate(6deg)}59%{transform:rotate(3deg)}73%{transform:rotate(-1deg)}",
    12,
    11,
  );
  mask("dome", 3);
  for (const x of [1, -1])
    ink(
      `M${12 + 7 * x} 7L${12 + 8.58 * x} 5.2`,
      `20%,48%,79%{opacity:0;transform:scale(.22)}33%,61%{opacity:.84;transform:none}`,
      12 + x * 7,
      7,
      1.68,
    );
}
{
  const { move } = score("cone", 1800);
  // The base remains level as the apex precesses.
  const tip = (x, y) =>
    `d:path("M4.07 19.169L${x - 0.92} ${y}A1 1 0 0 1 ${x + 0.92} ${y}L19.93 19.169A8 2.5 0 1 1 4.07 19.169Z")`;
  move(
    2,
    `0%,100%{${tip(12, 2.754)}}19%{${tip(6.75, 5)}}38%{${tip(12, 8)}}60%{${tip(17.25, 5)}}82%{${tip(10.68, 3.05)}}`,
  );
}
{
  const { move } = score("construction", 1820);
  move(
    1,
    "15%{transform:translateX(-1.28px)}37%{transform:translateX(1.1px)}58%{transform:translateX(-1.28px)}81%{transform:translateX(1px)}",
  );
  move(
    2,
    "18%{transform:scaleY(.35)}43%{transform:scaleY(1.1)}59%{transform:scaleY(.84)}78%{transform:none}",
    12,
    13,
  );
}
for (const type of ["contact", "contact-book", "contact-round"]) {
  const { move, mask } = score(type, 1840);
  if (type === "contact-book") {
    // Turn the cover around the binding. The spine stays in place.
    move(
      [1, 2, 3],
      "13%{transform:scaleX(1.08)}39%{transform:scaleX(.37)}58%{transform:scaleX(.68)}77%{transform:scaleX(1.03)}",
      7,
      12,
    );
    mask(3, 3);
  } else {
    move(
      1,
      "14%{transform:translate(-1.46px,.37px)}33%{transform:translate(1.34px,-.41px)}49%{transform:translateY(.81px) scaleY(.83)}68%{transform:translateY(-.53px)}81%{transform:none}",
    );
    move(
      2,
      "20%{transform:scaleX(.73)}39%{transform:scaleX(.94)}55%{transform:scaleX(.84)}77%{transform:none}",
      12,
      20,
    );
    if (type === "contact-round")
      move(4, "18%,54%{transform:scaleY(.41)}35%,71%{transform:scaleY(1.33)}", 12, 4);
  }
}
{
  const { move, carry } = score("container", 1920);
  carry(
    "16%{transform:translateY(2px)}42%,59%{transform:translateY(-2px)}78%{transform:translateY(2.24px)}88%{transform:translateY(1.3px)}",
  );
  for (let i = 0; i < 3; i++)
    move(
      i + 1,
      `${i * 7 + 8}%{transform:none}${i * 7 + 26}%{transform:scaleY(.13)}${i * 7 + 49}%{transform:scaleY(1.18)}${i * 7 + 69}%{transform:none}`,
      12,
      9,
    );
}
{
  const { move } = score("control-unit", 1880);
  const sliders = (x, y) => `d:path("M${x} 3.5V6.5M${y} 8.5V11.5")`;
  move(
    3,
    `0%,100%{${sliders(7, 9)}}23%{${sliders(10.5, 9)}}42%{${sliders(10.5, 5.5)}}63%{${sliders(6, 5.5)}}82%{${sliders(6, 10)}}`,
  );
}
{
  const { move } = score("cpu", 1590);
  // A signal enters through opposing pins before the core responds.
  const draw = (a, b) =>
    [9, 15]
      .map((x, i) => {
        const h = i ? b : a,
          v = i ? a : b;
        return `M${x} ${6 - h}V6M${x} ${18 + h}V18M${6 - v} ${x}H6M${18 + v} ${x}H18`;
      })
      .join("");
  const pins = (a, b) => `d:path("${draw(a, b)}")`;
  move(
    2,
    `0%,100%{${pins(3, 3)}}14%,58%{${pins(0.2, 4.6)}}31%,73%{${pins(4.6, 0.2)}}44%,88%{${pins(3, 3)}}`,
  );
  move(
    1,
    "15%,58%{transform:scale(.55)}31%,73%{transform:scale(1.3)}44%,88%{transform:none}",
  );
}
{
  const { move, ink } = score("crash-sensor", 1450);
  move(
    1,
    "19%{transform:translate(-.77px,0)}34%{transform:translate(.69px,0) scaleX(.96)}44%{transform:translate(-.72px,.14px)}65%{transform:none}",
  );
  trace(move, 2, 28, 19);
  ink(
    "M12.33 10.2L13.64 11.86",
    "34%,77%{transform:scale(.2);opacity:0}48%,58%{transform:none;opacity:1}",
    12.33,
    10.2,
    1,
  );
}
{
  const { move, ink } = score("credit-card", 1880);
  move(
    1,
    "15%{transform:translateY(1.78px)}43%{transform:translateY(5.41px)}69%{transform:translateY(-.27px)}",
  );
  trace(move, 2, 53, 23);
  ink(
    "M15 14L16.36 15.36L19.19 12.21",
    "0%,100%{stroke-dasharray:7.2 7.2;stroke-dashoffset:7.2}54%{stroke-dashoffset:7.2;opacity:0}58%{opacity:1}74%,84%{stroke-dashoffset:0;opacity:1}92%{opacity:0;stroke-dashoffset:0}",
    17,
    14,
    1.67,
  );
}
{
  const { move, mask } = score("credit-cards", 1830);
  move(
    [1, 3],
    "17%{transform:translate(.52px,-.53px) rotate(4deg)}45%,55%{transform:translate(1.2px,-3px) rotate(-4deg)}80%{transform:translate(-.16px,.29px) rotate(2deg)}",
    10,
    15,
  );
  mask("card", 3);
  move(
    2,
    "21%{transform:translate(-.45px,1px)}49%{transform:translate(-1.48px,1px)}76%{transform:translate(-.54px,.48px)}",
  );
}
{
  const { move } = score("crop", 1760);
  move(
    1,
    '0%,100%{d:path("M6 3V15.75A2.25 2.25 0 0 0 8.25 18H21")}28%,48%{d:path("M9 3V11.75A2.25 2.25 0 0 0 11.25 14H21")}74%{d:path("M5 3V16.75A2.25 2.25 0 0 0 7.25 19H21")}',
  );
  move(
    2,
    '0%,100%{d:path("M3 6H15.75A2.25 2.25 0 0 1 18 8.25V21")}33%,51%{d:path("M3 8H12.75A2.25 2.25 0 0 1 15 10.25V21")}76%{d:path("M3 5H16.75A2.25 2.25 0 0 1 19 7.25V21")}',
  );
}
{
  const { move, ink } = score("cross", 1780);
  move(
    1,
    "17%,49%{transform:scale(.8)}26%,59%{transform:scale(1.07)}36%,74%{transform:none}",
  );
  ink(
    "M7.1 12H10L11.41 9.5L12.9 14.5L14.3 12H17",
    "0%,100%{stroke-dasharray:20 20;stroke-dashoffset:20}18%{opacity:0;stroke-dashoffset:20}26%{opacity:1}66%{stroke-dashoffset:0;opacity:1}83%{opacity:0;stroke-dashoffset:-20}",
    12,
    12,
    1.19,
  );
}
{
  const { move, dot } = score("crosshair", 1720);
  const aim = (r) =>
    `d:path("M12 2L12 ${12 - r}M12 22L12 ${12 + r}M2 12L${12 - r} 12M22 12L${12 + r} 12")`;
  move(1, `0%,100%{${aim(4)}}22%,41%{${aim(6.6)}}63%,79%{${aim(2.71)}}`);
  dot(
    12,
    12,
    1.35,
    "0%{opacity:0}21%{opacity:1;transform:translate(-3px,-2px)}43%{transform:translate(3px,1px)}61%,79%{opacity:1;transform:none}94%{opacity:0}",
  );
}
{
  const { move, ink } = score("crt-monitor", 1680);
  move(3, "18%,27%{transform:scaleY(.08)}46%{transform:scaleY(1.13)}57%{transform:none}");
  move(4, "9%,21%{opacity:.15}14%,30%{opacity:1}");
  ink(
    "M5.8 6.13H8.7",
    "41%,87%{opacity:0}51%{opacity:.77;transform:none}78%{opacity:.77;transform:translateY(1.73px)}",
    7,
    6,
    0.72,
  );
}
