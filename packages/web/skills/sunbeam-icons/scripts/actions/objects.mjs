import { score } from "./score.mjs";

{
  const { move, ink } = score("anchor", 1670);
  // Let the chain carry the weight before the flukes catch.
  move(
    [1, 2],
    "13%{transform:rotate(-6deg) translateY(-.94px)}36%{transform:rotate(4deg) translateY(.91px)}51%{transform:rotate(-4deg) translateY(.34px)}69%{transform:rotate(2deg)}85%{transform:rotate(-.75deg)}",
    12,
    4,
  );
  ink(
    "M5 15Q7 14 9 15M15 15Q17 14 19 15",
    "28%{opacity:0;transform:scaleX(.4)}41%{opacity:.86}69%{opacity:0;transform:translateY(-1.6px) scaleX(.96)}",
    12,
    17,
  );
}
{
  const { move, ink } = score("angry", 1600);
  move(
    1,
    "16%{transform:translateY(-.85px)}33%,55%{transform:translateY(1.3px) scaleX(.83)}61%{transform:translate(-.59px,1px)}67%{transform:translate(.55px,1px)}73%{transform:translate(-.35px,.78px)}",
  );
  move(
    2,
    "13%{transform:scaleX(.68)}37%,66%{transform:scale(1.28,1.65) translateY(.48px)}83%{transform:scale(.87)}",
  );
  ink(
    "M11 5.5L12 6.5L13 5.5",
    "21%,69%{opacity:0;transform:scale(.22)}33%,59%{opacity:1;transform:scale(1)}",
    12,
    6,
    1.44,
  );
}
{
  const { move } = score("annoyed", 1710);
  move(
    1,
    "15%{transform:translate(-1.2px,1px)}38%,64%{transform:translate(1.65px,-.85px) rotate(7deg)}79%{transform:translate(.6px,.49px)}",
  );
  move(
    2,
    "14%{transform:none}35%,63%{transform:translateX(-1.38px) rotate(-17deg) scaleX(.72)}77%{transform:rotate(4deg) scaleX(1.08)}",
  );
}
{
  const { move } = score("antenna", 1760);
  move(4, "8%,48%{transform:scale(1.27)}17%,60%{transform:scale(.76)}", 12, 9);
  for (const i of [1, 2]) {
    const wave = (t) =>
      `${t}%{transform:scale(.74);opacity:0}${t + 14}%{transform:scale(.93);opacity:1}${t + 28}%{transform:scale(1.08);opacity:0}`;
    move(i, wave(6 * i) + wave(40 + 6 * i), 12, 9);
  }
}
{
  const { move, ink } = score("anvil", 1480);
  move(
    1,
    "14%,55%{transform:none}22%{transform:scaleY(.81)}30%,69%{transform:scaleY(1.04)}40%,77%{transform:scaleY(.98)}61%{transform:scaleY(.89)}",
    12,
    19,
  );
  ink(
    "M12 1.5L12 4",
    "0%,52%{opacity:0;transform:translateY(-1px)}16%,56%{opacity:1;transform:translateY(1px)}22%,62%{opacity:0;transform:translateY(3px)}",
    12,
    4,
    2,
  );
  for (const dir of [-1, 1])
    ink(
      `M${12 + dir * 2} 5l${dir * 2} -1.5`,
      "17%,58%{opacity:0;transform:scale(.23)}26%,66%{opacity:1;transform:scale(1.3)}42%,85%{opacity:0;transform:scale(1.98)}",
      12,
      5,
    );
}
{
  const { move } = score("aperture", 1570);
  // Solve each blade against the circle. Every inner corner lies on the
  // previous blade, even when the aperture is nearly closed.
  const iris = (r, angle) => {
    const blades = Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3,
        s = Math.sin(a),
        c = Math.cos(a);
      const point = (x) =>
        [12 + x * c + r * s, 12 + x * s - r * c].map((v) => +v.toFixed(3)).join(" ");
      return "M" + point(-r / Math.sqrt(3)) + "L" + point(Math.sqrt(100 - r * r));
    }).join("");
    return `d:path("${blades}");transform:rotate(${angle}deg)`;
  };
  move(
    1,
    `0%{${iris(4, 0)}}21%{${iris(5.75, -13)}}43%,50%{${iris(0.74, 46)}}75%{${iris(4.62, 65)}}100%{${iris(4, 60)}}`,
    12,
    12,
  );
}
{
  const { move, ink } = score("app-window", 1340);
  move(1, "22%,54%{transform:translateY(3px)}75%{transform:translateY(-.48px)}");
  ink(
    "M6 8H12",
    "9%,64%{transform:scaleX(0);opacity:0}30%,46%{transform:scaleX(1);opacity:1}",
    6,
    8,
    1.75,
  );
  ink(
    "M6 16H18",
    "27%,88%{transform:scaleX(0);opacity:0}54%,68%{transform:scaleX(1);opacity:.74}",
    6,
    16,
    1.75,
  );
}
{
  const { move, ink } = score("app-window-mac", 1460);
  for (let i = 0; i < 3; i++) {
    const t = i * 13;
    move(
      i + 1,
      `${t}%{transform:none}${t + 12}%{transform:translateY(1.35px) scale(.66)}${t + 22}%{transform:translateY(-.41px) scale(1.24)}${t + 36}%{transform:none}`,
    );
  }
  ink(
    "M6 13H18V17H6Z",
    "31%,94%{opacity:0;transform:scale(.12)}57%,74%{opacity:.94;transform:scale(1)}",
    15,
    11,
    1.6,
  );
}
{
  const { move, ink } = score("app-windows", 1500);
  // Keep the foreground and its occlusion mask still while minimizing the rear window.
  move(
    2,
    "15%{transform:translateY(-.58px)}43%,54%{transform:translateY(4.5px) scale(.46);opacity:0}78%{transform:translateY(-.33px) scale(1.026)}",
    11,
    12,
  );
  move(1, "26%,83%{transform:none}45%,60%{transform:translateY(2.75px)}");
  ink(
    "M6 14.5H12",
    "28%,78%{opacity:0;transform:scaleX(.11)}45%,57%{opacity:1;transform:scaleX(1)}",
    6,
    14.5,
    1.6,
  );
}
{
  const { move } = score("appearance", 1470);
  move(
    2,
    "12%{transform:rotate(-14deg)}45%,62%{transform:rotate(180deg)}88%{transform:rotate(370deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = score("apple", 1580);
  move(
    1,
    "19%{transform:rotate(-27deg)}39%{transform:rotate(21deg)}68%{transform:rotate(-8deg)}",
    12,
    6,
  );
  move(
    2,
    "17%{transform:rotate(-9deg) scale(.12);opacity:0}29%{transform:rotate(32deg) scale(.25);opacity:.46}57%{transform:rotate(-10deg) scale(1.29)}73%{transform:rotate(6deg) scale(.93)}",
    15.76,
    5.63,
  );
}
{
  const { move, dot } = score("arcade-machine", 1680);
  const screen = (x, y) => `d:path("M5 7H10M3.5 10H10M${x} ${y}h.5")`;
  move(
    2,
    `0%,100%{${screen(7.5, 5)}}18%{${screen(5.8, 4)}}38%{${screen(10, 5)}}62%{${screen(6.4, 3.7)}}81%{${screen(9, 4.6)}}`,
  );
  dot(5.3, 5.15, 0.54, "12%{opacity:0}19%{opacity:1}29%{opacity:0}");
  dot(10.3, 3.68, 0.54, "30%{opacity:0}41%{opacity:1}56%{opacity:0}");
}
{
  const { move, ink } = score("archive", 1510);
  move(
    3,
    "17%,48%{transform:translateY(-1.57px) rotate(-3deg)}64%{transform:translateY(.56px)}76%{transform:translateY(-.26px)}",
    12,
    6,
  );
  move(
    1,
    "12%{transform:none}34%,49%{transform:translateY(4.6px)}72%{transform:translateY(-.5px)}",
  );
  ink(
    "M8 8H16V10.5H8Z",
    "10%{opacity:0}25%{opacity:1;transform:none}45%{opacity:.73;transform:translateY(2.5px)}51%{opacity:0;transform:translateY(3px)}",
    12,
    9,
    1.6,
  );
}
{
  const { move } = score("armchair", 1560);
  const seat = (h) =>
    `d:path("M2 17V12A2 2 0 0 1 6 12V14Q12 ${h} 18 14V12A2 2 0 0 1 22 12V17A1 1 0 0 1 21 18H3A1 1 0 0 1 2 17Z")`;
  move(3, `0%,100%{${seat(14)}}28%,48%{${seat(17.2)}}67%{${seat(11.7)}}82%{${seat(15)}}`);
  move(
    1,
    "32%,51%{transform:scaleY(.59)}68%{transform:scaleY(1.14)}84%{transform:scaleY(.94)}",
    12,
    10,
  );
}
{
  const { move } = score("asterisk", 1390);
  // Extend the three diameters in order as the asterisk turns.
  const star = (a, b, c, r) => {
    const arms = [a, b, c]
      .map((length, i) => {
        const x = length * Math.sin((i * Math.PI) / 3),
          y = length * Math.cos((i * Math.PI) / 3);
        return `M${12 - x} ${12 - y}L${12 + x} ${12 + y}`;
      })
      .join("");
    return `d:path("${arms}");transform:rotate(${r}deg)`;
  };
  move(
    1,
    `0%{${star(9, 9, 9, 0)}}21%{${star(6, 3, 2, -16)}}43%{${star(10, 4, 2, 42)}}57%{${star(9, 10, 4, 58)}}71%{${star(9, 9, 10, 64)}}100%{${star(9, 9, 9, 60)}}`,
    12,
    12,
  );
}
{
  const { move, dot } = score("astronaut", 1940);
  move(
    1,
    "19%{transform:translate(-.78px,.13px) rotate(-6deg)}44%,61%{transform:translate(.71px,-.53px) rotate(7deg)}83%{transform:translate(-.2px,.18px)}",
  );
  move(
    3,
    "18%,51%{transform:scaleX(.25);opacity:.32}37%,69%{transform:scaleX(1.14);opacity:1}",
  );
  dot(
    14.38,
    1.61,
    0.71,
    "27%,82%{opacity:0;transform:scale(.2)}49%{opacity:1;transform:scale(1.29)}63%{opacity:.68;transform:scale(.77)}",
  );
}
{
  const { move } = score("at-sign", 1760);
  move(
    1,
    "0%,100%{stroke-dasharray:1.1 1.1;stroke-dashoffset:0}13%{stroke-dashoffset:-1.1;opacity:0}14%{stroke-dashoffset:1.1;opacity:0}22%{opacity:1}44%{stroke-dashoffset:0}",
  );
  move(
    2,
    "0%,100%{stroke-dasharray:1.1 1.1;stroke-dashoffset:0}21%{stroke-dashoffset:-1.1;opacity:0}23%,38%{stroke-dashoffset:1.1;opacity:0}48%{opacity:1}90%{stroke-dashoffset:0}",
  );
}
{
  const { move, ink } = score("atm", 1770);
  move(
    1,
    "12%{transform:scaleX(.66)}25%,48%{transform:scaleX(1.26)}63%{transform:scaleX(.83)}",
  );
  move(
    3,
    "12%{transform:scaleY(.01);opacity:0}13%{transform:translateY(-3.9px) scaleY(.01);opacity:0}29%{transform:translateY(-3.9px) scaleY(.74);opacity:1}54%{transform:translateY(-3.9px) scaleY(1.75)}63%{transform:translateY(-3.9px) scaleY(1.7)}79%{transform:translateY(.29px)}",
    12,
    17,
  );
  ink(
    "M10 19.5H14",
    "22%{opacity:0;transform:translateY(-4px) scaleX(.1)}51%,62%{opacity:1;transform:translateY(-1.5px) scaleX(1)}79%{opacity:.86;transform:translateY(.29px)}94%{opacity:0;transform:none}",
    12,
    19.5,
    1.35,
  );
}
