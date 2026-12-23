import { score } from "./score.mjs";
{
  const { move } = score("grid", 1870);
  // Move the divider intersection around each pane.
  move(1, "19%,36%{transform:translateX(4.41px)}58%,75%{transform:translateX(-4.41px)}");
  move(
    2,
    "16%{transform:translateY(-2.54px)}39%,56%{transform:translateY(2.54px)}77%{transform:translateY(-2.54px)}",
  );
}
{
  const { move } = score("grid-3x3", 2090);
  for (const [i, axis, sign, delay] of [
    [1, "X", -1, 0],
    [2, "X", 1, 0],
    [3, "Y", -1, 10],
    [4, "Y", 1, 10],
  ]) {
    move(
      i,
      `${delay}%{transform:none}${23 + delay}%,${34 + delay}%{transform:translate${axis}(${1.67 * sign}px)}${56 + delay}%{transform:translate${axis}(${-1.3 * sign}px)}${72 + delay}%{transform:translate${axis}(${0.58 * sign}px)}${89 + delay}%{transform:none}`,
    );
  }
}
{
  const { move } = score("grip", 1690);
  // Drag the centre out of the grid. Its neighbours follow in two rings.
  for (let i = 0; i < 9; i++) {
    const x = Math.floor(i / 3) - 1,
      y = (i % 3) - 1,
      d = Math.abs(x) + Math.abs(y),
      t = d * 6;
    move(
      i + 1,
      `${t}%{transform:none}${21 + t}%{transform:translate(${2.73 - x * 1.08}px,${-2.73 - y * 1.08}px) scale(.87)}${48 + t}%{transform:translate(${-2.04 + x * 0.43}px,${2.04 + y * 0.43}px)}${71 + t}%{transform:translate(.41px,-.41px)}`,
    );
  }
}
for (const horizontal of [true, false]) {
  const { move } = score(horizontal ? "grip-horizontal" : "grip-vertical", 1740);
  const axis = horizontal ? "Y" : "X";
  for (let i = 0; i < 6; i++) {
    const t = (horizontal ? Math.floor(i / 2) : i % 3) * 9;
    move(
      i + 1,
      `${t}%{transform:none}${t + 18}%{transform:translate${axis}(-4px)}${t + 40}%{transform:translate${axis}(4px)}${t + 63}%{transform:translate${axis}(-1px)}${t + 80}%{transform:none}`,
    );
  }
}
{
  const { move } = score("group", 1930);
  // Pull the back tile into the front tile's stationary knockout.
  move(
    5,
    "21%{transform:translate(-1.56px,-1.56px)}47%,56%{transform:translate(2.85px,2.85px)}79%{transform:translate(-.61px,-.61px)}",
  );
  for (const [i, x, y] of [
    [1, 1, 1],
    [2, -1, 1],
    [3, -1, -1],
    [4, 1, -1],
  ])
    move(
      i,
      `17%{transform:translate(${-1.44 * x}px,${-1.44 * y}px)}52%,62%{transform:translate(${1.01 * x}px,${1.01 * y}px)}83%{transform:translate(${-0.45 * x}px,${-0.45 * y}px)}`,
    );
}
