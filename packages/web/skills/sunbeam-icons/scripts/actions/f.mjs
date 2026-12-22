import { score, trace } from "./score.mjs";
{
  const { move } = score("film", 1900, { separateStrokes: true });
  // The three pairs travel at the same speed, five units apart.
  // Only the pair leaving the frame wraps to the opposite side.
  for (let i = 0; i < 3; i++) {
    const y = 7 + 5 * i,
      delay = i * 30;
    const frames = [
      [0, y, 1],
      [5 + delay, 7, 1],
      [12 + delay, 5.84, 0],
      [22 + delay, 18.16, 0],
      [29 + delay, 17, 1],
      [100, y, 1],
    ];
    move(
      [3 + 2 * i, 4 + 2 * i],
      frames
        .map(
          ([t, h, alpha]) =>
            `${t}%{opacity:${alpha};transform:translateY(${+(h - y).toFixed(3)}px);animation-timing-function:linear}`,
        )
        .join(""),
    );
  }
}
{
  const { move } = score("film-reel", 2080);
  move([3, 4, 5, 6], "0%{transform:none}100%{transform:rotate(-540deg)}", 8, 8);
  move(
    2,
    "19%{transform:scaleX(.16)}48%{transform:scaleX(1.12)}64%{transform:scaleX(.37)}83%{transform:scaleX(1.04)}",
    8,
    14,
  );
}
{
  const { move, dot } = score("filter", 1960);
  for (let i = 0; i < 3; i++) {
    const t = i * 12;
    move(
      i + 1,
      `${t}%{transform:none}${t + 17}%{transform:scaleX(.39)}${t + 38}%{transform:scaleX(1.06)}${t + 59}%{transform:none}`,
    );
  }
  for (const x of [5, 19])
    dot(
      x,
      5,
      1.22,
      `16%{opacity:0;transform:translateY(-2px)}29%{opacity:1;transform:translate(${x === 5 ? 2 : -2}px,3.71px)}49%{opacity:.83;transform:translate(${x === 5 ? 4 : -4}px,11.7px)}62%{opacity:0;transform:translate(${x === 5 ? 5.9 : -5.9}px,13.3px) scale(.46)}`,
    );
}
{
  const { move, ink } = score("fingerprint", 2170);
  move(
    1,
    "18%{transform:scale(.93)}39%{transform:scale(1.026)}61%{transform:scale(.98)}",
  );
  trace(move, 2, 32, 42);
  trace(move, 3, 51, 25);
  ink(
    "M2 6H22",
    "0%,15%{opacity:0;transform:scaleX(.48)}25%{opacity:.7;transform:none}68%{opacity:.7;transform:translateY(12px)}79%{opacity:0;transform:translateY(15px) scaleX(.53)}",
    12,
    6,
    1.37,
  );
}
{
  const { carry, ink } = score("fire-truck", 1880);
  carry(
    "18%{transform:translateX(-.88px)}45%{transform:translate(.85px,.64px) rotate(1deg)}67%{transform:translateX(.39px)}",
  );
  for (const x of [6.5, 17.5])
    ink(
      `M${x - 0.79} 18h1.58`,
      "0%,100%{opacity:0}0%{transform:none}18%,83%{opacity:1}100%{transform:rotate(540deg)}",
      x,
      18,
      0.94,
    );
  ink(
    "M16.73 3.22L17.77 1.63M18.6 5.48L21.4 4.48",
    "9%,36%,61%,88%{opacity:0;transform:scale(.26)}22%,49%,73%{opacity:1;transform:none}",
    17,
    4,
    1.45,
  );
}
{
  const { ink } = score("fireplace", 2180);
  const flame = (x, y) =>
    `d:path("M9.44 17.74Q9.44 16.16 ${x} ${y}Q14.56 16.14 14.56 17.74A2.56 2.56 0 0 1 9.44 17.74Z")`;
  ink(
    "M9.44 17.74Q9.44 16.16 12 12Q14.56 16.14 14.56 17.74A2.56 2.56 0 0 1 9.44 17.74Z",
    `0%,100%{opacity:0;${flame(12, 17)}}18%{opacity:1;${flame(11, 12.11)}}31%{${flame(12.8, 14)}}49%{${flame(11.73, 10.92)}}61%{${flame(13.6, 12.84)}}76%{opacity:1;${flame(11.51, 11.27)}}`,
    12,
    16,
    1.57,
  );
}
{
  const { move } = score("first-aid", 1760);
  move(
    1,
    "14%,52%{transform:scale(.65)}26%,64%{transform:scale(1.25)}37%,77%{transform:none}",
  );
  move(
    2,
    "18%{transform:scaleY(.36)}35%{transform:scaleY(1.21)}54%{transform:none}",
    12,
    6,
  );
}
{
  const { move, carry } = score("fish", 2000);
  carry(
    "14%{transform:translateX(-.48px) rotate(3deg)}38%{transform:translate(.7px,-1.8px) rotate(-6deg)}68%{transform:translate(-.46px,1px) rotate(4deg)}",
    12,
    12,
  );
  move(
    3,
    "12%,42%,72%{transform:rotate(17deg) scaleX(.81)}27%,57%,86%{transform:rotate(-19deg) scaleX(.83)}",
    7.4,
    12,
  );
  move(1, "19%,32%,72%,84%{transform:none}26%,78%{transform:scaleY(.14)}");
}
{
  const { ink } = score("fitness-band", 2020);
  ink(
    "M8.35 12.4H10L11.33 9.33L12.78 14.74L14 12H15.73",
    "0%,100%{stroke-dasharray:19 19;stroke-dashoffset:19;opacity:0}12%{stroke-dashoffset:19;opacity:0}27%{opacity:1}64%,74%{stroke-dashoffset:0;opacity:1}92%{stroke-dashoffset:-19;opacity:0}",
    12,
    12,
    1.55,
  );
}
{
  const { move } = score("flag", 2220);
  // Both hems share the same travelling wave and are pinned at the pole.
  const cloth = (x, y, a, b) =>
    `d:path("M4 3C9 ${3 + a} ${x - 5} ${3 + b} ${x} ${3 + y}A5.781 5.781 0 0 0 ${x} ${14 + y}C${x - 5} ${14 + b} 9 ${14 + a} 4 14Z")`;
  move(
    2,
    `0%,100%{${cloth(21, 0, 0, 0)}}17%{${cloth(18.73, 1.2, 4, -3)}}34%{${cloth(20.32, 3.83, -1, 4)}}51%{${cloth(18.64, -0.87, 4, 1)}}69%{${cloth(21, 2.64, -1, 3)}}83%{${cloth(19.53, -0.71, 1.68, -1)}}`,
  );
}
for (const right of [false, true]) {
  const { move, mask } = score(right ? "flag-triangle-right" : "flag-triangle", 1910);
  move(
    2,
    `16%,58%{transform:skewY(${right ? 14 : 12}deg) scaleX(.74)}36%{transform:skewY(-8deg) scaleX(1.09)}77%{transform:skewY(-5deg) scaleX(1.04)}`,
    right ? 5 : 6,
    9,
  );
  mask("cloth", 2);
}
{
  const { move } = score("flame", 1850);
  move(
    1,
    "18%{transform:scale(.47)}37%{transform:scale(1.19)}58%{transform:scale(.76)}74%{transform:scale(1.18)}",
    12,
    16,
  );
  move(
    2,
    "13%{transform:skewX(-9deg) scaleY(.83)}32%{transform:skewX(6deg) scaleY(1.03)}47%{transform:skewX(-5deg) scaleY(.87)}65%{transform:skewX(9deg)}81%{transform:skewX(-3deg) scaleY(.91)}",
    12,
    22,
  );
}
{
  const { move } = score("flashcards", 1900);
  move(
    [1, 3],
    "22%{transform:translateY(-.57px) rotate(-7deg)}42%,52%{transform:scaleX(.14)}73%{transform:rotate(6deg)}",
    8,
    9,
  );
  move(
    2,
    "41%,49%{transform:translateY(1px) scaleX(1.21)}74%{transform:translateY(-.79px)}",
  );
}
{
  const { move } = score("flashlight", 1690, { separateStrokes: true });
  move(1, "12%,69%{transform:translate(-.75px,.75px)}25%,83%{transform:none}");
  for (const i of [3, 4, 5])
    move(
      i,
      `12%,42%,81%{transform:scale(.59);opacity:0}24%,59%{transform:scale(1.02);opacity:1}`,
      12,
      12,
    );
}
for (const round of [true, false]) {
  const { move, carry, dot } = score(round ? "flask-round" : "flask", 2080);
  carry(
    "18%{transform:rotate(-9deg)}41%{transform:rotate(11deg)}62%{transform:rotate(-6deg)}81%{transform:rotate(3deg)}",
    12,
    15,
  );
  const surface = (a, b, c) =>
    `d:path("M${round ? 5.072 : 7.308} 14C${round ? 8 : 10} ${a} ${round ? 16 : 14} ${b} ${round ? 18.928 : 16.692} ${c}")`;
  move(
    1,
    `0%,100%{${surface(14, 14, 14)}}22%{${surface(12.36, 16.38, 14)}}43%{${surface(16.7, 11.81, 14)}}65%{${surface(12.21, 15.65, 14)}}83%{${surface(14.87, 13.43, 14)}}`,
  );
  for (const i of [0, 1]) {
    const t = i * 27;
    dot(
      10.66 + 2.41 * i,
      18.51,
      0.85,
      `${t}%,${t + 61}%{opacity:0;transform:scale(.28)}${t + 13}%{opacity:.63;transform:none}${t + 33}%{opacity:.73;transform:translate(-.48px,-2.31px)}${t + 51}%{opacity:0;transform:translate(.51px,-5.63px) scale(.46)}`,
    );
  }
}
{
  const { move } = score("flip-phone", 1820);
  const phone = (y, x) =>
    `d:path("M6 8L4 ${y}Q4 ${x} 6 ${x}H10Q12 ${x} 12 ${y}L10 8ZM6 8L4 12Q4 14 6 14H10Q12 14 12 12L10 8")`;
  move(
    1,
    `0%,100%{${phone(4, 2)}}23%{${phone(6, 4)}}41%,55%{${phone(7.7, 7.31)}}77%{${phone(3.6, 1.68)}}`,
  );
  move(2, "34%,54%{opacity:.14}68%,83%{opacity:1;transform:scaleX(1.2)}");
}
{
  const { move, ink } = score("floor-lamp", 2000);
  move(
    2,
    "18%{transform:rotate(-8deg)}38%{transform:rotate(6deg)}58%{transform:rotate(-4deg)}77%{transform:rotate(2deg)}",
    12,
    8,
  );
  for (const x of [-1, 1])
    ink(
      `M${12 + 4 * x} 10.73l${x * 3.61} 6.93`,
      "12%,33%,92%{opacity:0;transform:scale(.31)}23%,49%,77%{opacity:.71;transform:none}",
      12 + 4 * x,
      10.73,
      1.52,
    );
}
{
  const { move } = score("flower", 2090);
  move(
    2,
    "18%{transform:rotate(-16deg) scale(.53)}53%{transform:rotate(58deg) scale(1.03)}71%{transform:rotate(77deg) scale(.93)}88%,100%{transform:rotate(72deg)}",
    12,
    12,
  );
  move(1, "23%{transform:scale(.54)}51%{transform:scale(1.32)}73%{transform:scale(.92)}");
}
{
  const { move } = score("flower-tulip", 2180);
  move(
    2,
    "21%{transform:rotate(-28deg) scale(.41)}55%{transform:rotate(6deg) scale(1.06)}77%{transform:rotate(-4deg)}",
    12,
    21.5,
  );
  move(
    3,
    "19%{transform:scale(.45,.67)}47%{transform:scale(1.16,1.06)}66%{transform:rotate(8deg) scaleX(.89)}83%{transform:rotate(-4deg)}",
    12,
    14.5,
  );
}
{
  const { move, ink } = score("flute", 1840);
  move(
    2,
    "15%,53%{transform:translate(.69px,-.69px)}32%,73%{transform:translate(-.69px,.69px)}",
  );
  for (const i of [0, 1]) {
    const t = i * 29;
    ink(
      "M9.4 12.4Q12.4 13.54 12.22 10.16",
      `${t + 5}%,${t + 54}%{opacity:0;transform:translate(.61px,-.77px) scale(.54)}${t + 24}%{opacity:.81;transform:none}${t + 43}%{opacity:0;transform:translate(.57px,.85px)}`,
      11,
      11,
      0.93,
    );
  }
}
{
  const { move } = score("focus", 1590);
  move(
    1,
    "18%{transform:translate(2px,-2px) scale(1.21)}44%{transform:translate(-1px,1px)}68%{transform:scale(.61)}83%{transform:scale(1.13)}",
  );
  move(
    2,
    "15%{transform:scale(1.08)}39%{transform:scale(.76)}59%{transform:scale(1.02)}74%{transform:scale(.81)}",
    12,
    12,
  );
}
for (const vertical of [true, false]) {
  const { move } = score(vertical ? "fold-vertical" : "fold-horizontal", 1640);
  for (const i of [2, 3]) {
    const d = i === 2 ? 1 : -1;
    const translate = (n) => `transform:translate${vertical ? "Y" : "X"}(${n * d}px)`;
    move(
      i,
      `12%{${translate(-0.59)}}32%{${translate(2.16)}}49%{${translate(0.16)}}66%{${translate(2.05)}}83%{${translate(-0.21)}}`,
    );
  }
  move(
    1,
    `32%,66%{transform:scale${vertical ? "X" : "Y"}(.59)}48%,82%{transform:none}`,
    12,
    12,
  );
}
