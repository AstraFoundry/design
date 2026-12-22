import { score, trace } from "./score.mjs";

{
  const { move } = score("type-square", 2030);
  move(
    1,
    "17%{transform:translateY(4px) scaleX(.53)}43%{transform:translateY(-.86px) scaleX(1.33)}64%{transform:translateY(1.28px) scaleX(.88)}82%{transform:translateY(-.43px) scaleX(1.08)}",
    12,
    8,
  );
  move(
    2,
    '0%,100%{d:path("M12 8L12 17")}17%{d:path("M12 12L12 17")}43%{d:path("M12 7.14L12 17")}64%{d:path("M12 9.28L12 17")}82%{d:path("M12 7.57L12 17")}',
  );
}
{
  const { move, ink } = score("typewriter", 2420, { separateStrokes: true });
  const carriage =
    "13%{transform:translateX(.94px)}28%{transform:translateX(.3px)}42%{transform:translateX(-.3px)}56%{transform:translateX(-.94px)}73%{transform:translateX(.77px)}89%{transform:none}";
  move([2, 3, 4], carriage);
  for (let i = 0; i < 3; i++) {
    const t = 10 + i * 14;
    move(
      i + 5,
      `${t}%{transform:none}${t + 6}%{transform:translateY(.87px) scale(1.41)}${t + 15}%{transform:none}`,
    );
  }
  move(
    8,
    "49%{transform:none}60%{transform:translateY(.57px) scaleX(.66)}74%{transform:none}",
  );
  ink(
    "M6.3 4.56H9.47",
    "14%{opacity:0;transform:translateX(1px) scaleX(.12)}26%{opacity:1;transform:translateX(.3px) scaleX(.34)}42%{transform:translateX(-.3px) scaleX(.7)}56%{opacity:1;transform:translateX(-.94px)}73%{opacity:0;transform:translate(.77px,-1.53px)}",
    6.3,
    4.56,
    1.1,
  );
}
{
  const { move, ink } = score("umbrella", 2480);
  move(
    1,
    '0%,100%{d:path("M3 13A9 9 0 0 1 21 13Z")}23%,32%{d:path("M9.83 13A2.17 10 0 0 1 14.17 13Z")}48%{d:path("M1.97 13A10.03 7.68 0 0 1 22.03 13Z")}63%{d:path("M3 13A9 9 0 0 1 21 13Z")}',
  );
  for (const [i, x] of [3.5, 20, 6.25].entries()) {
    const t = 42 + i * 9;
    ink(
      `M${x} 2l-.6 2`,
      `${t}%{opacity:0;transform:translateY(-.67px)}${t + 8}%{opacity:1;transform:translateY(.76px)}${t + 16}%{opacity:0;transform:translateY(2.37px)}`,
      x,
      3,
      1.46,
    );
  }
}
{
  const { move } = score("underline", 2080);
  trace(move, 1, 22, 38);
  move(
    2,
    '0%,100%{d:path("M5 3V9A7 7 0 0 0 19 9V3")}21%{d:path("M5 3V12A7 7 0 0 0 19 12V3")}57%{d:path("M5 3V6A7 7 0 0 0 19 6V3")}78%{d:path("M5 3V10A7 7 0 0 0 19 10V3")}',
  );
}
{
  const { move } = score("undo", 2220);
  // Swing the entire arrow about the actual centre of the circular arc.
  move(
    [1, 2],
    "14%{transform:rotate(18deg) scale(.84)}52%{transform:rotate(-181deg) scale(.76)}77%{transform:rotate(-379deg) scale(.74)}89%{transform:rotate(-354deg) scale(.94)}100%{transform:rotate(-360deg)}",
    13.25,
    15.151,
  );
}
{
  const { move } = score("undo-2", 2190, { separateStrokes: true });
  const poses = [
    [0, 3, 5.5],
    [21, 11, 3.41],
    [36, 12.3, 3.1],
    [56, 1.7, 5.61],
    [73, 5.18, 4.86],
    [89, 2.64, 5.55],
    [100, 3, 5.5],
  ];
  move(
    1,
    poses.map(([t, x]) => `${t}%{d:path("M${x} 9L15 9A6 6 0 0 1 15 21L10 21")}`).join(""),
  );
  move(
    2,
    poses
      .map(([t, x, w]) => `${t}%{d:path("M${x + w} ${9 + w}L${x} 9L${x + w} ${9 - w}")}`)
      .join(""),
  );
}
for (const vertical of [true, false]) {
  const { move } = score(vertical ? "unfold-vertical" : "unfold-horizontal", 2150);
  const point = (x, y) => (vertical ? y + " " + x : x + " " + y);
  const poses = [
    [0, 10, 4.5],
    [25, 5, 2.12],
    [34, 5.21, 2.31],
    [56, 10.6, 4.8],
    [71, 8.67, 4.16],
    [85, 10.28, 4.65],
    [100, 10, 4.5],
  ];
  for (const sign of [-1, 1])
    move(
      sign < 0 ? 2 : 3,
      poses
        .map(([t, d, w]) => {
          const tip = 12 + sign * d,
            root = tip - sign * w;
          return `${t}%{d:path("M${point(12 + sign * Math.min(4, d * 0.5), 12)}L${point(tip, 12)}M${point(root, 12 - sign * w)}L${point(tip, 12)}L${point(root, 12 + sign * w)}")}`;
        })
        .join(""),
    );
  move(1, `21%{transform:scale${vertical ? "X" : "Y"}(.64)}51%{transform:none}`, 12, 12);
}
{
  const { move } = score("ungroup", 2240);
  for (const s of [-1, 1])
    move(
      s === -1 ? 1 : 2,
      `22%,36%{transform:translate(${-s * 3.74}px,${-s * 1.33}px) scale(.88)}57%{transform:translate(${s * 0.65}px,${s * 0.75}px) rotate(${s * 12}deg) scale(.91)}77%{transform:translate(${-s * 0.82}px,${-s * 0.84}px) rotate(${-s * 4}deg)}`,
    );
}
{
  const { move } = score("unlink", 2310);
  for (const sign of [-1, 1]) {
    move(
      sign < 0 ? 2 : 3,
      `21%,39%{transform:translateX(${-sign * 2.5}px)}54%{transform:translate(${sign * 0.87}px,${-sign * 2.73}px) rotate(${sign * 14}deg) scale(.84)}72%{transform:translate(0,${sign * 1.3}px) rotate(${-sign * 8}deg)}`,
    );
  }
  move(
    1,
    "18%,38%{opacity:0;transform:scaleY(.56)}51%{opacity:1;transform:scaleY(1.05)}76%{transform:scaleY(.88)}",
    12,
    12,
  );
}
{
  const { move } = score("upload", 2100);
  const poses = [
    [0, 3, 16.2, 5.5],
    [21, 10.42, 17.55, 4.06],
    [29, 10.1, 17.3, 4.5],
    [53, 1.49, 11, 5.89],
    [71, 4.16, 15.4, 5.22],
    [87, 2.74, 15.9, 5.61],
    [100, 3, 16.2, 5.5],
  ];
  move(1, poses.map(([t, y, end]) => `${t}%{d:path("M12 ${end}L12 ${y}")}`).join(""));
  move(
    2,
    poses
      .map(
        ([t, y, , w]) =>
          `${t}%{d:path("M${12 - w} ${y + w}L12 ${y}L${12 + w} ${y + w}")}`,
      )
      .join(""),
  );
  move(
    3,
    "24%{transform:scaleY(.53)}47%{transform:scaleY(1.16)}69%{transform:scaleY(.85)}",
    12,
    21,
  );
}
{
  const { move } = score("usb", 2040);
  const poses = [
    [0, 2],
    [21, 6],
    [36, 7.95],
    [54, 1.33],
    [73, 3.6],
    [100, 2],
  ];
  move(
    1,
    poses
      .map(
        ([t, y]) =>
          `${t}%{d:path("M8 10V${y + 1}A1 1 0 0 1 9 ${y}H15A1 1 0 0 1 16 ${y + 1}V10")}`,
      )
      .join(""),
  );
}
for (const oval of [true, false]) {
  const { move, ink } = score(oval ? "usb-c-port" : "usb-port", 2210);
  const y = oval ? 12 : 10;
  move(
    1,
    `18%{transform:scaleX(.72)}41%,59%{transform:translateY(${oval ? -1 : 2}px) scaleX(1.07)}78%{transform:scaleX(.87)}`,
    12,
    y,
  );
  move(
    2,
    "21%{transform:scale(.81,.71)}45%,59%{transform:scale(1.03,1.21)}81%{transform:scale(.95,.87)}",
    12,
    12,
  );
  for (const x of [8, 16])
    ink(
      `M${x} 20v2`,
      "16%{opacity:0;transform:translateY(1px)}31%{opacity:1;transform:none}48%{opacity:0;transform:translateY(-1px)}",
      x,
      21,
      1.58,
    );
}
