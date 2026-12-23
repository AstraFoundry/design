import { score } from "./score.mjs";
{
  const { move } = score("baby", 1790);
  move(
    1,
    "22%{transform:rotate(23deg)}46%{transform:rotate(-19deg)}61%{transform:rotate(8deg)}",
    12,
    2,
  );
  move(2, "13%,29%,59%,76%{transform:none}20%,66%{transform:scaleY(.19)}", 12, 11.25);
  move(
    3,
    "12%{transform:scaleX(.75)}32%,61%{transform:scale(1.28,1.7) translateY(.26px)}81%{transform:scaleY(.82)}",
  );
}
{
  const { move, dot } = score("backpack", 1580);
  move(
    2,
    "21%{transform:scaleY(.64)}44%{transform:scaleY(1.21)}67%{transform:scaleY(.91)}",
    12,
    22,
  );
  move(
    3,
    "14%{transform:scaleY(.54)}36%{transform:scaleY(1.14)}58%{transform:scaleY(.89)}",
    12,
    7,
  );
  dot(
    9,
    12,
    1.48,
    "0%{opacity:0}14%{opacity:1}41%,53%{transform:translateX(6px)}81%{opacity:1;transform:none}91%{opacity:0}",
  );
}
{
  const { move } = score("bacteria", 1570);
  // Each flagellum bends around its attachment to the cell wall.
  const tails = (u, v) =>
    `d:path("M6.166 17.834Q${u} ${14 + u} 2.277 21.723M17.834 6.166Q${v} ${v - 14} 21.723 2.277")`;
  move(
    2,
    `0%,100%{${tails(5, 19)}}16%,54%{${tails(1.3, 15.3)}}33%,74%{${tails(8.4, 22.6)}}`,
  );
  move(1, "17%,63%{transform:translate(1px,-1px)}37%,81%{transform:translate(-1px,1px)}");
}
{
  const { move, ink } = score("badge", 1450);
  move(
    1,
    "16%{transform:scale(.78) rotate(-14deg)}36%{transform:scale(1.04) rotate(5deg)}57%{transform:scale(.98) rotate(-2deg)}",
    12,
    12,
  );
  ink(
    "M7 12a5 5 0 1 1 10 0a5 5 0 1 1-10 0Z",
    "17%{transform:scale(.08);opacity:0}39%{transform:scale(.73);opacity:1}72%{transform:scale(1.29);opacity:0}",
    12,
    12,
    1.6,
  );
}
{
  const { move, ink } = score("badge-alert", 1190);
  move(
    1,
    "16%{transform:translateY(-1.26px)}33%{transform:translateY(2px) scaleY(.61)}47%{transform:translateY(-.7px)}64%{transform:translateY(.31px)}",
    12,
    12,
  );
  move(
    2,
    "25%{transform:none}36%{transform:scale(1.43,.69)}54%{transform:scale(.88,1.14)}72%{transform:none}",
  );
  ink(
    "M8 12.75L6.8 11.5M16 12.75L17.2 11.5",
    "29%{opacity:0}42%{opacity:.95}66%{opacity:0;transform:scale(1.24)}",
    12,
    15,
    1.4,
  );
}
{
  const { move, ink } = score("badge-info", 1480);
  move(
    1,
    "16%{transform:translateY(1.37px) scale(.62)}31%{transform:translateY(-1.54px) scale(1.13)}47%{transform:translateY(.31px)}",
  );
  move(
    2,
    "16%{transform:scaleY(.13)}41%{transform:scaleY(1.22)}59%{transform:scaleY(.96)}",
    12,
    16.75,
  );
  ink(
    "M9.57 17H14.43",
    "24%,88%{opacity:0;transform:scaleX(.11)}47%,68%{opacity:1;transform:scaleX(1)}",
    12,
    17,
    1.82,
  );
}
{
  const { move } = score("badge-percent", 1560);
  move(
    1,
    "18%,62%{transform:scale(.1);opacity:0}82%{transform:scale(1.12);opacity:1}",
    12,
    12,
  );
  move(
    2,
    "13%{transform:rotate(-12deg)}42%{transform:rotate(108deg)}64%{transform:rotate(189deg)}82%,100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move, ink } = score("badminton", 1570);
  // The skirt folds against the cork before it flies off.
  move(
    [1, 3],
    "17%{transform:scale(.75,.78)}33%{transform:scale(1.2,1.04)}58%{transform:scale(.74,.93)}79%{transform:scale(1.06,1.02)}",
    12,
    16,
  );
  move(
    2,
    "17%{transform:scaleY(1.26)}33%{transform:scaleY(.72)}56%{transform:scaleY(1.04)}",
    12,
    16,
  );
  ink(
    "M5 13L4 10M19 13L20 10",
    "17%,59%{opacity:0}34%{opacity:.86;transform:translateY(-2px)}",
    12,
    16,
    1.5,
  );
}
{
  const { move } = score("bagel", 1630);
  move(
    2,
    "22%{transform:rotate(46deg) scale(.78)}51%{transform:rotate(116deg) scale(1.13)}82%,100%{transform:rotate(180deg)}",
    8,
    8,
  );
  move(
    3,
    "14%{transform:rotate(-13deg)}56%{transform:rotate(233deg)}88%{transform:rotate(365deg)}100%{transform:rotate(360deg)}",
    8,
    8,
  );
}
{
  const { move } = score("balloon", 2110);
  move(
    [1, 3],
    "19%{transform:rotate(-13deg) scale(.9)}47%{transform:rotate(12deg) scale(1.046)}73%{transform:rotate(-6deg) scale(.99)}",
    12,
    18.8,
  );
  const cord = (a, b, x) => `d:path("M12 18.8C${a} 19.9 ${b} 21.1 ${x} 22")`;
  move(
    2,
    `0%,100%{${cord(10.5, 13.5, 12)}}27%{${cord(13, 13.8, 14)}}53%{${cord(10, 9, 9)}}79%{${cord(14, 13, 13)}}`,
  );
}
{
  const { move } = score("ban", 1220);
  // The bar is a diameter. Its end caps coincide with the rim at rest,
  // so shorten it with a normalized dash and never shrink the rim.
  move(
    2,
    "0%,100%{stroke-dasharray:1.12 1.12;stroke-dashoffset:0}19%{stroke-dashoffset:-1.12;opacity:0}20%,31%{stroke-dashoffset:1.12;opacity:0}40%{opacity:1}81%{stroke-dashoffset:0}",
  );
}
{
  const { move, ink } = score("bandage", 1410);
  move(
    1,
    "22%{transform:scale(.75)}48%{transform:scale(1.055)}65%{transform:none}",
    12,
    12,
  );
  move(
    2,
    "15%{transform:scale(.31);opacity:.36}35%{transform:scale(1.18)}61%{transform:none}",
    12,
    12,
  );
  ink(
    "M4.6 6.7L6.7 4.6M17.3 19.4L19.4 17.3",
    "25%{opacity:0;transform:scale(.76)}49%{opacity:.88}73%{opacity:0;transform:scale(1.12)}",
    12,
    12,
    1.6,
  );
}
{
  const { move, ink } = score("banknote", 1590);
  move(
    1,
    "18%{transform:scaleX(.16)}39%{transform:scaleX(-1.16)}61%{transform:scaleX(-.16)}82%{transform:scaleX(1.07)}",
    12,
    12,
  );
  move(2, "21%,65%{transform:scaleX(1.23)}43%{transform:scaleX(.88)}", 12, 12);
  ink(
    "M7 9L5.5 15",
    "5%{opacity:0}24%{opacity:1}45%{opacity:0;transform:translateX(10px)}",
    12,
    12,
    1.42,
  );
}
{
  const { move } = score("banknotes", 1580);
  move(
    2,
    "18%{transform:translate(-1.66px,2.26px) scale(.88)}41%{transform:translate(.46px,-1.27px)}66%{transform:translate(-.48px,.8px)}",
    12,
    10,
  );
  move(
    [1, 3],
    "18%{transform:translateY(-.47px)}42%{transform:translateY(1.33px)}65%{transform:translateY(-1.13px)}81%{transform:translateY(.39px)}",
  );
}
{
  const { move, ink } = score("barber-pole", 1730);
  // Intersect each stripe with the two caps as the cylinder turns.
  // Shrink the old stripe into one corner while a new stripe grows at the other.
  move(1, '0%,100%{d:path("M7 6h10M7 22h10m-9 0V6a4 4 0 0 1 8 0v16")}');
  for (let k = 0; k <= 4; k++) {
    const frames = [];
    const start = 11.5 + 4.5 * k;
    // Between cap intersections both endpoints travel linearly.
    const stops = [
      start,
      ...[26, 25, 23, 22, 10, 9, 7, 6].filter((y) => y < start && y > start - 9),
      start - 9,
    ];
    for (const y of stops) {
      const left = Math.max(0, (y - 22) * 2),
        right = Math.min(8, (y - 6) * 2);
      const visible = right > left;
      const alpha = Math.min(1, (y - 7) / 2, (25 - y) / 2);
      const a = visible ? left : y > 22 ? 8 : 0,
        b = visible ? right : a;
      const point = (t) =>
        [8 + t, Math.min(22, Math.max(6, y - 0.5 * t))]
          .map((v) => +v.toFixed(2))
          .join(" ");
      frames.push(
        `${+((100 * (start - y)) / 9).toFixed(2)}%{opacity:${visible ? Math.max(0, +alpha.toFixed(2)) : 0};d:path("M${point(a)}L${point(b)}");animation-timing-function:linear}`,
      );
    }
    ink("M8 6L8 6", frames.join(""), 12, 14, 2);
  }
}
{
  const { move, ink } = score("barcode", 1530);
  for (let i = 0; i < 5; i++) {
    const t = i * 12;
    move(
      i + 1,
      `${t}%{transform:none}${t + 14}%{transform:scaleY(.46);opacity:.39}${t + 26}%{transform:scaleY(1.17);opacity:1}${t + 38}%{transform:none}`,
      12,
      12,
    );
  }
  ink(
    "M2 3V21",
    "0%{opacity:0;animation-timing-function:linear}12%,59%{opacity:1}72%{transform:translateX(20px);opacity:0}",
    2,
    12,
    1.45,
  );
}
{
  const { move, ink } = score("barcode-scanner", 1650);
  move(1, "19%,72%{transform:scale(.87)}38%,58%{transform:scale(1.02)}", 8, 8);
  move(2, "12%,57%{opacity:.33}39%,75%{opacity:1}");
  ink(
    "M4 4H12",
    "4%{opacity:0}14%{opacity:1}42%{transform:translateY(8px)}74%{opacity:1;transform:none}86%{opacity:0}",
    8,
    4,
    1.13,
  );
}
{
  const { move, dot } = score("barn", 1820);
  const doors = (w) =>
    `d:path("M10 8h4v4h-4zM7 22L${7 + w} 17L7 12ZM17 12L${17 - w} 17L17 22Z")`;
  move(2, `0%,100%{${doors(5)}}26%,58%{${doors(1)}}78%{${doors(4.8)}}`);
  dot(
    12,
    16.5,
    1.47,
    "27%,61%{opacity:0;transform:scale(.2)}39%,48%{opacity:1;transform:scale(1)}",
  );
}
{
  const { move } = score("baseball", 1660);
  move(
    [1, 2],
    "11%{transform:rotate(-16deg)}51%{transform:rotate(294deg)}74%{transform:rotate(369deg)}90%,100%{transform:rotate(360deg)}",
    12,
    12,
  );
  move(3, "15%{opacity:1}48%{opacity:.62}67%{opacity:1}");
}
{
  const { move, ink } = score("baseball-cap", 1540);
  move(
    [1, 2],
    "18%{transform:translateY(.84px) rotate(6deg)}42%{transform:translateY(-1.21px) rotate(-13deg)}69%{transform:rotate(3deg)}82%{transform:rotate(-1.2deg)}",
    4,
    10,
  );
  ink(
    "M4 12L6 13M9 13L11 13.6",
    "29%,68%{opacity:0}45%{opacity:.88;transform:translateY(.63px)}",
    8,
    12,
    1,
  );
}
{
  const { move, ink } = score("baseline", 1420);
  move(
    2,
    "20%{transform:translateY(1.55px) scale(.68)}38%{transform:translateY(.52px) scale(1.03)}57%{transform:translateY(.98px) scale(.96)}81%{transform:none}",
    12,
    17,
  );
  move(
    1,
    "11%{transform:scaleX(.64)}25%{transform:scaleX(1.13)}48%{transform:scaleX(.84)}69%{transform:none}",
    12,
    21,
  );
  ink(
    "M5 17H19",
    "5%,73%{opacity:0}18%,55%{opacity:.33;transform:translateY(-1.07px)}",
    12,
    17,
    1.2,
  );
}
{
  const { move, ink } = score("basket", 1490);
  const grip = (x, y) => `d:path("M4.5 10L${x} ${y}M19.5 10L${24 - x} ${y}")`;
  move(
    2,
    `0%,100%{${grip(8.5, 4)}}19%,39%{${grip(2.1, 6.4)}}63%{${grip(10.2, 4.8)}}79%{${grip(7.5, 3.6)}}`,
  );
  ink(
    "M10 4L12 6L14 4",
    "7%{opacity:0}23%{opacity:1}44%{transform:translateY(3.7px);opacity:1}48%{transform:translateY(4.4px);opacity:0}",
    12,
    6,
    1.7,
  );
  move(
    1,
    "35%{transform:none}51%{transform:scaleX(1.26)}72%{transform:scaleX(.91)}",
    12,
    15,
  );
}
{
  const { move } = score("basketball", 1790);
  // Apply the same floor compression to the shell and its rolling seams.
  for (let i = 1; i <= 2; i++) {
    const at = (s, n, r) =>
      `transform:translateY(${n}px) scale(1,${s}) rotate(${i === 1 ? r : 0}deg)`;
    move(
      i,
      `0%{${at(1, 0, 0)}}17%{${at(0.76, 2.78, 36)}}43%{${at(0.94, -1.25, 102)}}64%{${at(0.83, 2.28, 153)}}79%{${at(1, -0.53, 173)}}100%{${at(1, 0, 180)}}`,
      12,
      12,
    );
  }
}
{
  const { move, dot } = score("bath", 1770);
  move(
    2,
    "5%,39%,71%{transform:translateY(-1px);opacity:0}18%,52%{transform:translateY(.43px);opacity:1}24%,59%{transform:translateY(1.21px);opacity:0}",
  );
  for (const [x, t] of [
    [9, 19],
    [14, 26],
    [16, 42],
    [12, 60],
  ]) {
    dot(
      x,
      15,
      0.95,
      `${t}%{opacity:0;transform:scale(.15)}${t + 12}%{opacity:1;transform:translateY(-1px)}${t + 23}%{opacity:0;transform:translateY(-2.4px) scale(.69)}`,
    );
  }
}
{
  const { move, ink } = score("beach-umbrella", 1840);
  move(
    2,
    "16%{transform:rotate(-9deg) scaleX(.82)}32%{transform:rotate(9deg) scaleX(1.05)}47%{transform:rotate(4deg) scaleX(.91)}61%{transform:rotate(11deg)}79%{transform:rotate(-4deg)}",
    12,
    10.3,
  );
  ink(
    "M2 15H7Q9 15 8 13",
    "2%,65%{opacity:0;transform:translateX(-.5px)}26%,42%{opacity:.93;transform:translateX(1px)}",
    7,
    15,
    1.44,
  );
}
{
  const { move, dot } = score("beaker", 1910);
  const liquid = (l, r, y) => `d:path("M6 ${y}C9 ${l} 15 ${r} 18 ${y}")`;
  move(
    1,
    `0%,100%{${liquid(14, 14, 14)}}21%{${liquid(6, 17, 11)}}46%{${liquid(15, 4, 9)}}67%{${liquid(6, 14, 10)}}82%{${liquid(14, 10, 12)}}`,
  );
  for (const [x, t, r] of [
    [10, 3, 0.91],
    [14, 17, 1.12],
    [9, 33, 1.32],
    [14, 51, 0.84],
  ]) {
    dot(
      x,
      10,
      r,
      `${t}%{opacity:0;transform:scale(.23)}${t + 13}%{opacity:1;transform:translateY(-2.5px)}${t + 27}%{opacity:0;transform:translateY(-5.8px) scale(1.11)}`,
    );
  }
}
{
  const { move, ink } = score("bed", 1960);
  move(
    1,
    "26%{transform:scale(1.11,.56)}49%{transform:scale(.92,1.24)}72%{transform:scale(1.07,.75)}",
    9,
    10,
  );
  ink(
    "M14 5H17L14 8H17",
    "8%,68%{opacity:0;transform:scale(.35)}31%{opacity:1;transform:translateY(-.91px)}52%{opacity:.7;transform:translate(1px,-2px)}",
    15,
    6,
    1.42,
  );
  ink(
    "M19 6H21L19 8H21",
    "31%,89%{opacity:0;transform:scale(.36)}52%{opacity:1;transform:translateY(-1.41px)}76%{opacity:.78;transform:translateY(-2.5px)}",
    20,
    7,
    1.25,
  );
}
{
  const { move } = score("bed-double", 1810);
  const pillow = (x, h) =>
    `M${x} ${11 - h / 2}q0 -${h / 2} 1.5 -${h / 2}h1q1.5 0 1.5 ${h / 2}t-1.5 ${h / 2}h-1q-1.5 0 -1.5 -${h / 2}Z`;
  const pair = (a, b) => `d:path("${pillow(7, a)}${pillow(13, b)}")`;
  move(
    1,
    `0%,100%{${pair(3, 3)}}19%{${pair(1, 3)}}36%{${pair(4.2, 1)}}52%{${pair(2.3, 4.2)}}71%{${pair(3.3, 2.2)}}`,
  );
  move(3, "25%,44%{transform:scaleY(.76)}35%,58%{transform:scaleY(1.1)}", 12, 18);
}
