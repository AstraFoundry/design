import { score } from "./score.mjs";
import outline from "../data/outline.json" with { type: "json" };
// The cutout for each badge has a different height. Move the jamb
// clear before the badge rises, then relight the windows by floor.
function facade(kind, reverse = false, ms = 2240) {
  const name = "building-" + kind;
  const { move, ink } = score(name, ms);
  const paths = [...outline[name].matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  const j = paths.findIndex((p) => p.startsWith("M5 21"));
  const y = 5 + Number(paths[j].match(/(?:v|l0 )([\d.]+)$/)[1]);
  const order = paths
    .slice(1, j)
    .map((d, i) => {
      const [, x, h] = d.match(/^M(\d+) (\d+)/).map(Number);
      return [i + 2, x, h];
    })
    .sort((a, b) => (a[2] - b[2] || a[1] - b[1]) * (reverse ? -1 : 1));
  for (const [i, [k, x, h]] of order.entries()) {
    const t = 4 + i * 6;
    move(
      k,
      `${t}%{transform:none;opacity:1}${t + 10}%{transform:scale(.47);opacity:.32}${t + 24}%{transform:scale(1.16,1.38);opacity:1}${t + 39}%{transform:none}`,
      x + 0.5,
      h,
    );
  }
  move(
    j + 1,
    [
      [0, y],
      [19, 8.54],
      [34, 7.11],
      [58, 7.26],
      [79, y + 0.36],
      [100, y],
    ]
      .map(([t, b]) => `${t}%{d:path("M5 21V5A2 2 0 0 1 7 3H17A2 2 0 0 1 19 5V${b}")}`)
      .join(""),
  );
  return {
    badge: (indices, ...args) =>
      move(
        [indices].flat().map((i) => i + j + 2),
        ...args,
      ),
    ink,
  };
}
{
  const { badge } = facade("bolt", false, 1920);
  badge(
    0,
    "0%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}16%{stroke-dashoffset:1.08;opacity:.35}34%{transform:translateY(-3.46px) scale(1.22,1.39);stroke-dashoffset:0;opacity:1}48%{transform:translateY(-1px) scale(.94,.77);stroke-dashoffset:-.46}61%{transform:translateY(-2.84px) scale(1.16,1.28);stroke-dashoffset:0}79%{transform:scale(.87,.81)}",
    19,
    19,
  );
}
{
  const { badge } = facade("dollar", true, 2340);
  badge(
    [0, 1, 2],
    "13%{transform:scale(.97,.81)}34%{transform:translateY(-2.24px) scaleX(-.83)}49%{transform:translateY(-2.68px) scaleX(-1.1)}67%{transform:translateY(-1.06px) scaleX(1.15)}82%{transform:scale(.93,.87)}",
    19,
    18,
  );
}
{
  const { badge } = facade("code");
  for (const i of [0, 1]) {
    const s = i ? -1 : 1;
    badge(
      i,
      `17%{transform:translate(${s * 0.41}px,-.53px)}33%{transform:translate(${i ? -1.85 : 0.4}px,-1.55px) scaleY(1.37)}49%{transform:translate(${i ? -1.72 : 0.49}px,-1.65px) scaleY(1.29)}68%{transform:translate(${s * 0.01}px,-.19px) scaleY(.73)}84%{transform:translateX(${s * 0.42}px)}`,
      18.5,
      19,
    );
  }
}
{
  const { badge } = facade("down");
  const poses = [
    [0, 22, 16],
    [19, 19.76, 13.04],
    [33, 18.46, 11.54],
    [48, 22.6, 12.45],
    [59, 21.8, 17.44],
    [71, 20.64, 15.78],
    [82, 22.29, 15.53],
    [100, 22, 16],
  ];
  badge(0, poses.map(([t, y, a]) => `${t}%{d:path("M19 ${a}V${y}")}`).join(""));
  badge(1, poses.map(([t, y]) => `${t}%{transform:translateY(${y - 22}px)}`).join(""));
}
{
  const { badge } = facade("exclamation", false, 1930);
  badge(
    0,
    "16%{transform:scaleY(.68)}33%{transform:translateY(-3.73px) scaleY(1.81)}49%{transform:translateY(-1.15px) scaleY(.78)}65%{transform:translateY(-1.56px) scaleY(1.27)}",
    19,
    17.5,
  );
  badge(
    1,
    "14%{transform:scale(1.29,.83)}36%{transform:translateY(-2.96px)}52%{transform:scale(1.41,.76)}69%{transform:translateY(-1.16px)}",
    19,
    22,
  );
}
{
  const { badge } = facade("heart", true, 2070);
  badge(
    0,
    "14%{transform:scale(.76)}29%{transform:translateY(-2.36px) scale(1.11)}42%{transform:translateY(-1.14px) scale(.83)}58%{transform:translateY(-1.92px) scale(1.16)}74%{transform:scale(.9)}87%{transform:scale(1.03)}",
    18,
    18.5,
  );
}
{
  const { badge } = facade("minus");
  badge(
    0,
    "14%{transform:scaleX(.61)}33%{transform:translateY(-3.07px) scaleX(1.17)}48%{transform:translateY(-2.86px) scaleX(.45)}63%{transform:translateY(1.14px) scaleX(1.26)}78%{transform:translateY(-.59px) scaleX(.84)}",
    19,
    19,
  );
}
{
  const { badge } = facade("pause");
  for (const i of [0, 1]) {
    const t = i * 14;
    badge(
      i,
      `${t}%{transform:none}${t + 17}%{transform:translateY(-2px) scaleY(1.4)}${t + 31}%{transform:translateY(-.44px) scaleY(.32)}${t + 47}%{transform:translateY(-2.37px) scaleY(1.68)}${t + 64}%{transform:scaleY(.75)}${t + 76}%{transform:none}`,
      17 + i * 4,
      19.5,
    );
  }
}
{
  const { badge, ink } = facade("pin", true, 2290);
  badge(
    [0, 1],
    "14%{transform:scale(1.08,.78)}32%{transform:translateY(-4.15px) scale(.89)}44%{transform:translateY(-3.82px) scale(.97)}56%{transform:scale(1.12,.76)}69%{transform:translateY(-1.53px) scale(.93)}81%{transform:scale(1.04,.89)}",
    19,
    22,
  );
  ink(
    "M16.5 21.75H21.5",
    "18%{opacity:0;transform:scaleX(.25)}34%,43%{opacity:.56;transform:none}53%{opacity:0;transform:scaleX(.28)}",
    19,
    22,
    1.51,
  );
}
{
  const { badge } = facade("question", true);
  badge(
    1,
    "19%{transform:translateY(-1.1px) rotate(-27deg)}36%{transform:translateY(-3.61px) rotate(27deg)}52%{transform:translateY(-3.41px) rotate(17deg)}71%{transform:translateY(-.84px) rotate(-12deg)}",
    19,
    18,
  );
  badge(
    0,
    "14%{transform:scale(.52)}43%{transform:translateY(-2.73px) scale(1.29)}60%{transform:translateY(-1.16px)}78%{transform:scale(1.36,.87)}",
    19,
    22,
  );
}
{
  const { badge } = facade("share", true);
  const poses = [
    [0, 16, 22, 21, 17],
    [18, 15.62, 22.39, 19.05, 18.96],
    [38, 15.23, 21.4, 22.42, 14.21],
    [54, 17.42, 19.31, 22, 14.73],
    [69, 16.22, 22.41, 20.24, 18.39],
    [83, 15.87, 21.75, 21.52, 16.1],
    [100, 16, 22, 21, 17],
  ];
  badge(
    0,
    poses.map(([t, x, y, u, v]) => `${t}%{d:path("M${x} ${y}L${u} ${v}")}`).join(""),
  );
  badge(
    1,
    poses
      .map(([t, , , u, v]) => `${t}%{d:path("M${u} ${v + 4.5}V${v}H${u - 4.5}")}`)
      .join(""),
  );
}
