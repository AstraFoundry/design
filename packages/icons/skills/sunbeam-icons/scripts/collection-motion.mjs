import { cues } from "./actions/index.mjs";
import imported from "./data/tracks.json" with { type: "json" };

// A track moves a named component in its local SVG space. Nothing here
// transforms the host SVG. Shared timing belongs to an action, not a section.
const tracks = {};
function track(name, ms, keys, origin = "center", draw = false) {
  tracks[name] = { ms, keys, origin, draw };
}
function turn(name, angle, ms, origin = "center") {
  track(
    name,
    ms,
    `0%{transform:rotate(0deg)}100%{transform:rotate(${angle}deg)}`,
    origin,
  );
}
function wind(name, angle, origin = "center", ms = 760) {
  track(
    name,
    ms,
    `19%{transform:rotate(${-angle * 0.2}deg)}48%,64%{transform:rotate(${angle}deg)}85%{transform:rotate(${-angle * 0.08}deg)}`,
    origin,
  );
}
function shift(name, x, y, ms = 670) {
  track(
    name,
    ms,
    `20%{transform:translate(${-x * 0.15}px,${-y * 0.15}px)}52%,65%{transform:translate(${x}px,${y}px)}`,
  );
}
function stroke(name, ms = 560, reverse = false) {
  track(
    name,
    ms,
    `0%{opacity:0;stroke-dashoffset:${reverse ? -1.25 : 1.25}}6%{opacity:1}90%,100%{opacity:1;stroke-dashoffset:0}`,
    "center",
    true,
  );
}
stroke("write");
stroke("reverse", 540, true);
stroke("trace", 860);
stroke("sign", 710);
track(
  "transmit",
  920,
  "0%{stroke-dashoffset:1.2;opacity:0}7%{opacity:1}52%,100%{stroke-dashoffset:0}",
  "center",
  true,
);
track(
  "spark",
  730,
  "0%{transform:scale(.15) rotate(-60deg);opacity:0}56%{transform:scale(1.05) rotate(15deg);opacity:1}78%{transform:rotate(-7deg)}",
);
track("flash", 610, "10%,50%{opacity:.06}30%,72%{opacity:1}");
track("blink", 750, "22%,66%{transform:scaleY(1)}32%,38%{transform:scaleY(.08)}");
track(
  "pupil",
  1080,
  "16%,30%{transform:translateX(-2.75px)}52%,65%{transform:translateX(2.75px)}80%{transform:translateX(0)}90%{transform:scaleY(.08)}",
  "12px 12px",
);
track(
  "eyelids",
  1080,
  "78%,100%{transform:scaleY(1)}90%{transform:scaleY(.1)}",
  "12px 12px",
);
track("smile", 730, "25%{transform:scale(.74,.5)}62%{transform:scale(1.16,1.35)}");
track("talk", 870, "18%,55%,84%{transform:scaleY(.42)}34%,70%{transform:scaleY(1.34)}");
track("pulse", 850, "17%,57%{transform:scale(1.1)}33%,71%{transform:scale(.91)}");
track(
  "charge",
  490,
  "0%,20%{opacity:.05;transform:scaleY(.12)}80%,100%{opacity:1;transform:scaleY(1)}",
  "bottom",
);
track("signal", 520, "0%,26%{opacity:.08}88%,100%{opacity:1}");
track(
  "traffic",
  600,
  "0%,100%{fill:transparent;opacity:.4}20%,72%{fill:currentColor;opacity:1}",
);
track(
  "grow",
  800,
  "0%{transform:scaleY(.08);opacity:.15}65%{transform:scaleY(1.04);opacity:1}",
  "bottom",
);
track(
  "extend",
  580,
  "0%{transform:scaleX(.08);opacity:.1}85%,100%{transform:scaleX(1);opacity:1}",
  "left",
);
track("contract", 660, "45%,62%{transform:scaleX(.42)}", "left");
track("compress", 680, "46%,63%{transform:scaleY(.46)}", "bottom");
track("wave", 830, "18%,58%{transform:scaleY(.28)}38%,76%{transform:scaleY(1.05)}");
track(
  "stamp",
  570,
  "0%{transform:translateY(-2px) scale(1.15);opacity:0}35%{transform:translateY(.3px) scaleY(.8);opacity:1}58%{transform:translateY(-.35px)}",
);
track(
  "drop",
  790,
  "0%{opacity:0;transform:translateY(-2px)}30%{opacity:1}65%{opacity:.05;transform:translateY(1.8px)}66%{opacity:0;transform:translateY(-2px)}",
);
track(
  "steam",
  1000,
  "35%{opacity:.1;transform:translate(.45px,-1.5px) scaleX(.7)}43%{opacity:0;transform:translateY(1.4px)}78%{opacity:1}",
);
track(
  "flame",
  830,
  "20%,65%{transform:scale(.87,1.11) skewX(-5deg)}42%,84%{transform:scale(1.07,.8) skewX(4deg)}",
  "bottom",
);
track(
  "tide",
  1030,
  "25%{transform:translate(-.7px,.8px)}65%{transform:translate(.7px,-.8px)}",
);
track(
  "ripples",
  820,
  "0%{transform:scale(.32);opacity:0}56%{transform:scale(1);opacity:1}78%{opacity:.3}",
);
track(
  "shoot",
  860,
  "28%{transform:translate(-.8px,.8px)}56%{transform:translate(2.4px,-2.4px) scale(.73);opacity:0}57%{transform:translate(-2.4px,2.4px) scale(.73);opacity:0}90%{opacity:1}",
);
track(
  "takeoff",
  930,
  "23%{transform:translate(-.6px,.65px) rotate(4deg)}52%{transform:translate(2px,-3px) rotate(-10deg) scale(.73);opacity:0}53%{transform:translate(-2px,2px) rotate(-9deg) scale(.73);opacity:0}88%{opacity:1}",
);
track(
  "drive",
  1640,
  "18%{transform:translateX(-1.25px) scale(.79)}46%{transform:translate(1.44px,-.57px) scale(.77)}62%{transform:translateX(1.55px) scale(.76)}83%{transform:translateX(-.36px) scale(.95)}",
);
track(
  "toss",
  1020,
  "0%,100%{transform:translateY(0) rotate(0)}48%{transform:translateY(-.85px) rotate(180deg) scale(.83)}99.99%{transform:rotate(360deg)}",
);
track("flip", 880, "25%,75%{transform:scaleX(.15)}50%{transform:scaleX(-1)}");
track(
  "unfold",
  760,
  "0%{transform:scaleX(.02);opacity:.1}68%{transform:scaleX(1.02);opacity:1}",
  "left",
);
track(
  "page",
  1080,
  "22%{transform:skewY(-5deg) scaleX(.6)}40%,52%{transform:skewY(-6deg) scaleX(.04)}78%{transform:scaleX(1)}",
  "left",
);
track(
  "fold",
  880,
  "22%{transform:skewY(7deg) scaleX(.7)}55%{transform:scaleX(.1)}",
  "right",
);
track("flap", 1080, "34%,62%{transform:scaleY(-.68)}85%{transform:scaleY(1.04)}", "top");
track(
  "shutter",
  780,
  "22%,86%{transform:scale(1)}36%,47%{transform:scale(.15);opacity:.25}65%{transform:scale(1.15)}",
);
track("focus", 810, "25%,57%{transform:scale(.78)}72%{transform:scale(1.04)}");
track(
  "orbit",
  1140,
  "0%,100%{transform:translate(0,0)}16%,66%{transform:translate(.64px,-.94px)}33%,83%{transform:translate(-.64px,-.94px)}50%{transform:translate(0,0)}",
);
track(
  "turn-key",
  1170,
  "18%{transform:translate(.65px,-.65px)}47%,65%{transform:translate(.65px,-.65px) rotate(-45deg) scaleY(.46) rotate(45deg)}86%{transform:translate(.45px,-.45px)}",
  "12px 12px",
);
track(
  "turn-flat-key",
  1000,
  "22%{transform:translateX(.6px)}49%,63%{transform:translateX(.6px) scaleY(.45)}",
  "12px 12px",
);
track(
  "twist",
  860,
  "26%{transform:rotate(-11deg) scale(.95)}53%,66%{transform:rotate(24deg) scale(.88)}",
);
track(
  "shackle",
  870,
  "25%,51%{transform:translateY(-.68px)}69%{transform:translateY(.06px)}",
  "bottom",
);
track("keyhole", 750, "22%,60%{transform:rotate(90deg)}");
track(
  "siren",
  840,
  "15%,50%,85%{opacity:.1;transform:rotate(6deg)}30%,70%{opacity:1;transform:rotate(-6deg)}",
);
track(
  "ring",
  860,
  "12%,36%,60%{transform:rotate(-10deg)}24%,48%,72%{transform:rotate(10deg)}87%{transform:rotate(-4deg)}",
);
track(
  "sound",
  840,
  "0%,42%,82%{opacity:.12;transform:scale(.85)}22%,62%{opacity:1;transform:scale(1.04)}",
);
track(
  "type",
  550,
  "0%,33%{opacity:.15;transform:translateY(-1.5px)}65%{opacity:1;transform:translateY(.3px)}",
);
track(
  "strike",
  550,
  "24%{transform:translateY(-.6px)}46%{transform:translateY(.8px) scaleY(.85)}",
);
track(
  "dribble",
  890,
  "10%,59%{transform:scale(1.07,.86)}35%,81%{transform:translateY(-1px) scale(.95,1.02)}",
  "bottom",
);
track(
  "pin",
  905,
  "0%{transform:translateY(-2px);opacity:.25}32%,70%{transform:scale(1.12,.85)}50%{transform:translateY(-.9px)}",
  "bottom",
);
track(
  "seesaw",
  1140,
  "26%{transform:rotate(54deg) scale(.87)}62%{transform:rotate(-2deg)}82%{transform:rotate(10deg)}",
  "8px 8px",
);
track(
  "sweep",
  930,
  "0%{opacity:.08;clip-path:inset(0 100% 0 0)}75%,100%{opacity:1;clip-path:inset(0)}",
);
track("scan", 1120, "0%,100%{clip-path:inset(0)}43%,54%{clip-path:inset(0 0 100% 0)}");
track(
  "feed",
  910,
  "0%{transform:scaleY(.08);opacity:.1}70%{transform:scaleY(1);opacity:1}",
  "top",
);
track(
  "pendulum",
  1180,
  "20%{transform:rotate(8deg)}51%{transform:rotate(-7deg)}78%{transform:rotate(4deg)}",
  "top",
);
track(
  "brush",
  810,
  "25%{transform:translate(-.6px,.45px) rotate(-6deg)}50%{transform:translate(.6px,-.35px) rotate(7deg)}75%{transform:translate(-.45px,.3px) rotate(-4deg)}",
);
track(
  "slice",
  840,
  "18%,56%{transform:translate(-.7px,.5px) rotate(-6deg)}36%,75%{transform:translate(.7px,-.6px) rotate(7deg)}",
);
track(
  "stir",
  950,
  "25%,75%{transform:rotate(-11deg) translateX(-.65px)}50%{transform:rotate(11deg) translateX(.65px)}",
  "top",
);
track(
  "walk",
  910,
  "20%,70%{transform:rotate(-13deg)}45%,90%{transform:rotate(13deg)}",
  "top",
);
track("strum", 795, "20%,50%,80%{transform:skewX(-5deg)}35%,65%{transform:skewX(5deg)}");
track(
  "swim",
  1150,
  "22%{transform:skewY(-6deg) translateY(-.6px)}55%{transform:skewY(6deg) translateY(.7px)}78%{transform:skewY(-4deg)}",
);
track(
  "sway",
  1110,
  "22%{transform:skewX(5deg)}58%{transform:skewX(-6deg)}84%{transform:skewX(3deg)}",
  "bottom",
);
track(
  "squash",
  840,
  "25%{transform:scale(1.1,.74)}54%{transform:scale(.9,1.06)}77%{transform:scale(1.03,.95)}",
  "bottom",
);
track("toggle", 760, "36%,70%{transform:scaleX(-1)}");
track("zoom", 900, "40%,65%{transform:scale(1.13)}");
track(
  "glint",
  810,
  "0%{opacity:.1;transform:scale(.36)}38%{opacity:1;transform:scale(1.05)}70%{opacity:.25;transform:scale(.7)}",
);
track(
  "gear",
  880,
  "30%{transform:rotate(40deg)}40%{transform:rotate(40deg)}80%,100%{transform:rotate(90deg)}",
);
turn("spin", 360, 1080);
turn("rewind", -360, 1080);
turn("minute", 360, 1040, "12px 13px");
turn("windmill", 360, 1500, "12px 12px");
turn("rotor", 720, 1400, "8px 8px");
wind("swing", 9, "top");
wind("pivot", -12, "center");
wind("lid", -23, "left");
wind("rock", 10, "bottom", 1030);
wind("lever", -14, "center");
shift("left", -1.35, 0);
shift("right", 1.35, 0);
shift("up", 0, -1.35);
shift("down", 0, 1.35);
shift("lift-lid", 0, -1);
shift("notch", 0, -0.7);
shift("bead", 2, 0);
turn("hand", 360, 1060, "12px 12px");
turn("wind-rotor", 720, 1510, "12px 11px");
track(
  "suds",
  1230,
  "0%,100%{opacity:0;transform:rotate(0)}15%,75%{opacity:1}99.99%{transform:rotate(720deg)}",
  "12px 14.5px",
);
track(
  "chopper",
  980,
  "0%,25%,50%,75%,100%{transform:scaleX(1)}12%,37%,62%,87%{transform:scaleX(.08)}",
);
track(
  "deposit",
  945,
  "0%,100%{opacity:0;transform:translateY(-6px)}26%{opacity:1}60%,75%{opacity:1;transform:translateY(0)}96%{opacity:0;transform:translateY(1px) scale(.6)}",
);
track(
  "glow-rays",
  920,
  "0%,100%{opacity:0;transform:scale(.8)}30%,65%{opacity:1;transform:scale(1)}",
);
track(
  "ink-line",
  1060,
  "0%,100%{opacity:0;transform:scaleX(0)}28%,68%{opacity:1;transform:scaleX(1)}90%{opacity:0;transform:scaleX(1)}",
  "left",
);
track(
  "pour-stream",
  1100,
  "0%,100%{opacity:0;transform:scaleY(.01)}24%,62%{opacity:1;transform:scaleY(1)}80%{opacity:0;transform:scaleY(1)}",
  "top",
);
track(
  "vapor",
  1070,
  "0%,100%{opacity:0}6%{opacity:0;transform:translateY(1.7px)}36%{opacity:1}85%{opacity:0;transform:translate(.55px,-.6px)}",
);
track("lock-swing", 1040, "35%,65%{transform:scaleX(-.7)}", "8px 9px");
track(
  "turn-key-back",
  1170,
  "18%{transform:translate(-.65px,.65px)}47%,65%{transform:translate(-.65px,.65px) rotate(-45deg) scaleY(.46) rotate(45deg)}86%{transform:translate(-.45px,.45px)}",
  "12px 12px",
);
track(
  "headwind",
  1000,
  "0%,100%{opacity:0}10%{opacity:0;transform:translateX(1.5px)}31%,54%{opacity:1}86%{opacity:0;transform:translateX(-1px)}",
);
track(
  "align-right",
  820,
  "0%{transform:scaleX(.2);opacity:.25}75%,100%{transform:scaleX(1)}",
  "right",
);
track("open-brace", 920, "25%,58%{transform:translateX(-.7px)}");
track("close-brace", 920, "25%,58%{transform:translateX(.7px)}");
track(
  "anchor",
  1020,
  "0%{opacity:.2;transform:translateY(-2px)}47%{transform:translateY(.25px) rotate(-6deg)}72%{transform:rotate(3deg)}",
  "bottom",
);
track(
  "reel",
  950,
  "0%,100%{opacity:0}5%{opacity:1;transform:rotate(0)}88%{opacity:1;transform:rotate(360deg)}",
  "12px 12px",
);
wind("bob", -28, "12px 3px", 1200);
track(
  "brass",
  1040,
  "0%,100%{opacity:0}18%,54%{opacity:1;transform:translateY(-.35px)}36%,76%{opacity:.15;transform:translateY(-1.3px)}",
);
track(
  "flock",
  1150,
  "20%,65%{transform:scaleY(.69)}43%,82%{transform:translateY(-.38px) scaleY(.97)}",
);
track("key-mark", 960, "40%,66%{transform:rotate(-45deg) scaleY(.34) rotate(45deg)}");
track(
  "vapor-rise",
  1040,
  "25%,75%{opacity:.12;transform:translate(.32px,-1.4px)}26%,76%{opacity:.05;transform:translate(-.35px,1.7px)}50%{opacity:1}",
);
turn("reel-16", 360, 1190, "8px 8px");
track(
  "record-groove",
  1050,
  "0%,100%{opacity:0}12%{opacity:1;transform:rotate(0)}84%{opacity:1;transform:rotate(360deg)}",
  "10px 12px",
);
turn("turbo", 720, 1450, "11px 13px");
turn("corner-gear", 120, 890, "19px 19px");
turn("mood-gear", 120, 890, "18px 18px");
wind("wreck", 15, "19px 4px", 1000);
track(
  "wipe",
  1220,
  "26%,75%{transform:rotate(35deg)}50%{transform:rotate(-31deg)}",
  "12px 19px",
);
track(
  "float",
  1180,
  "35%{transform:translate(-.5px,-1.1px)}68%{transform:translate(.5px,-.6px)}",
);
track(
  "cyclone",
  1170,
  "15%{transform:scale(.82) rotate(-10deg)}85%{transform:scale(.82) rotate(-350deg)}100%{transform:rotate(-360deg)}",
);
export { tracks };

// The trigger is shared by all extended drawings. The CSS targets the
// annotated parts only. Idle, disabled and reduced-motion SVGs stay untouched.
export function collectionMotion(preview, collect) {
  const definitions = [];
  for (const [id, { keys, ms, origin, draw }] of Object.entries({
    ...imported,
    ...tracks,
    ...cues,
  })) {
    const local = !origin.endsWith("px");
    const pivot =
      { left: "0% 50%", right: "100% 50%", top: "50% 0%", bottom: "50% 100%" }[origin] ||
      origin;
    const weighted = keys.replace(
      /stroke-width:([\d.]+)/g,
      "stroke-width:calc($1 * var(--sb-weight,1))",
    );
    const definition = `@keyframes sb-motion-${id}{${weighted}}
svg[data-motion] [data-step="${id}"]{--sb-sequence:sb-motion-${id} ${ms}ms ${imported[id] ? "linear" : "cubic-bezier(.37,0,.25,1)"};transform-box:${local ? "fill-box" : "view-box"};transform-origin:${pivot};${draw ? "--sb-draw:1.25 1.25;" : ""}}`;
    if(collect) collect(id,definition); else definitions.push(definition);
  }
  // Hover, focus and tap can move separate components alongside a
  // pen sequence. Outcome selectors still target only the mark.
  const trigger = (state, part) =>
    "[data-sunbeam]" +
    state +
    " > svg" +
    (part ? "[data-motion] [data-step]" : '[data-motion="ink"] [data-ink]');
  const use =
    "{animation:var(--sb-sequence) var(--sb-delay,0ms) backwards;stroke-dasharray:var(--sb-draw,none)}";
  const write =
    "{--sb-run:1.3;animation:sb-ink var(--sb-time,390ms) cubic-bezier(.32,.1,.55,1) var(--sb-delay,0ms) backwards}";
  const active = preview + ":is(:focus-visible,[data-active])";
  return `${definitions.join("\n")}
${Array.from({ length: 13 }, (_, i) => `svg[data-motion="parts"] [data-beat="${i}"]{--sb-delay:${i * 75}ms}`).join("\n")}
svg[data-motion] [data-ink^="x"]{--sb-time:185ms}
svg[data-motion] [data-ink="x1"]{--sb-delay:230ms}
[data-sunbeam="tic-tac"] [data-ink="x1"] + [data-ink="x0"]{--sb-delay:1120ms}
[data-sunbeam="tic-tac"] [data-ink="x1"] + [data-ink="x0"] + [data-ink="x1"]{--sb-delay:1350ms}
svg[data-motion] [data-ink="check1"]{--sb-delay:430ms}
${trigger(active, true)}${use}
${trigger(active, false)},
${trigger('[data-state="complete"]:not([data-still])', false)}[data-ink^="check"],
${trigger('[data-state="error"]:not([data-still])', false)}[data-ink^="x"]${write}
@media (hover:hover){
${trigger(preview + ":hover", true)}${use}
${trigger(preview + ":hover", false)}${write}
}`;
}
