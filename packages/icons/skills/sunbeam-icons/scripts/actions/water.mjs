import { score } from "./score.mjs";
const round = (x) => +x.toFixed(3);

{
  const { move } = score("yo-yo", 2480);
  // Fix the free end at (14,2). The cord touches the right-hand
  // tangent of the rim for each throw, including the resting frame.
  const poses = [
    [0, 7.5, 9, 1],
    [16, 9.33, 5.16, 0.67],
    [34, 6.26, 10.93, 0.81],
    [45, 6.57, 10.64, 0.82],
    [61, 9.77, 5.27, 0.68],
    [76, 7.24, 10.67, 0.84],
    [88, 7.91, 8.19, 0.96],
    [100, 7.5, 9, 1],
  ];
  move(
    [1, 2],
    poses
      .map(
        ([t, x, y, k]) =>
          `${t}%{transform:translate(${round(x - 7.5)}px,${round(y - 9)}px) scale(${k})}`,
      )
      .join(""),
    7.5,
    9,
  );
  move(
    3,
    poses
      .map(([t, x, y, k]) => {
        const dx = 14 - x,
          dy = 2 - y;
        const a = (5 * k) ** 2 / (dx * dx + dy * dy),
          b = Math.sqrt(a * (1 - a));
        return `${t}%{d:path("M${round(x + a * dx - b * dy)} ${round(y + a * dy + b * dx)}L14 2")}`;
      })
      .join(""),
  );
}
{
  const { move, carry, ink } = score("washing-machine", 2540);
  carry(
    "22%{transform:rotate(-2deg)}32%{transform:rotate(2deg)}43%{transform:rotate(-2deg)}54%{transform:rotate(2deg)}65%{transform:rotate(-1deg)}78%{transform:none}",
    12,
    22,
  );
  move(
    2,
    "18%{transform:scale(1.16)}42%{transform:scale(.89)}62%{transform:scale(1.13)}81%{transform:scale(.95)}",
    12,
    14.5,
  );
  ink(
    "M10.48 14.5A1.52 1.52 0 0 1 13.52 14.5",
    "6%{opacity:0;transform:rotate(-42deg)}19%{opacity:1;transform:rotate(91deg)}39%{transform:rotate(382deg)}58%{transform:rotate(713deg)}74%{opacity:1;transform:rotate(954deg)}91%{opacity:0;transform:rotate(1071deg)}",
    12,
    14.5,
    1.43,
  );
}
{
  const { move, dot } = score("water-cooler", 2310);
  move(1, "13%,54%{transform:scaleY(.79)}71%{transform:scaleY(1.08)}", 8, 7);
  move(3, "12%,53%{transform:scaleY(.55)}63%{transform:scaleY(1.1)}", 8, 7);
  for (const t of [15, 33, 51])
    dot(
      8,
      8.92,
      0.62,
      `${t}%{opacity:0;transform:scale(.18)}${t + 6}%{opacity:1;transform:translateY(.94px)}${t + 15}%{opacity:1;transform:translateY(2.61px)}${t + 18}%{opacity:0;transform:translateY(2.75px) scale(1.4,.43)}`,
    );
  move(4, "24%,43%,62%{transform:none}31%,50%,69%{transform:scaleX(1.41)}", 8, 12);
}
{
  const { carry, dot } = score("watering-can", 2510);
  carry(
    "17%{transform:translate(1px,-.3px) rotate(8deg) scale(.81)}38%,67%{transform:translate(1.2px,-1.5px) rotate(-51deg) scale(.72)}85%{transform:translate(.42px,-.24px) rotate(-6deg) scale(.91)}",
    8,
    8,
  );
  // Rotate the original spout (2,5) about the handle to find the drip point.
  const a = (-51 * Math.PI) / 180;
  const x = round(9.2 + 0.72 * (-6 * Math.cos(a) + 3 * Math.sin(a)));
  const y = round(6.5 + 0.72 * (-6 * Math.sin(a) - 3 * Math.cos(a)));
  for (let i = 0; i < 3; i++) {
    const t = 37 + i * 11;
    dot(
      x,
      y,
      0.62,
      `${t}%{opacity:0;transform:scale(.35)}${t + 6}%{opacity:1;transform:translate(-.82px,1.56px)}${t + 15}%{opacity:.95;transform:translate(-1.66px,4.27px)}${t + 21}%{opacity:0;transform:translate(-1.82px,6.31px) scale(.51)}`,
    );
  }
}
{
  const { carry, move } = score("watermelon", 2100, { separateStrokes: true });
  carry(
    "17%{transform:rotate(-12deg) scale(.84)}41%,58%{transform:rotate(-47deg) scale(.81)}80%{transform:rotate(6deg) scale(.92)}",
    12,
    12,
  );
  for (const i of [0, 1]) {
    const t = 26 + i * 12;
    move(
      3 + i,
      `${t}%{transform:none}${t + 14}%{transform:translate(1.82px,-1.82px) scale(.71)}${t + 28}%{transform:none}`,
    );
  }
}
{
  const { move } = score("waves", 2610);
  // Move the wave phase along the baseline. Both ends stay inside the
  // original horizontal span. Adjacent cubics share a tangent.
  for (const [i, base] of [4.75, 12, 19.25].entries()) {
    const frames = [];
    for (let j = 0; j <= 8; j++) {
      const phase = (Math.PI * j) / 4;
      const height = (n) => base - 1.5 * Math.sin((n * Math.PI) / 2 - phase);
      const slope = (n) => -0.78 * Math.cos((n * Math.PI) / 2 - phase);
      let d = `M3 ${round(height(0))}`;
      for (let n = 0; n < 8; n++) {
        const x = 3 + n * 2.25;
        d += `C${x + 0.75} ${round(height(n) + slope(n))} ${x + 1.5} ${round(height(n + 1) - slope(n + 1))} ${x + 2.25} ${round(height(n + 1))}`;
      }
      frames.push(
        `${[0, 13, 22, 30, 37, 46, 55, 69, 84][j] + i * 7}%{d:path("${d}");animation-timing-function:linear}`,
      );
    }
    move(i + 1, frames.join(""));
  }
}
{
  const { carry, move } = score("wine", 2560);
  // Hold the base down while the liquid lags behind the bowl.
  carry(
    "18%{transform:rotate(-14deg) scale(.82)}39%{transform:rotate(17deg) scale(.78)}58%{transform:rotate(-11deg) scale(.86)}78%{transform:rotate(6deg) scale(.93)}",
    12,
    22,
  );
  move(
    1,
    "13%{transform:rotate(18deg)}31%{transform:rotate(-13deg)}44%{transform:rotate(-22deg)}58%{transform:rotate(17deg)}73%{transform:rotate(-8deg)}88%{transform:rotate(3deg)}",
    12,
    6,
  );
}
{
  const { move, carry } = score("whale", 2480);
  carry(
    "17%{transform:translateY(2px) rotate(5deg) scale(.84)}39%{transform:translateY(-1px) rotate(-6deg) scale(.78)}63%{transform:translateY(-.7px) rotate(4deg) scale(.86)}83%{transform:translateY(1.43px) scale(.93)}",
    12,
    12,
  );
  move(
    1,
    "13%,24%{transform:scale(.4,.1);opacity:0}42%{transform:scale(1.18,1.21);opacity:1}56%{transform:scale(.8,.62)}71%{transform:scale(1.04,1.2)}84%{transform:scale(.87,.81)}",
    18,
    9.1,
  );
}
