import { score, trace } from "./score.mjs";

// Eaves and doorway react to the badge. Keep the footing of the
// door on the sill, including between the drawn poses.
function home(key, ms, lean = 1) {
  const a = score("home-" + key, ms);
  const wide = ["flame", "hand", "infinity", "key", "stats", "edit", "link"].includes(
    key,
  );
  const tall = ["hand", "flame", "bitcoin", "edit", "link"].includes(key);
  const end = tall ? 17.55 : 20;
  const sill = wide ? 9.8 : key === "bolt" ? 11.48 : 12;
  const frames = [
    [0, 0, 0, 0],
    [15, -0.65, 0.82, 0.63],
    [34, 1.38, -1.14, 1],
    [52, 0.52, -0.42, 0.76],
    [68, -0.67, 0.55, 0.4],
    [83, 0.28, -0.2, 0.09],
    [100, 0, 0, 0],
  ];
  a.move(
    1,
    frames
      .map(
        ([t, x, y, g]) =>
          `${t}%{d:path("M${end - g * 1.25} ${end - 9 - g * 1.32}L${12 + lean * x} ${3 + y}L${3 + lean * x * 0.65} ${12 + y * 0.56}H5V19Q5 21 7 21H${sill - g * (wide ? 0.65 : 1.46)}")}`,
      )
      .join(""),
  );
  a.move(
    2,
    frames
      .map(
        ([t, , y, g]) =>
          `${t}%{d:path("M9 21V${15 + y}Q9 ${13 + y} 11 ${13 + y}H${(wide ? 12.1 : 13) - g * 0.94}")}`,
      )
      .join(""),
  );
  return a;
}

{
  const { move } = home("bitcoin", 2470, -1);
  // A coin turns edge on, settling on its original face.
  move(
    [3, 4, 5, 6, 7],
    "12%{transform:translateY(.35px) scale(1.15,.8)}29%{transform:translateY(-1.42px) scale(.24,1)}46%{transform:translateY(-1.69px) scale(1,1)}62%{transform:translateY(-.56px) scale(.24,.96)}75%{transform:scale(1.13,.84)}87%{transform:translateY(-.48px)}",
    19,
    18,
  );
}
{
  const { move, ink } = home("bolt", 2210);
  move(
    3,
    "16%{transform:translate(-1px,-1.4px) scale(.73)}29%{transform:translate(.36px,.3px) skewX(-12deg) scale(1.23,1.1)}39%{transform:translateY(-1.77px) scale(.79)}53%{transform:translateY(.18px) skewX(-17deg) scale(1.17,1.1)}76%{transform:translateY(-.72px)}",
    19,
    18,
  );
  ink(
    "M13.7 17.38h.9M21.6 14.4l.9-1.2",
    "17%,40%,66%{opacity:0}28%,52%{opacity:1}",
    19,
    18,
    1.6,
  );
}
{
  const { move } = home("dollar", 2400);
  trace(move, 3, 15, 39);
  move(
    4,
    "13%,46%{opacity:0;transform:scaleY(.55)}62%{opacity:1;transform:scaleY(1.16)}77%{transform:scaleY(.93)}",
    19,
    18,
  );
}
{
  const { move, dot } = home("dot", 2360, -1);
  move(
    3,
    "15%{transform:translateY(.64px) scale(1.08,.8)}35%{transform:translate(-2.37px,-1.8px) scale(.74)}52%{transform:translate(-.8px,-.66px) scale(1.27)}74%{transform:scale(.84)}",
  );
  dot(
    19,
    19,
    1.45,
    "17%,82%{opacity:0}35%{opacity:1;transform:translate(-2.37px,-1.8px) scale(.61)}52%{transform:translate(-.8px,-.66px)}70%{opacity:1;transform:scale(.43)}",
  );
}
// Keep both ends of each shaft free to extend and compress on arrival.
for (const key of ["up", "down", "move", "share"]) {
  const { move } = home(key, 2320, key === "move" ? -1 : 1);
  const [x, y, u, v, k] = {
    up: [19, 16, 0, -1, 6],
    down: [19, 22, 0, 1, 6],
    move: [22, 19, 1, 0, 6],
    share: [21, 17, 1, -1, 5],
  }[key];
  const flight = [
    [0, 0, 0],
    [17, -1.86, -0.72],
    [34, 0.6, -1.1],
    [51, 0.58, 2.62],
    [66, -0.89, 0.75],
    [80, 0.18, -0.33],
    [100, 0, 0],
  ];
  move(
    3,
    flight
      .map(
        ([t, h, b]) =>
          `${t}%{d:path("M${x + u * (b - k)} ${y + v * (b - k)}L${x + u * h} ${y + v * h}")}`,
      )
      .join(""),
  );
  move(
    4,
    flight.map(([t, h]) => `${t}%{transform:translate(${u * h}px,${v * h}px)}`).join(""),
  );
}
{
  const { move } = home("eco", 2530, -1);
  move(
    [3, 4],
    "15%{transform:rotate(12deg) scale(.47)}34%{transform:rotate(-13deg) scale(1.1)}54%{transform:rotate(7deg) scale(.87)}72%{transform:rotate(-13deg) scale(1.06)}86%{transform:rotate(2deg)}",
    16,
    22,
  );
}
{
  const { move, ink } = home("edit", 2510);
  move(
    3,
    "13%{transform:translate(-.23px,-1.82px) rotate(-14deg)}23%{transform:translate(-.77px,.08px) rotate(-11deg)}47%{transform:translate(.6px,-2.45px) rotate(5deg) scale(.88)}61%{transform:translate(1.5px,-2.72px) rotate(-4deg) scale(.86)}77%{transform:translate(-.51px,-.4px) rotate(7deg)}",
    15,
    22,
  );
  ink(
    "M14.23 22.1l1.37-2.5",
    "23%{opacity:0;transform:scale(.01)}47%,63%{opacity:1;transform:none}76%{opacity:0}",
    14.23,
    22.1,
    1.9,
  );
}
{
  const { move } = home("exclamation", 2220);
  move(
    3,
    "15%{transform:translateY(.84px) scaleY(.6)}31%{transform:translateY(-1.71px) scaleY(1.46)}47%{transform:translateY(.69px) scaleY(.81)}63%{transform:translateY(-.86px) scaleY(1.21)}",
  );
  move(
    4,
    "14%{transform:scale(.52)}32%{transform:translateY(-.9px)}50%{transform:scale(1.52,.87)}67%{transform:translateY(-.5px)}",
  );
}
{
  const { move } = home("flame", 2490, -1);
  move(
    3,
    "12%{transform:scale(.94,.71)}29%{transform:skewX(-10deg) scale(.82,1.19)}44%{transform:skewX(9deg) scale(.99,.82)}58%{transform:skewX(-8deg) scale(.77,1.16)}76%{transform:skewX(4deg) scale(.98,.9)}",
    18,
    22,
  );
}
{
  const { move } = home("hand", 2420);
  move(
    3,
    "17%{transform:translate(-1px,-1.21px) rotate(-8deg) scale(.88)}33%{transform:translate(-1.43px,-1.72px) scale(.72)}47%{transform:translate(-.6px,-.95px) rotate(4deg)}63%{transform:translate(-.8px,-1.28px) scale(.76)}79%{transform:translateY(.1px) rotate(-3deg)}",
    17.5,
    15,
  );
}
{
  const { move } = home("infinity", 2590, -1);
  move(
    3,
    "0%{stroke-dasharray:1 0;stroke-dashoffset:0}15%{stroke-dasharray:.58 .42;stroke-dashoffset:-.23}52%{stroke-dasharray:.68 .32;stroke-dashoffset:-1.48;transform:translateY(-.86px) rotate(-18deg) scale(.92)}85%{stroke-dasharray:.84 .16;stroke-dashoffset:-2}100%{stroke-dasharray:1 0;stroke-dashoffset:-2}",
    17,
    19,
  );
}
{
  const { move } = home("key", 2510);
  move(
    [3, 4, 5],
    "18%{transform:translate(1.1px,-1.13px) scale(.9)}34%{transform:translate(-1.83px,-.72px) rotate(19deg)}51%{transform:translate(-1.83px,-.72px) rotate(19deg) scale(1,.59)}66%{transform:translate(-1.83px,-.72px) rotate(19deg)}82%{transform:translate(.27px,-.5px) rotate(-4deg)}",
    18,
    19,
  );
}
{
  const { move } = home("link", 2480, -1);
  for (const sign of [-1, 1]) {
    move(
      sign === 1 ? 3 : 4,
      `14%{transform:translate(${sign * 0.4}px,${-sign * 0.4}px)}33%{transform:translate(${sign * 0.83}px,${-sign * 0.83}px) rotate(${sign * 10}deg) scale(.87)}51%{transform:translate(${-sign * 0.18}px,${sign * 0.18}px)}68%{transform:translate(${sign * 0.37}px,${-sign * 0.37}px)}`,
      18,
      18,
    );
  }
  move(
    5,
    "17%,33%{transform:rotate(-48deg) scale(.31);opacity:0}51%{opacity:1;transform:rotate(6deg) scale(1.15)}69%{transform:scale(.85)}",
    18,
    18,
  );
}
{
  const { move } = home("minus", 2280);
  move(
    3,
    "18%{transform:translate(1.32px,-1.42px) scaleX(.41)}36%{transform:translate(-1.51px,-1.42px) scaleX(1.58)}56%{transform:translateY(1.04px) scaleX(.72)}73%{transform:translateY(-.31px) scaleX(1.14)}",
  );
}
{
  const { move } = home("pin", 2410, -1);
  move(
    [3, 4],
    "14%{transform:scale(1.14,.68)}33%{transform:translate(-1.34px,-3.03px) rotate(-13deg) scale(.91)}49%{transform:translateX(-.73px) scale(1.14,.73)}64%{transform:translate(-.56px,-1.3px) scale(.93)}79%{transform:scale(1.06,.91)}",
    19,
    22,
  );
}
{
  const { move } = home("question", 2310);
  trace(move, 4, 16, 42, true);
  move(
    3,
    "14%,43%{opacity:0;transform:translateY(-2.61px)}60%{opacity:1;transform:scale(1.36,.84)}75%{transform:translateY(-.57px)}",
  );
}
{
  const { move } = home("ribbon", 2330);
  move(
    3,
    "16%{transform:translateY(1.1px) scaleY(.83)}34%{transform:translateY(-2px) skewX(8deg) scaleY(1.28)}51%{transform:translateY(-1.74px) skewX(-12deg) scaleY(.77)}69%{transform:translateY(-.62px) skewX(7deg) scaleY(1.13)}84%{transform:skewX(-3deg)}",
    18.5,
    15,
  );
}
{
  const { move } = home("shield", 2360, -1);
  move(
    3,
    "16%{transform:translateY(.3px) scale(.76)}35%{transform:translate(.07px,-1.43px) scale(1.08)}51%{transform:translate(.04px,-1.23px) scale(.73,1.08)}66%{transform:translate(.03px,-.8px) scale(.96)}81%{transform:scale(.93)}",
  );
}
{
  const { move } = home("signal", 2490);
  for (let j = 0; j < 3; j++) {
    const t = 8 + j * 9;
    move(
      j + 3,
      `${t}%{transform:none}${t + 13}%{transform:scaleY(.19)}${t + 28}%{transform:scaleY(${[3.35, 1.92, 1.29][j]})}${t + 42}%{transform:scaleY(.57)}${t + 56}%{transform:scaleY(1.17)}`,
      15 + 3 * j,
      22,
    );
  }
}
{
  const { move } = home("spark", 2390, -1);
  move(
    3,
    "15%{transform:rotate(-23deg) scale(.53)}31%{transform:translate(-1.2px,-1.21px) rotate(41deg) scale(1.36)}49%{transform:translate(-.7px,-.2px) rotate(96deg) scale(.73)}68%{transform:translate(-.53px,-.9px) rotate(158deg) scale(1.11)}82%{transform:rotate(186deg)}100%{transform:rotate(180deg)}",
  );
}
{
  const { move } = home("stats", 2510, -1);
  trace(move, 3, 14, 48);
  move(
    4,
    "14%,33%{opacity:0;transform:translate(-3px,3px) scale(.4)}61%{opacity:1;transform:translate(.34px,-.34px)}72%{transform:translate(-.4px,.4px)}",
  );
}
