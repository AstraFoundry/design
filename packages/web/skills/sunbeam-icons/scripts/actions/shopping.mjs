import { family } from "./badges.mjs";
import { score, trace } from "./score.mjs";

function basket(mark) {
  const { move } = score("basket-" + mark, 2740);
  const first = ["flame", "key", "spark"].includes(mark) ? 3 : 1;
  // Rock the handles around their contact points at the rim.
  for (const [i, x, s, t] of [
    [first, 16.333, -1, 0],
    [first + 1, 7.667, 1, 5],
  ]) {
    move(
      i,
      `${12 + t}%{transform:rotate(${s * 19}deg)}${31 + t}%{transform:rotate(${-s * 41}deg)}${49 + t}%{transform:rotate(${s * 12}deg)}${70 + t}%{transform:rotate(${-s * 27}deg)}`,
      x,
      8,
    );
  }
  return move;
}
trace(basket("bolt"), 5, 22, 31);

family("basket", "heart minus plus x");
{
  const move = basket("code");
  for (const [i, s] of [
    [5, 1],
    [6, -1],
  ])
    move(
      i,
      `14%{transform:translateX(${-s * 0.85}px) scaleY(.65)}33%{transform:translateX(${s * 0.65}px)}52%{transform:translateX(${-s * 0.62}px) scaleY(.82)}71%{transform:translateX(${s * 0.42}px)}`,
    );
}
basket("cog")(
  [5, 6, 7, 8, 9, 10, 11],
  "13%{transform:rotate(-17deg) scale(.74)}35%{transform:rotate(89deg) scale(.91)}50%{transform:rotate(76deg) scale(.74)}73%{transform:rotate(193deg) scale(.89)}100%{transform:rotate(180deg)}",
  19,
  19,
);
{
  const move = basket("dollar");
  trace(move, 5, 20, 36);
  trace(move, 6, 53, 15);
}
for (const dir of ["up", "down"]) {
  const s = dir === "down" ? 1 : -1;
  basket(dir)(
    [5, 6],
    `12%{transform:translateY(${-s * 1.18}px) scale(.68)}32%{transform:translateY(${s * 0.72}px) scale(.9)}49%{transform:translateY(${-s * 0.9}px) scale(.73)}71%{transform:translateY(${s * 0.48}px) scale(.97)}`,
    19,
    19,
  );
}
{
  const move = basket("exclamation");
  move(
    5,
    "13%{transform:scaleY(.37)}29%{transform:translateY(-.86px) scaleY(1.08)}46%{transform:scaleY(.54)}62%{transform:translateY(-.67px)}",
    19,
    19,
  );
  move(
    6,
    "16%{transform:scale(.38)}36%{transform:scale(1.26)}54%{transform:scale(.53)}71%{transform:scale(1.11)}",
  );
}
basket("flame")(
  5,
  "12%{transform:skewX(9deg) scale(.81,.6)}27%{transform:skewX(-7deg) scale(.94,1.04)}41%{transform:skewX(5deg) scale(.79,.68)}54%{transform:skewX(-6deg) scaleX(.89)}67%{transform:skewX(6deg) scale(.91,.71)}81%{transform:skewX(-3deg) scaleX(.94)}",
  18,
  22,
);
basket("key")(
  [5, 6, 7],
  "14%{transform:rotate(-18deg) scale(.75)}36%{transform:rotate(29deg) scale(.76)}49%{transform:rotate(17deg) scale(.73)}68%{transform:rotate(32deg) scale(.75)}81%{transform:rotate(-5deg) scale(.91)}",
  19,
  18,
);
{
  const move = basket("pause");
  for (const [i, t] of [
    [5, 0],
    [6, 11],
  ])
    move(
      i,
      `${t + 12}%{transform:scaleY(.28)}${t + 29}%{transform:scaleY(1.22)}${t + 46}%{transform:scaleY(.49)}${t + 68}%{transform:scaleY(1.11)}${t + 83}%{transform:none}`,
      19,
      22,
    );
}
basket("pin")(
  [5, 6],
  "13%{transform:scale(1.04,.73)}32%{transform:translateY(-1.94px) scale(.8,.91)}48%{transform:scale(1.03,.76)}65%{transform:translateY(-1.21px) scale(.89,.94)}81%{transform:scale(1.03,.86)}",
  19,
  22,
);
{
  const move = basket("question");
  trace(move, 6, 18, 38, true);
  move(
    5,
    "14%,51%{transform:scale(.15)}61%{transform:scale(1.31)}71%{transform:scale(.71)}",
  );
}
basket("search")(
  [5, 6],
  "14%{transform:translate(-1.21px,.82px) rotate(-23deg) scale(.71)}31%{transform:translate(1.12px,-1.36px) rotate(18deg) scale(.77)}48%{transform:translate(.81px,1.07px) rotate(-16deg) scale(.73)}64%{transform:translate(-.71px,-.56px) rotate(17deg) scale(.8)}79%{transform:translate(.41px,.22px) rotate(-8deg) scale(.89)}",
  18,
  18,
);
basket("share")(
  [5, 6],
  "13%{transform:translate(-.87px,.76px) scale(.67)}34%{transform:translate(1.23px,-1.21px) scale(.89)}52%{transform:translate(-.38px,.67px) scale(.77)}71%{transform:translate(.87px,-.73px) scale(.94)}",
  18.5,
  19.5,
);
basket("star")(
  5,
  "13%{transform:rotate(-18deg) scale(.59)}35%{transform:rotate(92deg) scale(.86)}53%{transform:rotate(148deg) scale(.63)}75%{transform:rotate(323deg) scale(.91)}100%{transform:rotate(360deg)}",
  18,
  18.25,
);
basket("spark")(
  5,
  "13%{transform:rotate(-12deg) scale(.42)}33%{transform:rotate(54deg) scale(.95)}51%{transform:rotate(97deg) scale(.51)}71%{transform:rotate(189deg) scale(.98)}100%{transform:rotate(180deg)}",
  19,
  19,
);
