import { score } from "./score.mjs";
{
  const { ink } = score("file", 1770);
  for (let i = 0; i < 3; i++) {
    const t = 6 + i * 17;
    ink(
      `M8 ${8 + i * 4}H${i === 2 ? 12.16 : 16}`,
      `${t}%,94%{opacity:0;transform:scaleX(.07)}${t + 21}%,${76 - i * 5}%{opacity:.77;transform:none}`,
      8,
      8,
      1.82,
    );
  }
}
{
  const { move } = score("file-archive", 1900, { separateStrokes: true });
  // The slider opens the teeth as it passes, then zips them shut in reverse.
  move(
    5,
    "14%{transform:translateY(2px)}43%,56%{transform:translateY(-7px)}84%{transform:translateY(1px)}",
  );
  for (let i = 0; i < 4; i++) {
    const t = 39 - i * 6;
    move(
      i + 1,
      `${t - 5}%,${100 - t + 5}%{transform:none}${t + 5}%,${100 - t - 5}%{transform:translateX(${i % 2 ? -2.1 : 2.1}px)}`,
    );
  }
}
for (const music of [false, true]) {
  const { move, ink } = score(music ? "file-music" : "file-audio", 1840);
  if (music)
    move(
      [1, 2],
      "16%{transform:translateY(1.28px) rotate(7deg)}33%{transform:translateY(-1.51px) rotate(-9deg)}48%{transform:translateY(1.1px) rotate(5deg)}69%{transform:translateY(-.84px) rotate(-6deg)}",
      12,
      12,
    );
  else {
    move(
      [1, 2],
      "19%,52%{transform:translateY(1.34px)}32%,66%{transform:translateY(-1.53px)}",
      12,
      12,
    );
    ink(
      "M15.21 12.86Q16.79 14.8 15.21 16.63",
      "15%,46%,84%{opacity:0;transform:scale(.34)}31%,66%{opacity:.78;transform:none}",
      15,
      15,
      1.41,
    );
  }
}
{
  const { move } = score("file-box", 1940);
  const shell = (a, b, c) =>
    `d:path("M12 ${a}L15.897 ${b}L15.897 ${c}L12 16.5L8.103 ${c}L8.103 ${b}Z")`;
  const seams = (a, b) =>
    `d:path("M8.103 ${b}L12 ${2 * b - a}L15.897 ${b}M12 ${2 * b - a}L12 16.5")`;
  const poses = [
    [0, 7.5, 9.75, 14.25],
    [20, 10, 12.25, 14.25],
    [46, 5.8, 7.9, 14.4],
    [68, 8.53, 10.78, 14.25],
    [82, 7, 9.25, 14.25],
    [100, 7.5, 9.75, 14.25],
  ];
  for (const [i, draw] of [
    [1, shell],
    [2, seams],
  ])
    move(i, poses.map(([t, ...args]) => `${t}%{${draw(...args)}}`).join(""));
}
{
  const { move, ink } = score("file-code", 1660);
  for (const i of [1, 2]) {
    const s = i === 1 ? 1 : -1;
    move(
      i,
      `19%{transform:translateX(${s * 1.14}px) scaleY(.77)}43%,62%{transform:translateX(${-s * 1.06}px)}76%{transform:translateX(${s * 0.33}px)}`,
    );
  }
  ink(
    "M11 14.84L13 9.16",
    "0%,100%{stroke-dasharray:7 7;stroke-dashoffset:7}31%{opacity:0;stroke-dashoffset:7}48%,63%{opacity:1;stroke-dashoffset:0}77%{opacity:0;stroke-dashoffset:-7}",
    12,
    12,
    1.3,
  );
}
