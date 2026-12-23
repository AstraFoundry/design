import { score } from "./score.mjs";
{
  const { move, dot } = score("circle", 1810);
  // Draw one lap starting at nine o'clock, then lift the pen.
  move(
    1,
    "0%,100%{stroke-dasharray:1.12 1.12;stroke-dashoffset:0}19%{stroke-dashoffset:1.07;opacity:.17}24%{opacity:1;stroke-dashoffset:1}86%{stroke-dashoffset:0}",
  );
  dot(
    2,
    12,
    1.5,
    "17%{opacity:0;transform:none}24%{opacity:1;transform:translate(10px,0) rotate(0deg) translate(-10px,0)}86%{opacity:1}86%,95%{transform:translate(10px,0) rotate(360deg) translate(-10px,0)}95%{opacity:0}",
  );
}
for (const name of ["circle-dashed", "circle-dot-dashed", "circle-dot"]) {
  const dotted = name.includes("dot");
  const { move, ink } = score(name, 1760);
  if (name.endsWith("dashed"))
    move(dotted ? 2 : 1, "0%{transform:none}100%{transform:rotate(360deg)}", 12, 12);
  if (dotted)
    move(
      1,
      "13%{transform:scale(.55)}29%{transform:scale(1.28)}48%{transform:scale(.73)}62%{transform:scale(1.15)}81%{transform:scale(.93)}",
      12,
      12,
    );
  for (const t of dotted ? [18, 54] : [7, 40]) {
    ink(
      "M3.9 12a8.1 8.1 0 1 1 16.2 0a8.1 8.1 0 1 1 -16.2 0Z",
      `${t}%{opacity:0;transform:scale(.56)}${t + 9}%{opacity:.6;transform:scale(.74)}${t + 31}%{opacity:0;transform:none}`,
      12,
      12,
      1.43,
    );
  }
}
{
  const { move } = score("circle-alert", 1390);
  move(
    1,
    "14%{transform:scaleY(.55)}29%{transform:scaleY(1.14)}44%{transform:scaleY(.78)}57%{transform:scaleY(1.09)}75%{transform:scaleY(.92)}",
    12,
    13,
  );
  move(
    2,
    "14%{transform:translateY(-1px)}28%{transform:translateY(1.55px) scale(1.19)}43%{transform:translateY(-1.5px)}57%{transform:translateY(1.2px)}71%{transform:translateY(-.73px)}",
  );
}
{
  const { move, dot } = score("circle-chat", 1770);
  move(
    2,
    "12%{transform:scale(.7)}29%,74%{transform:translateY(-.16px) scale(1.19)}86%{transform:scale(.94)}",
    8,
    8,
  );
  for (let i = 0; i < 3; i++) {
    const t = i * 11 + 14;
    dot(
      6.3 + 1.69 * i,
      7.79,
      0.51,
      `${t}%{opacity:0;transform:scale(.31)}${t + 13}%{opacity:1;transform:translateY(-.48px)}${t + 23}%,65%{opacity:1;transform:none}78%{opacity:0}`,
    );
  }
}
{
  const { move } = score("circle-ellipsis", 1870);
  for (let i = 0; i < 3; i++) {
    const t = i * 8;
    const hop = (t, h) =>
      `${t}%{transform:scale(1.22,.75)}${t + 11}%{transform:translateY(-${h}px) scale(.91,1.12)}${t + 20}%{transform:scale(1.14,.9)}${t + 27}%{transform:none}`;
    move(i + 1, hop(t + 4, i === 1 ? 4.6 : 3.42) + hop(70 - t, 2.4));
  }
}
{
  const { move } = score("circle-gauge", 1940);
  // Retract the tip before leaving the gap in the dial.
  move(
    1,
    "9%{transform:scale(.76)}31%{transform:rotate(-139deg) scale(.74)}48%{transform:rotate(-63deg) scale(.76)}56%{transform:rotate(-78deg) scale(.76)}75%{transform:rotate(20deg) scale(.78)}86%{transform:rotate(-8deg) scale(.86)}",
    12,
    12,
  );
  move(2, "32%,78%{transform:scale(1.28)}53%{transform:scale(.91)}");
}
{
  const { move } = score("circle-help", 1740);
  move(
    1,
    "0%,100%{stroke-dasharray:1.2 1.2;stroke-dashoffset:0}21%{opacity:0;stroke-dashoffset:1.18}33%{opacity:1}59%{stroke-dashoffset:0}74%{transform:rotate(12deg)}87%{transform:rotate(-5deg)}",
    12,
    13,
  );
  move(
    2,
    "14%,43%{opacity:0;transform:translateY(-2px) scale(.35)}62%{opacity:1;transform:translateY(.66px) scale(1.2)}74%{transform:translateY(-.64px)}88%{transform:none}",
  );
}
{
  const { move, ink } = score("circle-mail", 1790);
  move(3, '0%,100%{d:path("M5 6L8 8.2L11 6")}24%,72%{d:path("M5 6L8 3.67L11 6")}');
  ink(
    "M6.42 8.52H9.58M6.42 10H8.7",
    "18%,82%{transform:scaleY(.15);opacity:0}42%,56%{transform:translateY(-2px);opacity:.75}",
    8,
    10,
    0.79,
  );
}
{
  const { move, ink } = score("circle-mic", 1770);
  move(
    2,
    "15%,61%{transform:scaleY(.68)}28%,75%{transform:scaleY(1.14)}42%{transform:scaleY(.87)}",
    8,
    8.5,
  );
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const x = 8 + sign * (2.32 + i * 1.39);
      const t = i * 8;
      ink(
        `M${x} 5.5V7`,
        `${t}%,${t + 42}%,${t + 86}%{opacity:0;transform:scaleY(.15)}${t + 14}%,${t + 58}%{opacity:.9;transform:scaleY(${i ? 0.83 : 1.57})}${t + 25}%,${t + 72}%{opacity:.63;transform:scaleY(.71)}`,
        x,
        6.25,
        0.74,
      );
    }
  }
}
{
  const { move, ink } = score("circle-phone", 1640);
  move(
    2,
    "14%,47%{transform:translate(-.43px,.55px) rotate(-13deg)}24%,57%{transform:translate(.38px,-.48px) rotate(12deg)}34%,69%{transform:rotate(-5deg)}81%{transform:none}",
    8,
    8,
  );
  for (const i of [0, 1]) {
    const t = i * 8;
    ink(
      i ? "M8.86 3.97Q11.92 4.13 12 7.29" : "M8.68 5.66Q10.2 5.78 10.33 7.3",
      `${t}%,${t + 36}%,${t + 79}%{opacity:0;transform:scale(.54)}${t + 15}%,${t + 56}%{opacity:1;transform:none}`,
      8.5,
      7.5,
      0.88,
    );
  }
}
{
  const { move, ink } = score("circle-send", 1650);
  ink(
    "M5.07 10.93L10.92 5.08",
    "25%{opacity:0;transform:translate(-1px,1px) scale(.08)}41%,47%{opacity:.78;transform:scale(.73)}55%{opacity:0;transform:translate(2.6px,-2.6px) scale(.11)}",
    8,
    8,
    1,
  );
  move(
    2,
    "14%{transform:translate(-.71px,.76px) rotate(-9deg) scale(.89)}32%{opacity:1;transform:translate(1.35px,-1.49px) scale(.53)}43%{opacity:0;transform:translate(3px,-3px) scale(.09)}47%{opacity:0;transform:translate(-3px,3px) scale(.09)}61%{opacity:1;transform:translate(-1.23px,1.49px) scale(.64)}77%{transform:translate(.23px,-.25px) scale(1.04)}88%{transform:rotate(4deg)}",
    8,
    8,
  );
}
{
  const { move, dot } = score("circle-video", 1670);
  move(3, "15%,55%{transform:scaleX(.43)}31%,74%{transform:scaleX(1.23)}", 9.5, 8);
  dot(
    7,
    8,
    0.96,
    "7%,44%,88%{opacity:0;transform:scale(.27)}24%,67%{opacity:1;transform:none}",
  );
}
for (const mark of ["minus", "plus", "slash"]) {
  const { move } = score("circle-" + mark, 1450);
  if (mark === "plus") {
    // One path keeps both strokes on the same translucent layer.
    move(
      1,
      '0%,100%{d:path("M12 6.5L12 17.5M6.5 12L17.5 12")}17%,59%{d:path("M12 12L12 12M6.5 12L17.5 12")}32%{d:path("M12 12L12 12M12 12L12 12")}73%{d:path("M12 5.5L12 18.5M6.5 12L17.5 12")}',
    );
  } else if (mark === "minus")
    move(
      1,
      '0%,100%{d:path("M6.5 12L17.5 12")}21%{d:path("M15 12L18 12")}39%{d:path("M6 12L18 12")}61%{d:path("M6 12L9 12")}82%{d:path("M6 12L18 12")}',
    );
  else
    move(
      1,
      "0%,100%{stroke-dasharray:1.23 1.23;stroke-dashoffset:0}29%{stroke-dashoffset:-1.22;opacity:0}30%{stroke-dashoffset:1.22;opacity:0}45%{opacity:1}73%{stroke-dashoffset:0;transform:scale(1.21)}88%{transform:scale(.93)}",
    );
}
{
  const { move, ink } = score("circle-yuan", 1640);
  // A coin has a rim even when seen edge-on.
  move(
    [1, 2, 3],
    "22%{transform:scaleX(.075)}44%,55%{transform:scaleX(1)}76%{transform:scaleX(.075)}92%{transform:scaleX(1.05)}",
    12,
    12,
  );
  ink("M12 2V22", "11%,33%,65%,87%{opacity:0}20%,24%,74%,78%{opacity:1}", 12, 12, 2.23);
}
