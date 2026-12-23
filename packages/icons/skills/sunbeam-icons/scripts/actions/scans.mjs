import { score, trace } from "./score.mjs";

// The traveling aperture and its knockouts share a single cue. Read at a
// constant velocity across the subject. Let each subject react independently.
for (const name of ["barcode", "eye", "face", "fingerprint", "qr", "text", "user"]) {
  const { move, reveal } = score("scan-" + name, name === "fingerprint" ? 2330 : 2040, {
    separateStrokes: name === "qr" || name === "barcode",
  });
  reveal(
    "beam",
    "6%{opacity:0;transform:translateY(-5.77px) scaleX(.42)}15%{opacity:1;transform:translateY(-5.35px) scaleX(.61);animation-timing-function:linear}62%{opacity:1;transform:translateY(5.35px) scaleX(.61)}71%,100%{opacity:0;transform:translateY(5.77px) scaleX(.38)}",
    12,
    12,
  );
  if (name === "barcode")
    for (let i = 1; i <= 3; i++) {
      const t = 45 + 5 * i;
      move(
        i,
        `${t}%{transform:none}${t + 10}%{transform:scaleY(.48)}${t + 23}%{transform:none}`,
        2 + 5 * i,
        12,
      );
    }
  if (name === "eye") {
    move(
      1,
      "61%{transform:none}72%{transform:scaleY(.09)}81%{transform:scaleY(1.07)}",
      12,
      12,
    );
    move(
      2,
      "16%{transform:translateX(-2.61px)}55%{transform:translateX(2.43px)}72%{transform:scaleY(.08)}81%{transform:none}",
      12,
      12,
    );
  }
  if (name === "face") {
    move(1, "48%{transform:none}59%{transform:scaleY(.08)}68%{transform:none}", 12, 9.25);
    move(2, "46%{transform:scale(.58,.22)}71%{transform:scale(1.21,1.38)}", 12, 14.36);
  }
  if (name === "fingerprint") {
    trace(move, 1, 18, 55);
    trace(move, 2, 40, 30);
  }
  if (name === "qr")
    for (const [i, x, y, t] of [
      [1, 8.5, 8.5, 26],
      [2, 15.5, 8.5, 31],
      [3, 8.5, 15.5, 52],
      [4, 16, 16, 58],
    ])
      move(
        i,
        `${t - 9}%{transform:none}${t}%{transform:scale(.21)}${t + 13}%{transform:scale(1.13)}${t + 24}%{transform:none}`,
        x,
        y,
      );
  if (name === "text")
    for (let i = 1; i <= 3; i++) {
      const t = i * 18 + 3;
      move(
        i,
        `${t - 12}%{transform:none}${t}%{transform:scaleX(.03)}${t + 22}%{transform:none}`,
        7,
        2 + 5 * i,
      );
    }
  if (name === "user") {
    move(
      1,
      "21%{transform:scale(.65)}39%{transform:translateY(1.5px)}56%{transform:none}",
      12,
      8.25,
    );
    move(2, "42%{transform:scaleX(.57)}69%{transform:scale(1.24,1.17)}", 12, 16.34);
  }
}
{
  const { move } = score("scan-line", 1870);
  move(
    1,
    "15%{transform:translateY(-6.85px) scaleX(.69)}33%{transform:translateY(-2.19px) scaleX(1.54)}57%{transform:translateY(6.85px) scaleX(.74)}83%{transform:translateY(-.91px) scaleX(1.22)}",
    12,
    12,
  );
}
{
  const { move } = score("scan-search", 2330);
  move(
    [1, 2],
    "15%{transform:translate(-2.17px,1px) rotate(25deg)}32%{transform:translate(.6px,-2.9px) rotate(-11deg)}49%{transform:translate(2.68px,.24px) rotate(17deg) scale(.88)}66%{transform:translate(-.88px,2.42px) rotate(-25deg) scale(.89)}83%{transform:translate(-1.54px,-.85px) rotate(9deg)}",
    11,
    11,
  );
}
{
  const { move, reveal } = score("scanner", 2220);
  move(
    3,
    "12%{transform:rotate(-6deg) scale(.97)}27%,68%{transform:rotate(19deg) scale(.93)}86%{transform:rotate(-3deg) scale(.98)}",
    4.5,
    10,
  );
  move(
    1,
    "25%{transform:scaleX(.09);opacity:0}35%{transform:scaleX(.09);opacity:1}67%{transform:none}",
    6,
    15,
  );
  reveal(
    "lamp",
    "24%{opacity:0;transform:translateX(-6px)}32%{opacity:1;transform:translateX(-6px)}67%{opacity:1;transform:translateX(6px)}75%,100%{opacity:0;transform:translateX(6px)}",
  );
}
{
  const { move, mask } = score("scale", 2440);
  // Keep both pans level under the two ends of the beam. The fulcrum
  // stays fixed even as the hanging weight changes sides.
  const beats = [
    [0, 0],
    [17, 2.17],
    [39, -2.12],
    [56, 1.24],
    [73, -0.58],
    [87, 0.23],
    [100, 0],
  ];
  move(4, beats.map(([t, y]) => `${t}%{d:path("M5 ${4 - y}L19 ${4 + y}")}`).join(""));
  mask("beam", 4);
  for (let i = 1; i <= 2; i++)
    move(
      i,
      beats
        .map(([t, y]) => `${t}%{transform:translateY(${i === 1 ? -y : y}px)}`)
        .join(""),
    );
}
{
  const { move, mask } = score("scissors", 2100);
  // Use the true intersection of the two blades as the pin. Stop short
  // of letting the finger rings overlap at maximum closure.
  for (const s of [-1, 1])
    move(
      s === 1 ? [3, 4] : [1, 2],
      [
        [0, 0],
        [15, -5],
        [31, 15],
        [48, -4],
        [61, 15],
        [78, -3],
        [100, 0],
      ]
        .map(([t, a]) => `${t}%{transform:rotate(${s * a}deg)}`)
        .join(""),
      12,
      9.256,
    );
  mask("blade2", 4);
}
{
  const { move, reveal } = score("school", 2330);
  move(
    1,
    "14%{transform:scale(1.75)}29%{transform:none}64%{transform:scale(1.39)}78%{transform:none}",
    12,
    9.5,
  );
  reveal("inside", "18%,82%{opacity:0}32%,65%{opacity:.73}");
  reveal(
    "swing",
    "16%,84%{transform:scaleX(1);opacity:0}24%,75%{transform:scaleX(.86);opacity:1}42%,59%{transform:scaleX(.1);opacity:1}",
    10,
    21,
  );
}
{
  const { move } = score("school-bell", 2190);
  move(
    3,
    "14%{transform:rotate(19deg) scale(.81)}34%{transform:rotate(-19deg) scale(.81)}52%{transform:rotate(15deg) scale(.82)}68%{transform:rotate(-11deg) scale(.86)}81%{transform:rotate(6deg) scale(.9)}",
    12,
    5,
  );
  move(
    2,
    "19%{transform:rotate(24deg)}39%{transform:rotate(-24deg)}57%{transform:rotate(19deg)}73%{transform:rotate(-13deg)}86%{transform:rotate(8deg)}",
    12,
    5,
  );
}
{
  const { move, carry, ink } = score("school-bus", 2360, { separateStrokes: true });
  carry(
    "16%{transform:translateY(-1.46px) scale(.68)}47%{transform:translateY(.62px) scale(.95)}57%{transform:translateY(-.6px) scale(.97)}74%{transform:none}",
    8,
    8,
  );
  move([7, 8], "28%,61%{transform:scale(1.86)}44%,78%{transform:none}");
  for (const x of [1.25, 14.75])
    ink(
      `M${x} 9v4.5`,
      "7%{opacity:0;transform:translateY(-4px)}22%{opacity:1;transform:translateY(-2px)}41%{opacity:0;transform:translateY(1.15px)}",
      x,
      10,
      0.81,
    );
}
{
  const { carry, ink } = score("scooter", 2440);
  carry(
    "16%{transform:translateX(-3.67px) scale(.62)}35%{transform:translate(-1.75px,-2px) rotate(-19deg) scale(.61)}49%{transform:translate(1.2px,-3px) rotate(3deg) scale(.63)}64%{transform:translate(3.45px,.73px) scale(.64)}76%{transform:translate(3px,0) scale(.7)}",
    12,
    12,
  );
  ink(
    "M8 20H16",
    "5%{opacity:0;transform:translateX(5px)}33%{opacity:1;transform:none}67%{opacity:0;transform:translateX(-5px)}",
    12,
    20,
    1.64,
  );
}
