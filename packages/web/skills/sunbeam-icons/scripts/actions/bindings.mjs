import { score, trace } from "./score.mjs";

// First the two halves take up slack. The pin releases, both
// hooks separate, and the pin locks again as the badge settles.
function chain(key, ms) {
  const a = score("link-" + key, ms);
  a.move(
    1,
    "13%{transform:scale(.71)}31%,43%{transform:rotate(-48deg) scale(.17);opacity:0}56%{transform:rotate(5deg) scale(1.06);opacity:1}72%{transform:scale(.83)}",
    12,
    12,
  );
  for (const s of [-1, 1]) {
    a.move(
      s === 1 ? 2 : 3,
      `14%{transform:translate(${-s * 0.81}px,${s * 0.81}px) scale(.91)}31%{transform:translate(${s * 1.93}px,${-s * 1.93}px) rotate(${s * 13}deg) scale(.83)}43%{transform:translate(${s * 1.51}px,${-s * 1.51}px) rotate(${-s * 5}deg) scale(.9)}56%{transform:translate(${-s * 0.55}px,${s * 0.55}px) scale(.93)}73%{transform:translate(${s * 0.54}px,${-s * 0.54}px)}`,
      12 + s * 3,
      12 - s * 3,
    );
  }
  return a;
}
// The same badge keeps its own gesture on a link or a message.
// Each host draws its own three leading paths and responds independently.
export function attachBadges(mount) {
  {
    const { move } = mount("bolt", 2360);
    move(
      4,
      "16%{transform:translateY(.61px) scale(.64)}31%{transform:translateY(-1.67px) skewX(-13deg) scale(1.21)}43%{transform:translateY(-.74px) scale(.77)}56%{transform:skewX(-16deg) scale(1.16)}74%{transform:translateY(-.73px) scale(.91)}",
    );
  }
  {
    const { move } = mount("code", 2450);
    for (const s of [1, -1])
      move(
        s === 1 ? 4 : 5,
        `16%{transform:translateX(${-s * 0.7}px) scale(.82)}34%{transform:translate(${s * 0.62}px,-2px) scale(1.08,1.4)}52%{transform:translateY(.26px) scale(.92)}69%{transform:translate(${s * 0.45}px,-.61px) scale(1.09)}`,
      );
  }
  {
    const { move } = mount("cog", 2600);
    move(
      [4, 5, 6, 7, 8, 9, 10],
      "15%{transform:rotate(-23deg) scale(.81)}36%{transform:translate(-.45px,-.91px) rotate(98deg) scale(1.11)}59%{transform:rotate(221deg) scale(.84)}78%{transform:rotate(310deg)}90%{transform:rotate(295deg)}100%{transform:rotate(300deg)}",
      19,
      19,
    );
  }
  {
    const { move } = mount("dollar", 2500);
    trace(move, 4, 17, 41);
    move(
      [5, 6],
      "13%,45%{opacity:0;transform:scaleY(.47)}62%{opacity:1;transform:scaleY(1.15)}78%{transform:scaleY(.91)}",
      19,
      18,
    );
  }
  for (const key of ["down", "up", "share"]) {
    const { move } = mount(key, 2410);
    const [x, y, u, v, k] = {
      down: [19, 22, 0, 1, 6],
      up: [19, 16, 0, -1, 6],
      share: [21, 17, 1, -1, 5],
    }[key];
    const stages = [
      [0, 0, 0],
      [16, u ? -0.42 : -1.32, u ? 0.52 : -0.41],
      [32, u ? 1.28 : 0.65, u ? 0.53 : -0.69],
      [46, u ? 1.06 : 0.58, 2.5],
      [58, -0.61, 0.54],
      [73, 0.13, -0.21],
      [100, 0, 0],
    ];
    move(
      4,
      stages
        .map(
          ([t, h, b]) =>
            `${t}%{d:path("M${x + u * (b - k)} ${y + v * (b - k)}L${x + u * h} ${y + v * h}")}`,
        )
        .join(""),
    );
    move(
      5,
      stages
        .map(([t, h]) => `${t}%{transform:translate(${u * h}px,${v * h}px)}`)
        .join(""),
    );
  }
  {
    const { move } = mount("exclamation", 2320);
    move(
      4,
      "16%{transform:scaleY(.74)}32%{transform:translateY(-1.7px) scaleY(1.44)}51%{transform:translateY(.73px) scaleY(.67)}67%{transform:translateY(-.47px) scaleY(1.16)}",
    );
    move(
      5,
      "14%{transform:scale(.68)}35%{transform:translateY(-1.45px)}54%{transform:scale(1.47,.83)}73%{transform:translateY(-.51px)}",
    );
  }
  {
    const { move } = mount("heart", 2610);
    move(
      4,
      "16%{transform:scale(.7)}32%{transform:translateY(-.9px) scale(1.16)}45%{transform:scale(.82)}57%{transform:translateY(-.33px) scale(1.08)}72%{transform:scale(.91)}",
    );
  }
  {
    const { move } = mount("minus", 2360);
    move(
      4,
      "14%{transform:translateX(1.2px) scaleX(.53)}35%{transform:translate(-1.13px,-1.66px) scaleX(1.42)}52%{transform:translateY(.67px) scaleX(.67)}72%{transform:translateY(-.47px) scaleX(1.13)}",
    );
  }
  {
    const { move } = mount("pause", 2520);
    for (const i of [0, 1]) {
      const t = 7 + i * 13;
      move(
        4 + i,
        `${t}%{transform:none}${t + 13}%{transform:translateY(-.7px) scaleY(.53)}${t + 28}%{transform:translateY(-1.54px) scaleY(1.39)}${t + 44}%{transform:scaleY(.76)}${t + 57}%{transform:translateY(-.6px) scaleY(1.09)}`,
      );
    }
  }
  {
    const { move } = mount("pin", 2420);
    move(
      [4, 5],
      "16%{transform:scale(1.1,.73)}34%{transform:translate(-1.23px,-3.04px) rotate(-8deg) scale(.91)}51%{transform:scale(1.11,.71)}68%{transform:translate(-.36px,-1.34px) scale(.96)}82%{transform:scale(1.05,.9)}",
      19,
      22,
    );
  }
  {
    const { move } = mount("question", 2520);
    trace(move, 5, 16, 41, true);
    move(
      4,
      "13%,43%{opacity:0;transform:translateY(-2.31px)}58%{opacity:1;transform:scale(1.4,.84)}75%{transform:translateY(-.61px)}",
    );
  }
  {
    const { move } = mount("search", 2660);
    move(
      [4, 5],
      "13%{transform:translate(1.15px,-1px) rotate(28deg) scale(.83)}27%{transform:translate(-1.71px,.53px) rotate(69deg) scale(.78)}42%{transform:translate(-1.07px,-2.13px) rotate(-26deg) scale(.96)}56%{transform:translate(1.32px,-1px) rotate(28deg) scale(.88)}72%{transform:translate(-1.62px,.1px) rotate(57deg) scale(.86)}84%{transform:translate(-.62px,-.8px) rotate(-5deg)}",
      18,
      18,
    );
  }
  {
    const { move } = mount("star", 2630);
    move(
      4,
      "14%{transform:rotate(-21deg) scale(.72)}33%{transform:translateY(-.87px) rotate(116deg) scale(1.13)}49%{transform:rotate(242deg) scale(.76)}69%{transform:translateY(-.4px) rotate(377deg) scale(1.06)}83%{transform:rotate(352deg)}100%{transform:rotate(360deg)}",
      18,
      18.5,
    );
  }
}
attachBadges(chain);
