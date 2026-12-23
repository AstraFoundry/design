import { score, trace } from "./score.mjs";
{
  const { move, ink } = score("ai", 2120);
  // A cursor waits one column ahead of the next character.
  trace(move, 1, 24, 24);
  trace(move, 2, 47, 12);
  trace(move, 3, 61, 14);
  ink(
    "M6 8V16",
    "10%,27%{opacity:1;transform:none}44%,59%{opacity:1;transform:translateX(8px)}72%,81%{opacity:1;transform:translateX(13px)}89%,100%{opacity:0;transform:translateX(13px)}",
    6,
    12,
    2.06,
  );
}
{
  const { move } = score("ai-agent", 2290);
  // Collapse each row towards its centre then send an impulse
  // from the top vertex down to its children and back again.
  for (const [n, row, dx] of [
    [4, 0, 0],
    [6, 1, -2.5],
    [5, 1, 2.5],
    [2, 2, -5],
    [1, 2, 0],
    [3, 2, 5],
    [9, 3, -7.5],
    [8, 3, -2.5],
    [7, 3, 2.5],
    [10, 3, 7.5],
  ]) {
    const t = 8 + row * 10;
    const back = 76 - row * 6;
    move(
      n,
      `${t - 6}%{transform:none}${t + 2}%{transform:translate(${-dx * 0.44}px,-1.5px) scale(.47)}${t + 10}%{transform:translate(${dx * 0.16}px,.58px) scale(1.13)}${t + 19}%{transform:none}${back + 7}%{transform:translateY(-1.44px) scale(.74)}${back + 18}%{transform:none}`,
      12 + dx,
      5 + row * 4.5,
    );
  }
}
{
  const { move } = score("ai-agents", 2450);
  // Three hollow nodes exchange places along the perimeter.
  for (const [i, x, y] of [
    [1, 19, 19],
    [2, 5, 19],
    [3, 12, 5],
    [4, 5, 5],
    [5, 19, 5],
    [6, 5, 12],
    [8, 19, 12],
    [9, 12, 19],
  ]) {
    const ring = [
      [5, 5],
      [12, 5],
      [19, 5],
      [19, 12],
      [19, 19],
      [12, 19],
      [5, 19],
      [5, 12],
    ];
    const start = ring.findIndex(([u, v]) => u === x && v === y);
    move(
      i,
      [0, 17, 30, 39, 48, 57, 67, 80, 100]
        .map((t, j) => {
          const [u, v] = ring[(start + j) % 8];
          return `${t}%{transform:translate(${u - x}px,${v - y}px);animation-timing-function:${j === 0 ? "ease-in" : j === 7 ? "ease-out" : "linear"}}`;
        })
        .join(""),
    );
  }
  move(7, "17%,78%{transform:scale(.68)}41%,58%{transform:scale(1.53)}", 12, 12);
}
{
  const { move, dot } = score("ai-gateway", 2420);
  // Send a packet, flip the switch to the other diagonal and reply.
  move(
    5,
    "22%{transform:none}39%,65%{transform:rotate(90deg)}83%{transform:none}",
    12,
    12,
  );
  for (const [i, t] of [
    [4, 1],
    [2, 18],
    [1, 43],
    [3, 61],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 6}%{transform:scale(.68)}${t + 12}%{transform:scale(1.12)}${t + 21}%{transform:none}`,
      i === 1 || i === 4 ? 6.5 : 17.5,
      i < 3 ? 6.5 : 17.5,
    );
  }
  for (const [t, y, dy] of [
    [4, 17.5, -11],
    [46, 6.5, 11],
  ])
    dot(
      6.5,
      y,
      1.6,
      `${t}%{opacity:0;transform:scale(.25)}${t + 4}%{opacity:1;transform:none}${t + 17}%{opacity:1;transform:translate(11px,${dy}px)}${t + 21}%{opacity:0;transform:translate(11px,${dy}px) scale(.25)}`,
    );
}
