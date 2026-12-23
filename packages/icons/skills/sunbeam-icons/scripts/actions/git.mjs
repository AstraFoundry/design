import { score, trace } from "./score.mjs";

// Keep the circumference fixed: a changing radius can expose masked wire
// ends. Draw around a destination only once the incoming line reaches it.
function land(move, i, t) {
  move(
    i,
    `0%,100%{transform:rotate(-90deg);stroke-dasharray:1.13 1.13;stroke-dashoffset:0}14%,${t}%{opacity:0;stroke-dashoffset:1.12}${t + 4}%{opacity:1}${t + 23}%{stroke-dashoffset:0}`,
  );
}
{
  const { move } = score("gift-card", 1910);
  move(
    1,
    "18%{transform:translateX(-1.17px)}45%,55%{transform:translateX(8px)}78%{transform:translateX(-.5px)}",
  );
  move(
    2,
    "18%{transform:translateY(3px)}43%,56%{transform:translateY(-2.77px)}77%{transform:translateY(1.21px)}",
  );
}
{
  const { move } = score("git-branch", 1810);
  trace(move, 2, 23, 34);
  land(move, 3, 55);
  move(
    1,
    "19%{transform:scaleY(.66)}41%{transform:scaleY(1.12)}60%{transform:none}",
    6,
    15.75,
  );
}
for (const vertical of [false, true]) {
  const { move, mask } = score(vertical ? "git-commit-vertical" : "git-commit", 1810);
  const poses = [
    [0, 0],
    [21, -4.73],
    [48, 4.75],
    [56, 4.48],
    [76, -1.03],
    [90, 0.43],
    [100, 0],
  ];
  const at = (p) => (vertical ? "12 " + p : p + " 12");
  move(
    1,
    poses
      .map(
        ([t, x]) =>
          `${t}%{d:path("M${at(2)}L${at(9.25 + x)}M${at(14.75 + x)}L${at(22)}")}`,
      )
      .join(""),
  );
  move(
    2,
    poses
      .map(([t, x]) => `${t}%{transform:translate${vertical ? "Y" : "X"}(${x}px)}`)
      .join(""),
  );
  mask("node", 2);
}
{
  const { move } = score("git-compare", 1830);
  trace(move, 1, 18, 35);
  trace(move, 2, 40, 37);
}
{
  const { move } = score("git-compare-arrows", 1760);
  // The arrowheads follow their shafts through both turns.
  for (const [i, delay] of [
    [1, 0],
    [2, 12],
  ]) {
    const poses = [
      [0, 0],
      [18, 2.23],
      [41, -1.17],
      [55, -0.88],
      [70, 0.81],
      [86, 0],
    ];
    move(
      i,
      poses
        .map(([t, d]) => {
          const x = 12.5 + d;
          const path =
            i === 1
              ? `M18 15.25V9A3 3 0 0 0 15 6H${x}M${x + 2.25} 3.75L${x} 6L${x + 2.25} 8.25`
              : `M6 8.75V15A3 3 0 0 0 9 18H${24 - x}M${21.75 - x} 15.75L${24 - x} 18L${21.75 - x} 20.25`;
          return `${t + delay}%{d:path("${path}")}`;
        })
        .join(""),
    );
  }
}
{
  const { move } = score("git-fork", 1940);
  trace(move, 1, 19, 14);
  // Expand the two arms out from the centre of a single continuous path.
  move(
    2,
    "0%,100%{stroke-dasharray:1 1;stroke-dashoffset:0}14%,32%{stroke-dasharray:0 1;stroke-dashoffset:-.5;opacity:0}37%{opacity:1}58%{stroke-dasharray:1 1;stroke-dashoffset:0}",
  );
  land(move, 3, 54);
  land(move, 4, 61);
}
{
  const { move } = score("git-graph", 2090, { separateStrokes: true });
  trace(move, 1, 20, 23, true);
  trace(move, 2, 28, 36, true);
  trace(move, 3, 43, 24, true);
  land(move, 6, 66);
}
{
  const { move } = score("git-merge", 1930);
  trace(move, 1, 35, 25, true);
  trace(move, 2, 20, 40);
  land(move, 3, 59);
}
{
  const { move } = score("git-pull-request", 1780);
  trace(move, 2, 20, 31);
  move(
    3,
    "47%{transform:none}63%{transform:scale(1.26)}74%{transform:scale(.92)}86%{transform:none}",
  );
}
{
  const { move } = score("git-pull-request-create", 1810, { separateStrokes: true });
  trace(move, 6, 18, 14);
  trace(move, 5, 33, 14);
  trace(move, 2, 49, 32);
}
{
  const { move } = score("git-pull-request-draft", 2100);
  for (const [i, t] of [
    [1, 4],
    [2, 19],
  ]) {
    move(
      i,
      `${t}%{transform:none}${t + 13}%{transform:translateY(-1.61px) scaleY(2.37)}${t + 26}%{transform:none}${t + 42}%{transform:translateY(-1.61px) scaleY(2.37)}${t + 57}%{transform:none}`,
    );
  }
  move(
    6,
    "12%{transform:scale(1.17)}27%{transform:none}44%{transform:scale(1.17)}61%{transform:none}",
  );
}
