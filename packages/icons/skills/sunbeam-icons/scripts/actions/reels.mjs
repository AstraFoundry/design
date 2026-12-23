import { family } from "./badges.mjs";
import { paper } from "./paperwork.mjs";
import { variants } from "./records.mjs";
import { score } from "./score.mjs";

family("file-text", "x");
family("file", "up x");
{
  const { move } = score("file-user", 2560);
  // Tilt the head for a portrait and settle the shoulders a beat later.
  move(
    1,
    "14%{transform:translate(-1.34px,.61px) scale(.79)}32%{transform:translate(1.86px,-.99px) scale(1.04)}49%{transform:translate(.59px,.61px) scale(.89)}71%{transform:translate(-1.16px,-.78px)}",
  );
  move(
    2,
    "18%{transform:translateX(-.71px) scale(.87,.68)}36%{transform:translateX(.97px) scale(1.13,1.1)}55%{transform:translateX(.28px) scale(.96,.76)}76%{transform:translateX(-.66px)}",
    12,
    18,
  );
}
{
  // The two halves of the play triangle open into parallel pause bars.
  // Keep them inside one painted layer as they meet along their seam.
  const bars = (x, y, u, v, a, b) => [
    `M5.27 4.55L${x} ${y}V${13.36 - y}L5.27 8.81Z`,
    `M${u} ${v}L${a} ${b}V${13.36 - b}L${u} ${13.36 - v}Z`,
  ];
  const poses = [
    [0, 7.34, 5.56, 7.34, 5.56, 9.65, 6.68],
    [14, 7.88, 5.84, 7.88, 5.84, 9.65, 6.68],
    [32, 6.12, 4.55, 8.74, 4.55, 9.59, 4.55],
    [43, 6.37, 4.55, 8.45, 4.55, 9.55, 4.55],
    [58, 6.26, 4.55, 8.61, 4.55, 9.6, 4.55],
    [77, 7.52, 5.64, 7.52, 5.64, 9.92, 6.68],
    [100, 7.34, 5.56, 7.34, 5.56, 9.65, 6.68],
  ];
  const { move } = family("file-video", variants, {
    drawing:
      paper +
      '<g fill="currentColor" stroke-width=".51">' +
      bars(...poses[0].slice(1))
        .map((d) => `<path d="${d}"/>`)
        .join("") +
      "</g>",
  });
  for (const i of [0, 1])
    move(i + 2, poses.map(([t, ...p]) => `${t}%{d:path("${bars(...p)[i]}")}`).join(""));
}
{
  const { move, carry } = score("file-warning", 2420);
  carry(
    "12%{transform:none}24%{transform:rotate(-6deg)}32%{transform:rotate(5deg)}40%{transform:rotate(-3deg)}48%{transform:none}61%{transform:rotate(3deg)}71%{transform:rotate(-2deg)}80%{transform:none}",
    12,
    12,
  );
  move(
    1,
    "12%{transform:translateY(.46px) scaleY(.69)}29%{transform:translateY(-1.67px) scaleY(1.09)}44%{transform:translateY(.61px) scaleY(.58)}61%{transform:translateY(-1.18px) scaleY(1.02)}78%{transform:scaleY(.78)}",
  );
  move(
    2,
    "15%{transform:scale(.63)}32%{transform:scale(1.18)}46%{transform:translateY(.8px) scale(.61)}65%{transform:scale(1.13)}80%{transform:scale(.82)}",
  );
}
{
  const { move } = family(
    "files",
    "alert check clock down lock minus plus right search sparkle star sync up x",
    {
      drawing:
        '<path d="M1.57 10.96V4.06Q1.57 1.62 4.01 1.62H10.11"/><path d="M7.22 14.06H6.59Q4.46 14.06 4.46 11.93V6.74Q4.46 4.61 6.59 4.61H11.49Q13.62 4.61 13.62 6.74V7.26"/><path d="M7.04 7.01H10.31"/>',
    },
  );
  move(
    1,
    "15%{transform:translate(.64px,.69px)}34%{transform:translate(-.51px,-.46px)}51%{transform:translate(.55px,.41px)}70%{transform:translate(-.41px,-.49px)}",
  );
  move(
    [2, 3],
    "15%{transform:translate(.69px,.66px)}34%{transform:translate(-1.39px,-1.35px)}51%{transform:translate(.65px,.5px)}70%{transform:translate(-1.02px,-1.13px)}",
  );
}

{
  // Pull the top drawer down while compressing the lower one. The
  // crease and both handles share the same drawer heights.
  const { move } = family("filing-cabinet", "check lock plus search", {
    drawing:
      '<path d="M7.24 14.13H4.38Q2.06 14.13 2.06 11.81V4.19Q2.06 1.87 4.38 1.87H10.48Q12.8 1.87 12.8 4.19V7.34"/><path d="M2.06 7.17H12.8"/><path d="M6.02 4.52H8.84"/><path d="M4.21 10.65H6.83"/>',
  });
  const pulls = [
    [0, 7.17],
    [16, 5.92],
    [32, 7.34],
    [49, 5.56],
    [67, 6.93],
    [81, 6.46],
    [100, 7.17],
  ];
  for (const [i, k] of [
    [2, 1],
    [3, 0.5],
    [4, 0.5],
  ])
    move(
      i,
      pulls.map(([t, y]) => `${t}%{transform:translateY(${k * (y - 7.17)}px)}`).join(""),
    );
}
{
  // The perforations travel two pitches down the reel. Fade only the
  // entering and leaving bars, while the middle pair stays visible.
  const pitch = 2.97;
  const edge =
    '<path d="M7.27 13.94H3.81Q1.73 13.94 1.73 11.86V4.14Q1.73 2.06 3.81 2.06H12.19Q14.27 2.06 14.27 4.14V7.23M5.02 2.06V13.94M10.98 2.06V7.23"/>';
  const { move, ink } = family("film", "check clock down", {
    drawing:
      edge +
      '<path d="M1.73 5.03H5.02"/><path d="M1.73 8H5.02"/><path d="M1.73 10.97H5.02"/><path d="M10.98 5.03H14.27"/><path d="M5.02 5.78H10.98"/>',
  });
  const advance = [
    [0, 0],
    [12, 0.09],
    [28, 0.94],
    [39, 1],
    [50, 1.11],
    [68, 1.87],
    [81, 2],
    [100, 2],
  ];
  function roll(y, right = false) {
    return advance
      .map(([t, dy]) => {
        const center = y + dy * pitch;
        const end = right ? 7.2 : 13.94;
        const alpha = Math.max(
          0,
          Math.min(1, (center - 2.3) / 1.98, (end - center) / 1.61),
        );
        return `${t}%{transform:translateY(${dy * pitch}px);opacity:${+alpha.toFixed(3)}}`;
      })
      .join("");
  }
  for (const [i, y] of [
    [2, 5.03],
    [3, 8],
    [4, 10.97],
    [5, 5.03],
  ])
    move(i, roll(y, i === 5));
  for (const y of [2.06, -0.91]) {
    ink(`M1.73 ${y}H5.02`, roll(y));
    ink(`M10.98 ${y}H14.27`, roll(y, true));
  }
  move(
    6,
    "14%{transform:translateY(.49px)}31%{transform:translateY(1.23px)}43%{transform:translateY(1.35px);opacity:0}45%{transform:translateY(-2.05px);opacity:0}55%{transform:translateY(-1.61px);opacity:1}76%{transform:translateY(.16px)}",
  );
}
