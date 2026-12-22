import { score, trace, drawSlash } from "./score.mjs";

// Share each subject's small internal action across its reviewed
// variants. The corner crop and the single tone group live outside
// the action. Results still write only their mark on the pen clock.
const registry = new Map();
export const badgeLayers = new Set();
export function badgeParts({ name, base, mark }) {
  if (!badgeLayers.has(name)) return;
  const subject = registry.get("subject-" + base);
  const symbol = registry.get("symbol-" + mark);
  if (!subject || (!symbol && mark !== "check" && mark !== "x"))
    throw Error("Missing layer for " + name);
  return { subject: (body) => subject(body, mark), symbol };
}
export function family(base, marks, options = {}) {
  for (const mark of marks.split(" ")) badgeLayers.add(base + "-" + mark);
  const id = "subject-" + base;
  if (registry.has(id)) return;
  const { drawing, ...config } = options;
  const cues = score(id, 2740, { ...config, registry });
  if (drawing) {
    const paint = registry.get(id);
    registry.set(id, (body, mark) =>
      paint(typeof drawing === "function" ? drawing(body, mark) : drawing),
    );
  }
  return cues;
}
export const symbol = (mark) => score("symbol-" + mark, 2740, { registry });

{
  const { move } = symbol("alert");
  move(
    1,
    "13%{transform:translateY(.64px) scaleY(.51)}31%{transform:translateY(-.26px) scaleY(1.16)}52%{transform:scaleY(.67)}69%{transform:translateY(-.21px) scaleY(1.14)}",
  );
  move(
    2,
    "19%{transform:scale(.43)}37%{transform:scale(1.29)}57%{transform:scale(.72)}77%{transform:scale(1.12)}",
  );
}
{
  const { move } = symbol("bolt");
  trace(move, 1, 18, 31);
}
{
  const { move } = symbol("clock");
  move(
    2,
    "14%{transform:rotate(-23deg)}35%{transform:rotate(95deg)}53%{transform:rotate(176deg)}75%{transform:rotate(376deg)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = symbol("cog");
  move(
    [1, 2, 3, 4, 5],
    "14%{transform:rotate(-14deg) scale(.79)}34%{transform:rotate(102deg)}49%{transform:rotate(83deg) scale(.91)}71%{transform:rotate(196deg)}100%{transform:rotate(180deg)}",
    12,
    12,
  );
}
{
  const { move } = symbol("search");
  move(
    [1, 2],
    "13%{transform:translate(-.57px,.43px) rotate(-19deg) scale(.83)}31%{transform:translate(.78px,-.46px) rotate(16deg) scale(.79)}48%{transform:translate(.62px,.74px) rotate(-14deg) scale(.86)}64%{transform:translate(-.47px,-.43px) rotate(18deg) scale(.86)}79%{transform:translate(.47px,.14px) rotate(-8deg) scale(.95)}",
    12,
    12,
  );
}
drawSlash(symbol("off"), 1, 22, 47);
{
  const { move } = symbol("minus");
  move(
    1,
    "14%{transform:scaleX(.41)}32%{transform:translateY(-.56px) scaleX(1.08)}51%{transform:scaleX(.58)}72%{transform:translateY(.48px)}",
  );
}
{
  const { move } = symbol("plus");
  trace(move, 1, 20, 18);
  trace(move, 2, 39, 21);
}
{
  const { move } = symbol("down");
  move(
    [1, 2],
    "13%{transform:translateY(-.63px) scale(.69)}34%{transform:translateY(.63px) scale(.97)}51%{transform:translateY(-.46px) scale(.78)}69%{transform:translateY(.47px)}",
    12,
    12,
  );
}
{
  const { move } = symbol("heart");
  move(
    1,
    "14%{transform:scale(.58)}25%{transform:scale(1)}36%{transform:scale(.78)}45%{transform:scale(1.04)}62%{transform:scale(.64)}72%{transform:scale(1.02)}82%{transform:scale(.83)}",
    12,
    12,
  );
}
{
  const { move } = symbol("star");
  move(
    1,
    "14%{transform:rotate(-17deg) scale(.59)}36%{transform:rotate(74deg) scale(1.01)}52%{transform:rotate(125deg) scale(.71)}71%{transform:rotate(241deg) scale(.97)}100%{transform:rotate(360deg)}",
    12,
    12,
  );
}
{
  const { move } = family("action-camera", "bolt check x");
  move(
    2,
    "13%{transform:scale(.66)}32%{transform:scale(1.18)}47%{transform:scale(.58)}68%{transform:scale(1.06)}",
  );
  move(
    3,
    "14%{transform:scaleX(.42)}32%{transform:scaleX(1.22)}53%{transform:scaleX(.63)}72%{transform:none}",
    4,
    8,
  );
}
{
  // Route the ECG return above the crop so there is no detached cap.
  const { move } = family("activity", "alert check plus search", {
    drawing:
      '<g transform="translate(.5 .5) scale(.625)" stroke-width="2"><path d="M2 10.4H5L7.35 4L10.48 19L14 10.4H22"/></g>',
  });
  const pulses = [
    [0, 7.35, 4, 19, 14],
    [14, 6.96, 7.6, 14.75, 13.15],
    [29, 7.55, 2.81, 21.37, 15.06],
    [44, 8.2, 7.74, 15.53, 14.85],
    [59, 6.57, 4.17, 20.33, 13.46],
    [72, 7.3, 7.54, 14.47, 13.88],
    [84, 7.77, 3.25, 18.41, 14.94],
    [100, 7.35, 4, 19, 14],
  ];
  move(
    1,
    pulses
      .map(
        ([t, x, y, v, u]) =>
          `${t}%{d:path("M2 10.4H${x - 2.35}L${x} ${y}L10.48 ${v}L${u} 10.4H22")}`,
      )
      .join(""),
  );
}
{
  const { move } = family("air-conditioner", "check clock cog off");
  move(
    1,
    "14%{transform:translateY(-1.34px) scaleX(.68)}34%{transform:translateY(1.54px)}51%{transform:translateY(.27px) scaleX(.79)}69%{transform:translateY(1.34px)}",
  );
  for (const i of [2, 3, 4]) {
    const t = (i - 2) * 6;
    move(
      i,
      `${t + 8}%{transform:translateY(-.81px) scaleY(.36)}${t + 25}%{transform:translate(.66px,.42px)}${t + 43}%{transform:translate(-.54px,-.58px) scaleY(.43)}${t + 61}%{transform:translateY(.33px)}${t + 76}%{transform:none}`,
    );
  }
}
{
  const { move } = family("air-purifier", "check clock cog", { separateStrokes: true });
  move(
    2,
    "16%{transform:scaleX(.41)}35%{transform:scaleX(1.52)}54%{transform:scaleX(.73)}72%{transform:scaleX(1.24)}",
  );
  for (const [i, t] of [
    [3, 0],
    [4, 12],
  ])
    move(
      i,
      `${t + 14}%{transform:translateY(.71px) scaleY(.6)}${t + 31}%{transform:translateY(-.68px)}${t + 51}%{transform:translateY(.66px) scaleY(.54)}${t + 68}%{transform:translateY(-.37px)}`,
    );
}
{
  const { move } = family("alarm-clock", "off x");
  move(
    1,
    "13%{transform:rotate(-17deg)}32%{transform:rotate(87deg)}49%{transform:rotate(196deg)}72%{transform:rotate(374deg)}100%{transform:rotate(360deg)}",
    12,
    13,
  );
  move(
    3,
    "39%{transform:none}48%{transform:rotate(7deg)}55%{transform:rotate(-7deg)}62%{transform:rotate(5deg)}69%{transform:rotate(-5deg)}79%{transform:none}",
    12,
    13,
  );
}
{
  const { move } = family("album", "check clock down heart plus search star");
  move(
    1,
    "14%{transform:translateX(-1.5px) scale(.71)}33%{transform:translateX(-2px) scale(1.12)}51%{transform:translateX(.72px) scale(.76)}72%{transform:translateX(-1.41px)}",
  );
  move(
    2,
    "14%{transform:translateY(1.16px) scaleX(.58)}33%{transform:translateY(-.62px) scaleX(1.19)}51%{transform:translateY(.87px) scaleX(.83)}71%{transform:translateY(-.48px) scaleX(1.09)}",
  );
}

for (const mark of ["check", "minus", "plus"]) {
  const { move } = score("alarm-clock-" + mark, 2710);
  move(
    1,
    "14%{transform:rotate(-15deg)}33%{transform:rotate(102deg)}51%{transform:rotate(208deg)}71%{transform:rotate(371deg)}100%{transform:rotate(360deg)}",
    12,
    13,
  );
  move(
    3,
    "39%{transform:none}47%{transform:rotate(-8deg)}54%{transform:rotate(8deg)}61%{transform:rotate(-6deg)}68%{transform:rotate(5deg)}78%{transform:none}",
    12,
    13,
  );
  if (mark === "plus")
    move(
      6,
      "12%{transform:scale(.69)}36%{transform:rotate(99deg)}51%{transform:rotate(69deg) scale(.78)}74%{transform:rotate(188deg)}100%{transform:rotate(180deg)}",
      18,
      18,
    );
  if (mark === "minus") trace(move, 6, 18, 41);
}
