import { score } from "./score.mjs";
import line from "../data/line.json" with { type: "json" };

{
  const { move, mask } = score("package", 2440);
  // Turn the parcel. Opposing vertical edges exchange width, while
  // the three interior edges meet at a single moving vertex.
  const rim = line.package
    .split("</defs>")
    .at(-1)
    .match(/<path d="(M10.843[^"]+)"/)[1];
  const poses = [
    [0, 0],
    [19, -3.55],
    [46, 4.18],
    [61, 3.58],
    [80, -1.15],
    [100, 0],
  ];
  move(
    2,
    poses
      .map(([t, dx]) => {
        const d = rim.replace(/([.\d]+) ([.\d]+)/g, (_, x, y) => {
          if (x > 9 && x < 15) return +(+x + (y < 12 ? -dx : dx)).toFixed(3) + " " + y;
          return x + " " + +(+y + (x < 9 ? -1 : 1) * dx * 0.41).toFixed(3);
        });
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  mask(1, 2);
  move(
    1,
    poses
      .map(([t, dx]) => {
        const x = 12 + dx;
        return `${t}%{d:path("M3.183 ${7.445 - dx * 0.41}L${x} 12L20.817 ${7.445 + dx * 0.41}M${x} 12L${x} 21.124")}`;
      })
      .join(""),
  );
}
{
  const { carry, move, ink } = score("pager", 2050, { separateStrokes: true });
  carry(
    "12%,24%{transform:translateX(-.65px) rotate(-3deg)}18%,30%{transform:translateX(.65px) rotate(3deg)}37%{transform:none}",
    8,
    8,
  );
  move(3, "17%,36%{transform:scale(1.56)}27%,49%{transform:scale(.53)}");
  move(4, "48%{transform:scale(1.44)}65%{transform:scale(.61)}");
  ink(
    "M6.35 7H9.65",
    "21%{opacity:0;transform:scaleX(.05)}54%,71%{opacity:1;transform:none}86%{opacity:0;transform:scaleX(.37)}",
    6.35,
    7,
    0.81,
  );
}
{
  const { move } = score("pagoda", 2390, { separateStrokes: true });
  // Extend the storeys from the ground up without detaching the eaves.
  const poses = [
    [0, 6, 10],
    [18, 9.6, 11.81],
    [36, 7.61, 9.81],
    [56, 5.38, 10],
    [71, 6.61, 10.31],
    [84, 5.76, 10],
    [100, 6, 10],
  ];
  move(1, poses.map(([t, a]) => `${t}%{transform:translateY(${a - 6}px)}`).join(""));
  move(
    2,
    poses
      .map(
        ([t, a, b]) =>
          `${t}%{d:path("M4 ${a}Q4 ${b - 1} 2 ${b}H14Q12 ${b - 1} 12 ${a}")}`,
      )
      .join(""),
  );
  move(3, poses.map(([t, , b]) => `${t}%{d:path("M4 ${b}V14H12V${b}")}`).join(""));
  move(
    4,
    "18%{transform:scaleY(.44)}43%{transform:scaleY(1.31)}72%{transform:none}",
    8,
    14,
  );
}
{
  const { move, mask } = score("paint-bucket", 2410);
  // The handle moves with its two anchors. The new drop leaves the
  // lowered lip and stretches as it falls.
  move(
    [1, 3],
    "14%{transform:rotate(-7deg)}35%,51%{transform:translateX(1.47px) rotate(38deg) scale(.84)}73%{transform:rotate(-5deg)}",
    8.6,
    12,
  );
  mask("bucket", 3);
  move(
    2,
    "15%{transform:translateY(1.34px) scale(.68);opacity:0}34%{transform:translate(-3.33px,-6.66px) scale(.17);opacity:0}47%{transform:translate(-1.94px,-4.12px) scale(.83,.77);opacity:1}65%{transform:translate(-.17px,.66px) scale(.84,1.16)}78%{transform:translateY(.21px) scale(1.08,.88)}",
    19,
    17.5,
  );
}
{
  const { move, ink } = score("paint-roller", 2240);
  // Lift the grip into the working area and follow the roller down
  // at a slower rate. Keep the upper and lower bends on the same rod.
  const poses = [
    [0, 0, 0],
    [13, -0.86, -3.21],
    [39, 5.35, -0.2],
    [52, 5.35, -0.2],
    [72, 1.72, -1.52],
    [84, 3.97, -0.47],
    [100, 0, 0],
  ];
  move(3, poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(
    1,
    poses
      .map(([t, y, g]) => {
        const r = 2 - Math.max(0, y) * 0.23;
        const z = Math.min(12 + y * 0.77 + g * 0.41, 16 + g - r);
        return `${t}%{d:path("M18 ${5 + y}H20A2 2 0 0 1 22 ${7 + y}V${z - r}A${r} ${r} 0 0 1 ${22 - r} ${z}H${12 + r}A${r} ${r} 0 0 0 12 ${z + r}V${16 + g}")}`;
      })
      .join(""),
  );
  move(2, poses.map(([t, , g]) => `${t}%{transform:translateY(${g}px)}`).join(""));
  const frames = poses
    .map(([t, y]) => {
      const h = Math.max(0, y - 0.48);
      return `${t}%{transform:scaleY(${h / 5.67});opacity:${h ? 0.31 : 0}}`;
    })
    .join("");
  ink("M5.76 5.19H14.24", frames, 10, 2.355, 5.67);
}
{
  const { carry, ink } = score("paintbrush", 2200);
  // All brush transforms pivot on the bristle tip. The taper starts
  // and ends there, including the pause before lifting the brush.
  const poses = [
    [0, 0, 0, 0, 1],
    [18, 0.45, -2.21, -3, 0.78],
    [29, 0.45, -0.49, 1, 0.83],
    [54, 10.31, -0.49, -22, 0.74],
    [63, 10.31, -2.31, -23, 0.65],
    [84, 0.45, -2.01, -7, 0.76],
    [100, 0, 0, 0, 1],
  ];
  carry(
    poses
      .map(
        ([t, x, y, a, k]) =>
          `${t}%{transform:translate(${x}px,${y}px) rotate(${a}deg) scale(${k})}`,
      )
      .join(""),
    2.741,
    21.259,
  );
  ink(
    "M3.191 20.769h9.86",
    "0%,100%{stroke-dasharray:12}29%{opacity:0;stroke-dashoffset:9.86}33%{opacity:1}54%,66%{opacity:1;stroke-dashoffset:0}84%{opacity:0;stroke-dashoffset:-9.86}",
    3.191,
    20.769,
    2.34,
  );
}
{
  const { move } = score("palette", 2170);
  // Dab three pigments in sequence, then draw them into the mixing area.
  for (const [i, x, y] of [
    [1, 7.218, 12.418],
    [2, 9.247, 8.068],
    [3, 14.029, 7.65],
  ]) {
    const t = 9 * i;
    move(
      i,
      `${t}%{transform:none}${t + 9}%{transform:scale(1.55)}${t + 18}%{transform:scale(.72)}59%{transform:translate(${11.7 - x}px,${12.5 - y}px) scale(1.45)}74%{transform:translate(${11.7 - x}px,${12.5 - y}px) scale(.86)}91%{transform:scale(1.06)}`,
      x,
      y,
    );
  }
}
{
  const { move } = score("pancake", 1920, { separateStrokes: true });
  // Pressure from the butter compresses the stack from the top.
  const poses = [
    [0, 0],
    [14, -1.14],
    [32, 2.69],
    [47, -1.03],
    [64, 1.41],
    [79, -0.58],
    [100, 0],
  ];
  move([1, 4], poses.map(([t, y]) => `${t}%{transform:translateY(${y}px)}`).join(""));
  move(
    2,
    poses
      .map(
        ([t, y]) => `${t}%{d:path("M2 ${5 + y}V10.5C2 14.5 14 14.5 14 10.5V${5 + y}")}`,
      )
      .join(""),
  );
  move(3, poses.map(([t, y]) => `${t}%{transform:translateY(${y * 0.52}px)}`).join(""));
}
