import { score } from "./score.mjs";
{
  const { carry, ink } = score("skateboard", 2330);
  // The tail dips on takeoff. Level the deck at the apex, land on
  // the forward wheels and settle above the same ground line.
  carry(
    "14%{transform:translate(-3px,4px) scale(.68)}23%{transform:translate(-2.56px,2.03px) rotate(-27deg) scale(.68)}42%{transform:translate(.18px,-4.04px) rotate(-5deg) scale(.74)}61%{transform:translate(2.77px,2.32px) rotate(17deg) scale(.69)}68%{transform:translate(3px,4px) scale(.68)}79%{transform:translate(2px,2.93px) scale(.72)}",
    12,
    12,
  );
  ink(
    "M4 21.14H20",
    "4%{opacity:0;transform:scaleX(.14)}14%,68%{opacity:1;transform:none}83%{opacity:0;transform:scaleX(.26)}",
    12,
    21.14,
    1.45,
  );
}
{
  const { move } = score("ski", 2140, { separateStrokes: true });
  // The bindings travel with each ski through a parallel glide.
  for (const [s, i] of [
    [-1, 1],
    [1, 2],
  ])
    move(
      [i, i + 2],
      `15%{transform:rotate(${s * 5}deg) scale(.83)}36%{transform:translate(${s * 2.85}px,${s * 0.52}px) rotate(${-s * 36}deg) scale(.77)}56%{transform:translate(${s * 2.85}px,${-s * 0.52}px) rotate(${-s * 36 + 9}deg) scale(.77)}77%{transform:rotate(${s * 5}deg) scale(.83)}`,
      8,
      8,
    );
}
for (const forward of [true, false]) {
  const { move } = score(forward ? "skip-forward" : "skip-back", 1900);
  const s = forward ? 1 : -1;
  move(
    1,
    `18%{transform:translateX(${-s * 3.53}px) scale(.68,.78)}35%{transform:translateX(${s * 1.48}px)}46%{transform:translateX(${s * 2.81}px) scale(.75,1.16)}65%{transform:translateX(${-s * 1.83}px) scale(.94)}81%{transform:translateX(${s * 0.66}px)}`,
    forward ? 11 : 13,
    12,
  );
  move(
    2,
    "27%{transform:none}42%{transform:scaleY(.58)}57%{transform:scaleY(1.17)}76%{transform:none}",
    12,
    12,
  );
}
{
  const { carry, ink } = score("sled", 2160);
  carry(
    "16%{transform:translate(-2.66px,-1.54px) rotate(12deg) scale(.58)}38%{transform:translate(-.72px,1.12px) rotate(9deg) scale(.67)}58%{transform:translate(2.38px,1.34px) rotate(-8deg) scale(.66)}74%{transform:translate(2.12px,.55px) scale(.69)}",
    8,
    8,
  );
  ink(
    "M1.66 11.29Q7 14.32 14.48 14.12",
    "7%{opacity:0;transform:translateY(1px)}21%,64%{opacity:1;transform:none}81%{opacity:0;transform:translateY(.69px)}",
    8,
    13,
    0.94,
  );
}
{
  const { move } = score("sleep", 2570);
  // Let the large Z float into the small one's place before a new
  // breath starts. Reposition only after the departing letter fades.
  move(
    1,
    "24%{transform:translate(4.24px,-4.24px) rotate(9deg) scale(.79)}53%{transform:translate(12px,-11px) scale(.48);opacity:1}66%{transform:translate(12px,-14px) scale(.31);opacity:0}67%{transform:translate(-.48px,2px) scale(.52);opacity:0}91%{transform:none;opacity:1}",
    7.5,
    16.5,
  );
  move(
    2,
    "19%{transform:translate(.67px,-2.32px) scale(.52);opacity:0}20%{transform:translate(-12px,12px) scale(.58);opacity:0}48%{transform:translate(-10.21px,10.21px) scale(1.34);opacity:1}74%{transform:translate(-5.76px,4.87px) rotate(-9deg) scale(1.21)}",
    19.5,
    5.5,
  );
}
{
  const { move } = score("sleeping-bag", 2110);
  const poses = [
    [0, 10],
    [23, 12.34],
    [49, 7.38],
    [62, 7.38],
    [82, 10.54],
    [100, 10],
  ];
  move(2, poses.map(([t, y]) => `${t}%{d:path("M4 7H12L8 ${y}V14")}`).join(""));
  move(
    3,
    "21%{transform:scaleX(1.72)}51%,66%{transform:scaleX(.32)}84%{transform:none}",
    8,
    4.5,
  );
}
for (const vertical of [false, true]) {
  const { move, mask } = score(vertical ? "sliders-vertical" : "sliders", 2190);
  const along = vertical ? "Y" : "X";
  for (const i of [3, 4]) {
    const s = (i === 3 ? -1 : 1) * (vertical ? -1 : 1);
    const t = (i === 3) !== vertical ? 7 : 24;
    // Keep each rail on the same side of its knob for the entire
    // trip. A full-length rail would peek through at the far end.
    const steps = [
      [0, 0],
      [t, 0],
      [t + 17, 5.44],
      [t + 29, 4.51],
      [t + 46, 2.14],
      [t + 62, -1.07],
      [100, 0],
    ];
    move(
      i,
      steps.map(([u, q]) => `${u}%{transform:translate${along}(${q * s}px)}`).join(""),
    );
    const axis = i === 3 ? 6 : 18;
    const point = (v) => (vertical ? axis + " " + v : v + " " + axis);
    move(
      i - 2,
      steps
        .map(([u, q]) => {
          const knob = (s < 0 ? 16.5 : 7.5) + q * s;
          return `${u}%{d:path("M${point(s < 0 ? 3 : knob)}L${point(s < 0 ? knob : 21)}")}`;
        })
        .join(""),
    );
    mask(i === 3 ? "k1" : "k2", i);
  }
}
{
  const { move } = score("slideshow", 2490);
  let keys = "";
  for (let j = 0; j < 3; j++) {
    const t = 7 + j * 28;
    keys += `${t}%{transform:none;opacity:1}${t + 10}%{transform:translateX(-6px) scale(.61);opacity:0}${t + 11}%{transform:translateX(6px) scale(.61);opacity:0}${t + 23}%{transform:none;opacity:1}`;
    move(
      2 + j,
      `${t}%{transform:none}${t + 12}%,${t + 20}%{transform:scale(1.61)}${t + 28}%{transform:none}`,
      8 + 4 * j,
      21,
    );
  }
  move(1, keys, 12, 10.5);
}
