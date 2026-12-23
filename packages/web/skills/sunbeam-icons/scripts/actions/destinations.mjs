import { trace } from "./score.mjs";

// These corner symbols have identical path geometry on the 24-unit grid.
// Store their cues relative to the first path of the symbol. An envelope
// and a map need different folds, but their gears have the same center.
const symbols = new Map();
function register(mark) {
  const layers = [];
  symbols.set(mark, layers);
  return (parts, ...cue) => layers.push([[parts].flat().map((i) => i - 2), cue]);
}
export function destination(move, mark, first) {
  for (const [indices, cue] of symbols.get(mark)) {
    move(
      indices.map((i) => i + first),
      ...cue,
    );
  }
}
export const destinations = symbols.keys.bind(symbols);

trace(register("bolt"), 2, 38, 32);
{
  const move = register("code");
  for (const d of [-1, 1])
    move(
      d === 1 ? 2 : 3,
      `24%{transform:translateX(${d * 0.34}px) scale(.64)}45%{transform:translateX(${-d * 0.47}px) scale(.86)}67%{transform:translateX(${d * 0.31}px)}`,
    );
}
register("cog")(
  [2, 3, 4, 5, 6, 7, 8],
  "24%{transform:rotate(-17deg) scale(.72)}47%{transform:rotate(86deg)}62%{transform:rotate(74deg) scale(.84)}83%{transform:rotate(191deg)}100%{transform:rotate(180deg)}",
  19,
  19,
);
register("dollar")(
  [2, 3],
  "19%{transform:scaleX(.63)}35%{transform:scale(.41,1.09) skewY(-13deg)}52%{transform:scaleX(.98)}67%{transform:scale(.48,.89) skewY(16deg)}84%{transform:none}",
  19,
  18,
);
for (const [mark, d] of [
  ["down", 1],
  ["up", -1],
])
  register(mark)(
    [2, 3],
    `22%,57%{transform:translateY(${-d * 1.09}px) scale(.68)}39%,74%{transform:translateY(${d * 0.67}px) scale(.86)}`,
    19,
    19,
  );
{
  const move = register("exclamation");
  move(
    2,
    "19%,56%{transform:translateY(.64px) scaleY(.41)}35%,72%{transform:translateY(-.53px) scaleY(1.38)}",
  );
  move(
    3,
    "27%,59%{transform:translateY(-.94px) scale(.58)}42%,76%{transform:scale(1.18)}",
  );
}
register("flame")(
  2,
  "17%{transform:skewX(-12deg) scale(.86,.72)}31%{transform:skewX(9deg) scale(.91,1.03)}45%{transform:skewX(-8deg) scale(.79,.84)}61%{transform:skewX(2deg) scale(.82,1.1)}77%{transform:scale(.93,.77)}",
  18,
  22,
);
register("heart")(
  2,
  "18%,54%{transform:scale(.59)}30%,65%{transform:scale(1.03)}39%,74%{transform:scale(.76)}47%,81%{transform:none}",
  18,
  18.5,
);
register("key")(
  [2, 3, 4],
  "21%{transform:rotate(-19deg) scale(.72)}42%,56%{transform:rotate(41deg) scale(.79)}71%{transform:rotate(-13deg) scale(.91)}",
  18,
  19,
);
register("minus")(
  2,
  "22%{transform:scaleX(.36)}43%{transform:translateY(-1.35px)}64%{transform:translateY(1.1px) scaleX(.67)}79%{transform:none}",
);
{
  const move = register("pause");
  move(
    2,
    "23%{transform:scaleY(.19)}47%{transform:none}64%{transform:scaleY(.57)}",
    17,
    22,
  );
  move(
    3,
    "36%{transform:scaleY(.19)}58%{transform:none}73%{transform:scaleY(.57)}",
    21,
    22,
  );
}
register("pin")(
  [2, 3],
  "16%{transform:scale(1.12,.68)}36%{transform:translateY(-2px) scale(.78)}51%{transform:scale(1.13,.69)}66%{transform:translateY(-.75px) scale(.89)}77%{transform:scale(1.05,.86)}",
  19,
  22,
);
{
  const move = register("plus");
  trace(move, 2, 31, 22);
  trace(move, 3, 54, 22);
}
{
  const move = register("question");
  trace(move, 3, 29, 31, true);
  move(
    2,
    "25%,54%{transform:scale(.28)}68%{transform:translateY(-.39px) scale(1.29)}82%{transform:none}",
  );
}
register("search")(
  [2, 3],
  "15%{transform:translate(-1.25px,.55px) rotate(-19deg) scale(.68)}32%{transform:translate(1.18px,-1.4px) rotate(24deg) scale(.81)}49%{transform:translate(.53px,.93px) rotate(-12deg) scale(.7)}67%{transform:translate(-1.27px,-1.19px) rotate(19deg) scale(.85)}81%{transform:translate(.65px,-.47px) rotate(-11deg) scale(.83)}",
  18,
  18,
);
register("share")(
  [2, 3],
  "26%,59%{transform:translate(-.83px,.38px) scale(.64)}44%,75%{transform:translate(1px,-1.27px) scale(.87)}",
  18.5,
  19.5,
);
register("spark")(
  2,
  "18%{transform:rotate(-23deg) scale(.51)}43%{transform:rotate(88deg)}56%{transform:rotate(72deg) scale(.59)}77%{transform:rotate(195deg)}100%{transform:rotate(180deg)}",
  19,
  19,
);
register("star")(
  2,
  "23%{transform:rotate(-24deg) scale(.54)}47%{transform:rotate(122deg) scale(.89)}59%{transform:rotate(167deg) scale(.76)}83%{transform:rotate(377deg) scale(.94)}100%{transform:rotate(360deg)}",
  17.8,
  18.42,
);
