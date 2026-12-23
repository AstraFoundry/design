import { score } from "./score.mjs";
{
  const { move } = score("code-asterisk", 2300);
  for (const s of [-1, 1])
    move(
      s === -1 ? 1 : 8,
      `16%{transform:translateX(${-s * 1.17}px)}34%,61%{transform:translateX(${s * 1.16}px)}79%{transform:none}`,
    );
  move(
    [2, 3, 4, 5, 6, 7],
    "16%{transform:rotate(-20deg) scale(.61)}42%{transform:rotate(139deg) scale(1.44)}62%{transform:rotate(315deg) scale(1.27)}78%{transform:rotate(368deg) scale(.86)}100%{transform:rotate(360deg)}",
    12,
    11.875,
  );
}
{
  const { move, ink } = score("code-circle", 2280);
  for (const s of [-1, 1])
    move(
      s < 0 ? 1 : 2,
      `14%{transform:translateX(${-s * 0.82}px) scaleY(.81)}34%,63%{transform:translateX(${s * 1.81}px) scaleY(1.61)}78%{transform:translateX(${-s * 0.37}px)}`,
      12,
      12,
    );
  ink(
    "M13 8.81L11 15.19",
    "23%{opacity:0;transform:scale(.21)}41%,61%{opacity:1;transform:none}73%{opacity:0;transform:scale(.31)}",
    12,
    12,
    1.68,
  );
}
{
  const { move } = score("code-dots", 2310);
  for (let j = 0; j < 3; j++) {
    const t = 6 + j * 11;
    move(
      3 - j,
      `${t}%{transform:none}${t + 12}%{transform:translateY(-3.43px) scale(1.49)}${t + 23}%{transform:none}${t + 34}%{transform:translateY(2.23px) scale(1.23)}${t + 43}%{transform:none}${t + 52}%{transform:translateY(-1.29px)}${t + 64}%{transform:none}`,
      9 + j * 3,
      12,
    );
  }
}
{
  const { move } = score("code-minus", 2120);
  move(
    1,
    "12%{transform:scaleX(1.48)}29%,57%{transform:scaleX(.16);opacity:0}76%{transform:scaleX(1.21)}",
    12,
    12,
  );
  for (const s of [-1, 1])
    move(
      s < 0 ? 2 : 3,
      `13%{transform:none}32%,55%{transform:translateX(${-s * 4.4}px) scaleY(.74)}74%{transform:translateX(${s * 1}px) scaleY(1.06)}`,
      12,
      12,
    );
}
{
  const { move, ink } = score("code-variable", 2500);
  move(
    1,
    "12%{transform:scaleX(.71)}36%,62%{transform:scale(1.21,1.33)}83%{transform:none}",
    12,
    12,
  );
  for (let j = 0; j < 3; j++) {
    const t = 16 + j * 10;
    ink(
      `M${7 + 4 * j} 12h2`,
      `${t}%{opacity:0;transform:scaleX(.1)}${t + 8}%,${77 - j * 6}%{opacity:1;transform:none}${85 - j * 6}%{opacity:0;transform:scaleX(.12)}`,
      7 + 4 * j,
      12,
      1.7,
    );
  }
  ink(
    "M0 10V14",
    "9%{opacity:0;transform:translateX(7px)}16%{opacity:1;transform:translateX(7px)}26%{transform:translateX(11px)}36%{transform:translateX(15px)}46%,58%{transform:translateX(19px);opacity:1}64%{opacity:0;transform:translateX(19px)}",
    0,
    12,
    1.4,
  );
}
{
  const { move, ink } = score("codeblock", 2430);
  move(1, "14%{transform:translateX(-1px)}36%,64%{transform:translateX(.88px)}");
  move(2, "14%{transform:translateX(1px)}36%,64%{transform:translateX(-.88px)}");
  move(
    3,
    "12%{transform:rotate(-24deg)}28%{transform:rotate(22deg)}46%{transform:none}",
    8.5,
    6,
  );
  for (const [j, d] of ["M8 12H16", "M8 16H13"].entries()) {
    const t = 19 + j * 18;
    ink(
      d,
      `${t}%{opacity:0;transform:scaleX(.08)}${t + 5}%{opacity:1}${t + 17}%,${t + 41}%{opacity:1;transform:none}${t + 53}%{opacity:0;transform:scaleX(.11)}`,
      8,
      12,
      1.59,
    );
  }
}
