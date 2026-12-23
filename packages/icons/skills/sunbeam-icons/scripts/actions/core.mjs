import { score } from "./score.mjs";

// Pull the shaft into the head before launch. The end of the shaft and the
// tip share the same position throughout, including during the recoil.
for (const up of [false, true]) {
  const { move, ink } = score(up ? "arrow-up" : "arrow-right", 900);
  const travel = (n) => (up ? `translateY(${-n}px)` : `translateX(${n}px)`);
  const spring = (s) => (up ? `scaleY(${s})` : `scaleX(${s})`);
  const tip = up ? [7.5, 2.5] : [12.5, 7.5];
  for (let i = 1; i <= 2; i++) {
    const pose = (n, s) => `transform:${travel(n)} ${spring(i === 1 ? s : 1)}`;
    move(
      i,
      `0%,100%{${pose(0, 1)}}20%{${pose(-1.05, 0.68)}}46%{${pose(1.55, 1.16)}}66%{${pose(-0.29, 0.93)}}82%{${pose(0.12, 1.02)}}`,
      ...tip,
    );
  }
  ink(
    up ? "M5.15 9V11M9.85 10V13" : "M2 5.15H5M3 9.85H6",
    `15%{opacity:0;transform:${travel(-0.35)}}35%{opacity:.7}57%{opacity:0;transform:${travel(1.6)}}`,
    8,
    8,
    0.92,
  );
}

// One chevron leaves as its successor takes its place.
for (const down of [false, true]) {
  const { move, ink } = score(down ? "chevron-down" : "chevron-right", 904);
  const slide = (n) => (down ? `translateY(${n}px)` : `translateX(${n}px)`);
  move(
    1,
    `0%,100%{opacity:1}16%{transform:${slide(-0.7)}}29%{opacity:1}54%{opacity:0;transform:${slide(3.6)}}55%,75%{opacity:0;transform:none}88%{opacity:1}`,
  );
  ink(
    down ? "M4.5 6.25L8 9.75L11.5 6.25" : "M6.25 4.5L9.75 8L6.25 11.5",
    `24%{transform:${slide(-3.65)};opacity:0}50%{opacity:1}61%{transform:${slide(0.48)}}75%{transform:none;opacity:1}88%,100%{opacity:0;transform:none}`,
  );
}
{
  const { move } = score("chevrons-up-down", 930);
  for (const sign of [-1, 1])
    move(
      sign === -1 ? 1 : 2,
      `20%{transform:translateY(${-sign * 0.92}px) scaleY(.72)}49%{transform:translateY(${sign * 1.3}px) scaleY(1.08)}68%{transform:translateY(${-sign * 0.38}px)}83%{transform:translateY(${sign * 0.18}px)}`,
      8,
      8 + sign * 2,
    );
}
{
  const { move } = score("bot", 1450);
  move(
    2,
    "14%,24%{transform:rotate(-20deg)}45%,59%{transform:rotate(24deg)}74%{transform:rotate(-8deg)}88%{transform:rotate(3deg)}",
    7.5,
    5.5,
  );
  move(
    [3, 4],
    "18%,28%{transform:translateX(-1.1px)}46%,62%{transform:translateX(1.08px)}72%{transform:translateX(0)}80%,85%{transform:scaleY(.12)}93%{transform:scaleY(1.1)}",
    8,
    9,
  );
}
{
  const { move, ink } = score("calendar", 1380);
  move(
    5,
    "16%{transform:translate(2px,-.72px)}27%{transform:translateX(3.85px)}38%{transform:translateX(4px) scaleY(.78)}52%{transform:translate(4px,-2.3px);opacity:0}53%{transform:translateY(1.3px) scale(.32);opacity:0}73%{transform:translateY(-.3px) scale(1.1);opacity:1}88%{transform:scaleY(.95)}",
    6,
    10.5,
  );
  ink(
    "M3.8 12.35Q8 13.2 12.2 12.35",
    "34%{opacity:0}46%{opacity:.72}57%{transform:translateY(-4.7px)}64%{transform:translateY(-4.7px);opacity:0}",
    8,
    10,
    1,
  );
  move(
    [2, 3],
    "41%{transform:translateY(.32px)}54%{transform:translateY(-.46px)}68%{transform:translateY(.14px)}",
  );
}
{
  const { move, ink } = score("camera", 980);
  move(
    2,
    "19%{transform:scale(1.25)}34%,40%{transform:scale(.18)}53%{transform:scale(1.15)}73%{transform:scale(.93)}",
    8,
    8.75,
  );
  ink(
    "M8 5.6A3.15 3.15 0 1 1 7.99 5.6",
    "5%{transform:scale(.56);opacity:0}21%{opacity:.8;transform:scale(1)}40%{opacity:.25;transform:scale(.27)}54%{opacity:.8;transform:scale(.94)}72%{opacity:0;transform:scale(1.13)}",
    8,
    8.75,
    0.75,
  );
  ink(
    "M12.4 2.9L13.3 1.8M13.75 4L14.9 3.7",
    "32%{transform:scale(.2);opacity:0}43%{opacity:1;transform:scale(1)}63%{opacity:0;transform:scale(.7)}",
    12.3,
    3.1,
    1,
  );
}
// Exchange the joined static hands for two independent pivots.
{
  const { move, ink } = score("clock", 1500);
  move(2, "0%,100%{opacity:1}3%,96%{opacity:0}");
  ink(
    "M7.5 7.5V4.5",
    "0%,100%{opacity:0}3%{opacity:1;transform:rotate(0)}47%,53%{transform:rotate(360deg)}86%{transform:rotate(-8deg)}96%{opacity:1;transform:rotate(0)}",
    7.5,
    7.5,
  );
  ink(
    "M7.5 7.5L10 9",
    "3%,96%{opacity:1}47%,53%{transform:rotate(30deg)}86%{transform:rotate(-1deg)}",
    7.5,
    7.5,
  );
}
{
  const { move, ink } = score("code", 1100);
  for (const s of [-1, 1])
    move(
      s < 0 ? 1 : 2,
      `16%{transform:translateX(${-s * 0.55}px)}32%,69%{transform:translateX(${s * 0.88}px)}85%{transform:translateX(${-s * 0.18}px)}`,
    );
  ink(
    "M9 4.5L7 11.5",
    "21%{stroke-dasharray:9 9;stroke-dashoffset:9;opacity:0}26%,68%{opacity:1}44%,63%{stroke-dashoffset:0}79%{stroke-dasharray:9 9;stroke-dashoffset:-9;opacity:0}",
    8,
    8,
    1.15,
  );
}
{
  const { move } = score("contrast", 1330);
  move(
    2,
    "20%{transform:scaleX(.16)}39%,55%{transform:scaleX(-1.04);fill:currentColor;fill-opacity:.9}71%{transform:scaleX(-.08);fill-opacity:0}87%{transform:scaleX(1.13)}",
    7.5,
    8,
  );
}
{
  const { move, ink } = score("copy", 1180);
  move(
    1,
    "16%{opacity:0;transform:translate(.68px,.68px)}17%{opacity:0;transform:translate(-3px,-3px)}30%{opacity:1;transform:translate(-3px,-3px)}63%{transform:translate(.22px,.22px)}81%{transform:translate(-.08px,-.08px)}",
  );
  move(2, "16%,33%{opacity:0}52%{opacity:1}");
  ink(
    "M8 8.3H11M8 10.7H10",
    "18%{opacity:0;transform:translate(-3px,-3px)}33%{opacity:.65;transform:translate(-3px,-3px)}63%{opacity:.65;transform:translate(.22px,.22px)}83%{opacity:0;transform:none}",
    8,
    8,
    0.85,
  );
}
for (const down of [true, false]) {
  const { move } = score(down ? "download" : "share", 1110);
  move(
    [1, 2],
    down
      ? "16%{transform:translateY(-.92px)}43%{transform:translateY(2.85px);opacity:1}57%{transform:translateY(3.6px) scale(.25);opacity:0}58%{transform:translateY(-1px) scale(.45);opacity:0}78%{transform:translateY(.3px);opacity:1}92%{transform:translateY(-.1px)}"
      : "18%{transform:translateY(2px)}45%{transform:translateY(-1.42px);opacity:1}52%{transform:translateY(-1.9px) scale(.7);opacity:0}53%{transform:translateY(4px) scale(.4);opacity:0}76%{transform:translateY(-.44px);opacity:1}90%{transform:translateY(.12px)}",
    7.5,
    down ? 9.5 : 2.5,
  );
  move(
    3,
    down
      ? "36%{transform:none}50%{transform:translateY(.92px) scaleX(1.09)}65%{transform:translateY(-.31px)}82%{transform:translateY(.1px)}"
      : "18%{transform:translateY(.35px)}34%{transform:translateY(.82px) scaleX(1.08)}51%{transform:translateY(-.24px)}",
    7.5,
    13.5,
  );
}
{
  const { move } = score("external-link", 1100);
  move(
    [2, 3],
    "19%{transform:translate(-1px,1px)}42%{transform:translate(1.18px,-1.18px);opacity:1}51%{transform:translate(1.6px,-1.6px) scale(.68);opacity:0}52%{opacity:0;transform:translate(-4px,4px) scale(.28)}75%{transform:translate(.42px,-.42px);opacity:1}90%{transform:translate(-.13px,.13px)}",
    13.5,
    2.5,
  );
  move(
    1,
    "21%{transform:translate(.37px,-.37px)}45%{transform:translate(-.6px,.6px)}71%{transform:none}",
  );
}
{
  const { move, ink } = score("file-text", 1380);
  move(
    2,
    "14%{opacity:0}15%{opacity:0;transform:scaleX(.02)}23%{opacity:1}38%{transform:scaleX(.5)}47%{transform:scaleX(1)}",
    6.25,
    7.5,
  );
  move(
    3,
    "12%,46%{opacity:0;transform:scaleX(.02)}58%{opacity:1;transform:scaleX(.45)}72%{transform:scaleX(1)}",
    6.25,
    10.5,
  );
  ink(
    "M7.65 6.42V8.58",
    "16%{opacity:0}21%,44%{opacity:.8}38%{transform:translateX(1.75px)}47%{transform:translateX(3.6px)}48%{opacity:0}49%{transform:translateY(3px);opacity:0}51%,73%{opacity:.86}71%,92%{transform:translate(2px,3px)}79%{opacity:0}86%{opacity:.86}92%{opacity:0}",
    8,
    8,
    0.8,
  );
}
{
  const { ink } = score("home", 1350);
  ink(
    "M5.75 6.44H7.1M8.9 6.44H10.25",
    "8%{opacity:0}20%,69%{opacity:.8}29%{opacity:.3}85%{opacity:0}",
    8,
    6.44,
    1.15,
  );
  ink(
    "M6.65 10.65Q6.65 9.18 8 9.18Q9.35 9.18 9.35 10.65V13.2H6.65Z",
    "20%{opacity:0;transform:scaleX(.01)}43%,58%{opacity:1;transform:scaleX(.95)}82%{opacity:0;transform:scaleX(.01)}",
    6.65,
    11.3,
    0.7,
  );
}
{
  const { move } = score("image", 1480);
  move(
    2,
    "10%{opacity:1}26%{transform:translate(1.7px,3.9px) scale(.4);opacity:0}27%{transform:translate(-1.1px,3.6px) scale(.25);opacity:0}46%{opacity:1;transform:translate(-1.25px,1.4px) scale(.8)}69%{transform:translate(.68px,-1.14px) scale(1.08)}87%{transform:translate(.38px,-.74px)}",
    6.25,
    6.25,
  );
}
{
  const { move, ink } = score("inbox", 1190);
  ink(
    "M5.5 4.85H10.5M5.5 6.85H9",
    "0%{opacity:0;transform:translateY(-1px) scaleX(.1)}24%,37%{opacity:.95;transform:none}53%{opacity:0;transform:translateY(3.25px) scaleX(.47)}",
    8,
    6,
    1,
  );
  move(
    2,
    '34%,100%{d:path("M2.85 8.5L4.6 8.5C6.6 8.5 5.25 10.5 8 10.5C10.75 10.5 9.4 8.5 11.4 8.5L13.15 8.5")}51%{d:path("M2.85 8.5L4.6 8.5C6.6 8.5 5.25 11.72 8 11.72C10.75 11.72 9.4 8.5 11.4 8.5L13.15 8.5")}69%{d:path("M2.85 8.5L4.6 8.5C6.6 8.5 5.25 10 8 10C10.75 10 9.4 8.5 11.4 8.5L13.15 8.5")}',
  );
}
{
  const { move } = score("layers", 1330);
  // Pull the sheets apart in depth, then restack from the bottom up.
  move(
    1,
    "12%{transform:translateY(.56px)}32%,52%{transform:translateY(-.84px)}73%{transform:translateY(.88px)}85%{transform:translateY(-.26px)}",
  );
  move(
    2,
    "19%{transform:translateY(.45px)}42%,53%{transform:translateY(-.31px)}68%{transform:translateY(.43px)}81%{transform:translateY(-.2px)}",
  );
  move(
    3,
    "30%{transform:none}46%{transform:translateY(.78px)}63%{transform:translateY(-.41px)}78%{transform:translateY(.14px)}",
  );
}
{
  const { move } = score("lock", 1390);
  move(3, "12%,66%{transform:scaleX(.32)}28%,53%{transform:scaleX(1.22)}", 8, 10);
  // Flip around the left post. Two cubics admit signed widths through
  // edge-on, avoiding an SVG arc changing sweep at the midpoint.
  const bow = (w, h, y) => {
    const x = 5.5,
      k = 0.552285;
    return `d:path("M${x} 6.5L${x} ${y}C${x} ${y - h * k} ${x + w * (1 - k)} ${y - h} ${x + w} ${y - h}C${x + w * (1 + k)} ${y - h} ${x + 2 * w} ${y - h * k} ${x + 2 * w} ${y}L${x + 2 * w} ${w === 2.5 && y === 5 ? 6.5 : y}")`;
  };
  move(
    2,
    `0%,12%,83%,100%{${bow(2.5, 2.5, 5)}}27%,66%{${bow(2.5, 2.5, 4.3)}}43%,54%{${bow(-1.87, 2.5, 4.3)}}`,
  );
}
{
  const { move } = score("maximize", 1010);
  for (const d of [1, -1])
    move(
      d === 1 ? [1, 2] : [3, 4],
      `22%{transform:translate(${-d * 0.86}px,${d * 0.86}px)}47%,58%{transform:translate(${d * 1.25}px,${-d * 1.25}px)}77%{transform:translate(${-d * 0.22}px,${d * 0.22}px)}`,
    );
}
{
  const { move, ink } = score("megaphone", 1410);
  move(
    [1, 2],
    "15%{transform:translateX(-.7px) rotate(4deg)}31%,62%{transform:translateX(-1.1px) rotate(-4deg)}47%,80%{transform:translateX(-.48px)}",
    5.5,
    10.5,
  );
  ink(
    "M14.15 5.55Q15.6 7.55 14.15 9.55",
    "15%,46%,77%{transform:scaleY(.36);opacity:0}29%,60%{transform:scaleY(1);opacity:1}43%,74%{transform:scaleY(1.32);opacity:0}",
    14,
    7.55,
    1,
  );
}
{
  const { move, dot } = score("menu", 1240);
  for (let i = 0; i < 3; i++) {
    const lag = i * 7;
    move(
      i + 1,
      `${lag}%{transform:none}${lag + 20}%,${66 - lag}%{transform:scaleX(.66)}${89 - lag}%{transform:scaleX(1.02)}`,
      12.5,
      7.5,
    );
    dot(
      3,
      3.5 + i * 4,
      0.87,
      `${lag + 8}%{opacity:0;transform:scale(.2)}${lag + 23}%,${66 - lag}%{opacity:1;transform:scale(1)}${81 - lag}%{opacity:0;transform:scale(.2)}`,
    );
  }
}
{
  const { move, dot } = score("message", 1710);
  move(
    2,
    "13%,78%{transform:scaleX(.1);opacity:0}93%{transform:scaleX(1.12);opacity:1}",
    8,
    7.5,
  );
  for (let i = 0; i < 3; i++) {
    const a = 10 + i * 6;
    dot(
      5.33 + 2.67 * i,
      7.5,
      0.84,
      `${a}%{opacity:0;transform:scale(.25)}${a + 8}%,${a + 47}%{opacity:1}${a + 12}%,${a + 37}%{transform:translateY(-1.31px)}${a + 23}%,${a + 45}%{transform:translateY(.3px)}${a + 56}%{opacity:0;transform:scale(.25)}`,
    );
  }
}
{
  const { move, ink } = score("minus", 950);
  move(
    1,
    "25%{transform:scaleX(.46)}47%{transform:scaleX(.12)}73%{transform:scaleX(1.08)}88%{transform:scaleX(.95)}",
    7.5,
    7.5,
  );
  for (const d of [-1, 1])
    ink(
      d === 1 ? "M12 7.5H13" : "M2 7.5H3",
      `4%{opacity:0}17%{opacity:1}43%{transform:translateX(${-d * 4}px);opacity:.6}54%{opacity:0}`,
      8,
      8,
    );
}
{
  const { ink } = score("monitor", 1350);
  ink(
    "M4.85 6.5H11.15",
    "0%{opacity:0;transform:scaleX(.05)}21%{opacity:1;transform:scaleX(1)}41%,69%{transform:scaleY(4);opacity:.22}82%{transform:scaleY(1);opacity:.85}97%{transform:scaleX(.05);opacity:0}",
    8,
    6.5,
    1,
  );
  ink(
    "M5.5 5.8H8.7M5.5 7.45H10.2",
    "34%{opacity:0;transform:scaleX(.05)}49%,67%{opacity:1;transform:scaleX(1)}79%{opacity:0}",
    5.5,
    6,
    0.8,
  );
}
{
  const { move, ink, dot } = score("moon", 1650);
  move(
    1,
    "28%{transform:rotate(-19deg)}58%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}",
    8,
    8,
  );
  ink(
    "M10.25 2V5.5M8.5 3.75H12",
    "6%{transform:scale(.1) rotate(-45deg);opacity:0}31%{transform:scale(1.1) rotate(0);opacity:1}71%{transform:scale(.18) rotate(90deg);opacity:0}",
    10.25,
    3.75,
    1,
  );
  dot(
    13.36,
    5.86,
    0.82,
    "31%{opacity:0}50%{opacity:1;transform:translateY(-1px)}84%{opacity:0;transform:translateY(-1.7px)}",
  );
}
{
  const { move } = score("more", 1370);
  for (const [i, lag] of [0, 9, 16].entries()) {
    move(
      i + 1,
      `${lag}%{transform:none}${lag + 6}%{transform:scale(1.17,.72)}${lag + 19}%{transform:translateY(-2.45px)}${lag + 30}%{transform:scale(1.2,.66)}${lag + 40}%{transform:none}${71 - lag * 0.5}%{transform:none}${81 - lag * 0.5}%{transform:translateY(-1.18px)}${94 - lag * 0.5}%{transform:none}`,
      3 + 5 * i,
      8,
    );
  }
}
{
  const { move } = score("plus", 920);
  move(
    1,
    "16%,29%{transform:scaleY(.05);opacity:0}47%{transform:scaleY(1.15);opacity:1}61%{transform:scaleY(.86)}79%{transform:scaleY(1.04)}",
    7.5,
    7.5,
  );
  move(
    2,
    "29%{transform:scaleX(.74)}52%{transform:scaleX(1.11)}71%{transform:scaleX(.92)}",
    7.5,
    7.5,
  );
}
{
  const { move } = score("rotate", 1160);
  move(
    [1, 2],
    "17%{transform:rotate(20deg)}28%{transform:rotate(0) scale(.9);animation-timing-function:cubic-bezier(.38,0,.43,1)}70%{transform:rotate(-375deg) scale(.9)}86%{transform:rotate(-355deg)}100%{transform:rotate(-360deg)}",
    8,
    8,
  );
}
{
  const { move, ink } = score("scan", 1520);
  move([1, 2, 3, 4], "14%,76%{transform:scale(.91)}85%{transform:scale(1.06)}", 8, 8);
  ink(
    "M4.5 8H11.5",
    "6%{opacity:0;transform:translateY(-3.25px) scaleX(.1)}16%{opacity:1;transform:translateY(-3.25px)}48%{transform:translateY(3.25px)}76%{opacity:1;transform:translateY(-2.75px)}88%{opacity:0;transform:translateY(-2.75px) scaleX(.1)}",
    8,
    8,
    1.06,
  );
}
{
  const { move } = score("settings", 1260);
  move(
    1,
    "12%{transform:rotate(-7deg)}33%{transform:rotate(63deg)}41%,53%{transform:rotate(60deg)}76%{transform:rotate(125deg)}88%{transform:rotate(118deg)}100%{transform:rotate(120deg)}",
    8,
    8,
  );
  move(2, "13%,54%{transform:scale(.68)}35%,78%{transform:scale(1.18)}", 8, 8);
}
{
  const { move } = score("sparkles", 1390);
  move(
    1,
    "16%{transform:scale(.63) rotate(-12deg)}44%{transform:scale(1.11) rotate(98deg)}64%{transform:scale(.86) rotate(85deg)}84%{transform:rotate(92deg)}100%{transform:rotate(90deg)}",
    7,
    8.5,
  );
  move(
    [2, 3],
    "24%{transform:scale(.25);opacity:0}56%{transform:scale(1.36) rotate(107deg)}78%{transform:scale(.9) rotate(85deg)}100%{transform:rotate(90deg)}",
    12.5,
    3.5,
  );
}
{
  const { move } = score("sun", 1330);
  move(
    1,
    "20%{transform:scale(.73)}47%{transform:scale(1.24)}75%{transform:scale(.95)}",
    8,
    8,
  );
  for (let i = 0; i < 8; i++) {
    const a = i * 3;
    move(
      2 + i,
      `${a}%{transform:none}${a + 19}%{transform:scale(.65);opacity:.18}${a + 42}%{transform:scale(1.1);opacity:1}${a + 67}%{transform:scale(.98)}`,
      8,
      8,
    );
  }
}
{
  const { move, ink } = score("terminal", 1750);
  move(
    2,
    "10%,65%{transform:translateX(-.62px)}76%{transform:translate(0,-1px);opacity:0}77%{transform:translateY(1.1px);opacity:0}90%{opacity:1}",
  );
  move(
    3,
    "12%,29%,55%,74%{opacity:0}21%,46%,62%,90%{opacity:1}34%{transform:translateX(.28px)}45%,70%{transform:translateX(1.08px)}",
    8.75,
    10.5,
  );
  ink(
    "M7.9 7.1V8.05M9.95 6.5V8.05",
    "18%{opacity:0;transform:scaleX(0)}36%,67%{opacity:.88;transform:scaleX(1)}78%{opacity:0;transform:translateY(-1.18px)}",
    7.9,
    7,
    0.93,
  );
}
{
  const { move } = score("trash", 1210);
  move(
    [1, 2],
    "13%{transform:translateY(.23px)}35%,57%{transform:rotate(16deg)}73%{transform:none}82%{transform:rotate(4deg)}",
    12.5,
    4.5,
  );
  move(
    [4, 5],
    "30%{transform:none}52%,64%{transform:translateY(1.45px) scaleY(.32);opacity:.18}80%{transform:scaleY(1.12);opacity:1}",
    8,
    10.45,
  );
}
{
  const { move } = score("users", 1520);
  move(
    1,
    "20%{transform:translate(.73px,.68px)}42%{transform:translateX(.25px)}69%{transform:translate(-.33px,.28px)}",
  );
  move(2, "17%{transform:translateX(.44px)}59%{transform:translateX(-.23px)}");
  move(
    3,
    "23%{transform:none}44%{transform:translate(-.61px,.83px)}64%{transform:translate(.62px,-.12px)}83%{transform:translateY(.25px)}",
  );
  move(
    4,
    "26%{transform:none}47%{transform:translateX(-.44px)}68%{transform:translateX(.46px)}",
  );
}
{
  const { move, dot } = score("workflow", 1460);
  move(
    1,
    "16%{fill:currentColor;fill-opacity:.75;transform:scale(1.12)}33%{fill-opacity:0;transform:scale(.88)}53%{transform:none}",
    4.5,
    4.5,
  );
  dot(
    4.5,
    6.5,
    1.02,
    "14%{opacity:0}22%{opacity:1}38%{transform:translate(0,2px);animation-timing-function:linear}45%{transform:translate(.28px,3.77px);animation-timing-function:linear}52%{transform:translate(1.18px,4.74px);animation-timing-function:linear}58%{transform:translate(3px,5px);opacity:1}68%{transform:translate(5px,5px);opacity:0}",
  );
  move(
    2,
    "58%{transform:none;fill-opacity:0}76%{transform:scale(1.24);fill:currentColor;fill-opacity:.75}93%{transform:scale(.94);fill-opacity:0}",
    11.5,
    11.5,
  );
}
