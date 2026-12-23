import { play, scores as actions } from "./actions/index.mjs";
import { subject, scores } from "./subjects.mjs";
import { tracks } from "./collection-motion.mjs";

const shapes = /<(?:path|rect|ellipse|circle)\b[^>]*\/>/g;
export const still = (svg) => svg.replaceAll(/ data-(?:part|step|beat|ink)="[^"]+"/g, "");
function group(body, step, beat = 0, hidden = false) {
  if (!tracks[step]) throw Error("Missing track " + step);
  if (tracks[step].draw)
    body = body.replace(shapes, (s) =>
      s.includes("pathLength=") ? s : s.replace("/>", ' pathLength="1"/>'),
    );
  return `<g data-step="${step}"${beat ? ` data-beat="${Math.min(beat, 12)}"` : ""}${hidden ? ' opacity="0"' : ""}>${body}</g>`;
}
const path = (d) => `<path d="${d}"/>`;
const symbols = {
  star: "glint",
  sparkle: "spark",
  spark: "spark",
  key: "key-mark",
  sync: "rewind",
  backup: "spin",
  flame: "flame",
  pin: "pin",
  heart: "pulse",
  search: "orbit",
  play: "right",
  dot: "ripples",
  dollar: "flip",
  bolt: "write",
  off: "trace",
  minus: "write",
  cog: "gear",
};
// The parent is clipped and stationary. Split connected subpaths only at
// absolute moves, so a pen stroke always starts at its authored endpoint.
export function markArt(mark, paths) {
  if (mark === "x" || mark === "check")
    return paths
      .map((d, i) => `<path d="${d}" pathLength="1" data-ink="${mark}${i}"/>`)
      .join("");
  const strokes = paths[0].split(/(?=M)/).map(path);
  if (symbols[mark]) return group(strokes.join(""), symbols[mark]);
  const [a, b, c] = strokes;
  switch (mark) {
    case "clock":
      return a + group(b, "hand");
    case "lock":
      return a + group(b, "shackle");
    case "user":
      return group(a, "grow", 2) + group(b, "pin");
    case "code":
      return group(a, "open-brace") + group(b, "close-brace");
    case "exclamation":
      return group(a, "write", 1) + group(b, "stamp", 4) + c;
    case "question":
    case "alert":
      return group(a, "write") + group(b, "stamp", 4);
    case "info":
      return group(a, "stamp") + group(b, "write", 2);
    case "sparkles":
      return group(a + b, "spark") + group(strokes.slice(2).join(""), "spark", 3);
    case "ai":
    case "plus":
    case "pause":
      return strokes.map((s, i) => group(s, "write", 3 * i)).join("");
    case "input":
      return group(a, "reverse") + group(b, "write", 3);
    case "symlink":
    case "share":
    case "output":
    case "right":
    case "up":
    case "down":
      return group(a, "write") + group(b, "write", 3);
    default:
      throw Error("Missing animated mark " + mark);
  }
}

// Independently drawn outlines sometimes contain the same small symbol as a
// composed icon. Identify those strokes by geometry, not assumed paint order.
const corners = {
  bolt: /^M19 16l-2/,
  code: /^M(20 21l2|17 17l-2)/,
  cog: /^M(17\.00[01] 19a|17 19a2|21\.001 19a|19\.001 |22\.032 |17\.27 |15\.97 |20\.733 20l)/,
  dollar: /^M(21 15h-2.5|19 21v1|19 14v1)/,
  exclamation: /^M19 (16v3|22v\.01)/,
  flame: /^M15.5 16q/,
  key: /^M(17 20l|18.586 18|14 21l)/,
  pause: /^M(17|21) 17v5/,
  pin: /^M(21.121 20|19 18v)/,
  question: /^M19 (22v|19a)/,
  search: /^M(15 18a|20.2 20.2l)/,
  share: /^M(16 22l|21 21.5v)/,
  spark: /^M19 22.5a/,
  star: /^M17.8 20/,
  heart: /^M(18 22l|19 22l|19 22a)/,
  ai: /^M(14 21v-4|14 19h4|21 15v6)/,
  up: /^M(19 22v-6|22 19l-3 -3)/,
  down: /^M(19 16v6|22 19l-3 3)/,
  minus: /^M16 19h6/,
  plus: /^M(16 19h6|19 16v6)/,
};
function corner(name, items) {
  const mark = name.split("-").at(-1),
    pattern = corners[mark];
  if (!pattern || !name.includes("-")) return;
  const selected = items.filter((s) => pattern.test(s.match(/ d="([^"]+)/)?.[1]));
  if (!selected.length || selected.length === items.length) return;
  const step = symbols[mark];
  let result = items.filter((s) => !selected.includes(s)).join("");
  if (step)
    return result + group(selected.join(""), mark === "cog" ? "corner-gear" : step);
  if (mark === "code")
    return (
      result + selected.map((s, i) => group(s, i ? "open-brace" : "close-brace")).join("")
    );
  if (mark === "question") selected.reverse();
  return (
    result +
    selected
      .map((s, i) => group(s, s.includes('v.01"') ? "stamp" : "write", i * 3))
      .join("")
  );
}

export function animate(e, body) {
  if (actions.has(e.name)) return play(e.name, body);
  if (e.ink) return body;
  const name = e.name;
  if (e.source === "line" && body.includes("data-step=")) return body;
  const role = scores[name] ? "score" : subject(name);
  if (!role) throw Error("Missing motion for " + name);
  body = still(body);
  const end = body.lastIndexOf("</defs>");
  const defs = end < 0 ? "" : body.slice(0, end + 7);
  body = body.slice(defs.length);
  if (role === "swing-beam")
    return group(path("M2 12L14 4M2 9V12M14 4V2"), "seesaw") + path("M5 14L8 8L11 14Z");
  if (role === "write-log" || (role === "trace-route" && e.source === "line"))
    body = body.replace(/<path d="([^"]+)"([^>]*)\/>/g, (_, d, attrs) =>
      d
        .split(/(?=M)/)
        .map((s) => `<path d="${s}"${attrs}/>`)
        .join(""),
    );
  const items = body.match(shapes) ?? [],
    count = items.length;
  if (role !== "score" && e.source === "tabler" && items.join("") === body) {
    const badge = corner(name, items);
    if (badge) return badge;
  }
  const cues = new Map();
  let main = "",
    extra = "";
  function on(index, step, beat = 0) {
    for (let i of [index].flat()) {
      if (i < 0) i += count;
      if (i >= 0 && i < count) cues.set(i, { step, beat });
    }
  }
  function sequence(step, from = 0, to = count, delay = 2) {
    for (let i = from; i < to; i++) on(i, step, (i - from) * delay);
  }
  function whole(step) {
    main = step;
  }
  function ghost(d, step, beat = 0) {
    extra += group(path(d), step, beat, true);
  }
  // Use the longest contour as housing, keeping it fixed when content moves.
  const frame = items.reduce((a, s, i) => (s.length > items[a].length ? i : a), 0);
  const detail = items.map((_, i) => i).filter((i) => i !== frame);
  function inside(step, single, delay = 2) {
    if (!detail.length) whole(single);
    else detail.forEach((i, j) => on(i, step, j * delay));
  }
  switch (role) {
    case "score":
      for (const [indices, step, beat] of scores[name]) {
        if ([indices].flat().some((i) => !items[i]))
          throw Error("Missing path for " + name);
        on(indices, step, beat);
      }
      if (name === "car-door") whole("fold");
      if (name === "piggy-bank") ghost("M10.8 6H11.2", "deposit");
      break;
    case "heat":
      ghost("M10 7Q8 6 10 4", "vapor");
      ghost("M14 7Q12 6 14 4", "vapor", 2);
      break;
    case "deal":
      whole("flip");
      break;
    case "seal":
      inside("write", "trace");
      break;
    case "apply":
      whole("strike");
      break;
    case "drink":
      whole("pivot");
      break;
    case "lift":
      whole("float");
      break;
    case "shut":
      inside("blink", "trace");
      break;
    case "twirl":
      inside("signal", "glint");
      break;
    case "drop-coin":
      inside("pin", "stamp");
      break;
    case "paddle":
      whole("swim");
      break;
    case "tap":
      whole("strike");
      break;
    case "vent":
      inside("tide", "tide");
      break;
    case "seeds":
      on(1, "trace");
      break;
    case "hand-coin":
      on(2, "flip");
      on(3, "flip", 2);
      break;
    case "motor":
      if (name === "film-reel") sequence("reel-16", 2, count, 0);
      else {
        on(0, "write");
        ghost("M8.3 11L9.5 10.3", "record-groove");
      }
      break;
    case "glide":
      whole(name === "bat" ? "flock" : "tide");
      break;
    case "wave-hand":
      whole("ring");
      break;
    case "write-log":
      if (name === "phone-log") sequence("extend", 0, 3);
      else if (name === "directions") sequence("write", 0, count - 1, 3);
      else sequence("extend", 2);
      break;
    case "press-can":
      on(0, "down");
      break;
    case "play-wind":
      if (name === "saxophone") {
        on(1, "flash");
        ghost("M10 4.5L9.4 3.8M12 3.5V2.8M14 4.5L14.6 3.8", "brass");
      } else if (name === "trumpet") {
        on(1, "strike");
        ghost("M10 5L11 3M12 3L13 1.7", "brass", 1);
      } else if (name === "flute") {
        on(1, "flash");
        whole("rock");
      } else {
        on(1, "sound");
        ghost("M7.4 11H8.6", "brass", 1);
      }
      break;
    case "broadcast":
      sequence("signal", 0, count, 2);
      break;
    case "count-beads":
      on(5, "bead");
      on(4, "bead", 1);
      on(7, "bead", 4);
      on(8, "bead", 5);
      on(9, "bead", 6);
      break;
    case "charge-cells":
      sequence("charge", name === "battery" ? 0 : 1, name === "battery" ? 3 : count);
      break;
    case "traffic-cycle":
      sequence("traffic", 1, count, 5);
      break;
    case "fan-blades":
      on(1, "rotor");
      break;
    case "wind-rotor":
      on([1, 2, 3], "wind-rotor");
      break;
    case "propel":
      on(0, "chopper");
      break;
    case "sound-call":
      sequence("sound", 0, 3);
      on(3, "ring");
      break;
    case "clock-hands":
      on(0, "minute");
      on(2, "ring", 3);
      break;
    case "turn-key":
      whole(
        {
          "key-round": "turn-key-back",
          "car-key": "flip",
          "security-key": "turn-flat-key",
        }[name] || "turn-key",
      );
      break;
    case "insert-key":
      whole("turn-flat-key");
      break;
    case "glance":
      on(0, "pupil");
      on(1, "eyelids");
      break;
    case "unlock":
      on(0, "keyhole");
      on(1, "lock-swing", 2);
      break;
    case "feed-sheet":
      on(0, "compress");
      on(1, "feed", 2);
      break;
    case "flip-lid":
      on(0, "flap");
      break;
    case "alarm":
    case "vibrate":
      if (name === "watch") ghost("M12 8.5V12L14 13", "reel");
      else whole("ring");
      break;
    case "stamp":
      whole("stamp");
      break;
    case "cycle-drum":
      ghost("M10.7 14.7Q12 13.4 13.3 14.7", "suds");
      break;
    case "pin-drop":
      whole("pin");
      break;
    case "folder-pocket":
      on(1, "reverse");
      break;
    case "bar-rise":
      if (name === "chart-candle")
        items.forEach((_, i) => on(i, "signal", Math.floor(i / 3) * 3));
      else if (name === "chart-column")
        items.forEach((_, i) => on(i, "signal", Math.floor(i / 3) * 2 + (i % 3)));
      else if (name === "chart-histogram") whole("grow");
      else sequence("grow", 0, count - 1);
      break;
    case "print-lines":
      if (name === "file" || name === "sticky-note") {
        ghost("M8 9H15", "ink-line");
        ghost("M8 12H16", "ink-line", 2);
        ghost("M8 15H12", "ink-line", 4);
      } else inside("extend", "feed");
      break;
    case "drop-in":
      if (name === "shopping-cart") {
        ghost("M11.2 9.1H14.8V12.8H11.2Z", "deposit");
      } else if (/briefcase|backpack/.test(name)) inside("notch", "unfold");
      else inside("lift-lid", "unfold");
      break;
    case "radiate":
      if (name === "lightbulb") {
        ghost("M2 4L3 5M21 5L22 4M2 11H2.5M21.5 11H22", "glow-rays");
        on(0, "flash");
      } else inside("flash", "ripples");
      break;
    case "badge-glint":
      inside("spark", "trace");
      break;
    case "pour-cup":
      on(2, "flash");
      ghost("M8 7.5V11.5", "pour-stream", 2);
      break;
    case "rise-steam":
      if (name === "coffee") {
        on(0, "vapor-rise");
        on(1, "vapor-rise", 2);
      } else if (name === "mug") {
        ghost("M8 12Q6 11 8 8", "vapor");
        ghost("M12 12Q10 11 12 8", "vapor", 2);
      } else if (/spoon|fork|spatula/.test(name)) inside("stir", "stir");
      else inside("steam", "flame");
      break;
    case "wind-up":
      whole(
        name === "hurricane"
          ? "cyclone"
          : /sync/.test(name)
            ? "rewind"
            : /steering-wheel/.test(name)
              ? "twist"
              : "spin",
      );
      break;
    case "unfurl":
      inside("sway", "unfold");
      break;
    case "flight":
      whole(/send|comet|meteor|archery/.test(name) ? "shoot" : "takeoff");
      break;
    case "roll":
      whole("drive");
      ghost("M2 8H5M3 12H7", "headwind");
      break;
    case "turn-page":
      inside("page", "page", 3);
      break;
    case "flap-mail":
      if (/forward|fast/.test(name)) sequence("write", Math.max(0, count - 2));
      else inside("unfold", "flap");
      break;
    case "type-dots":
      inside("type", "talk", 3);
      break;
    case "bounce-ball":
      if (name.startsWith("play-")) on(-1, "dribble");
      else whole(/football|frisbee|yo-yo|volleyball/.test(name) ? "toss" : "dribble");
      break;
    case "key-press":
      if (name === "piano") {
        on(2, "strike");
        on(4, "strike", 3);
      } else inside("strike", "strike");
      break;
    case "strum":
      if (name === "drum") {
        on(0, "strike");
        on(1, "wave", 2);
      } else if (name.startsWith("music")) inside("pulse", "strum", 3);
      else inside("strum", "strum", 1);
      break;
    case "beat":
      inside("wave", "wave", 1);
      break;
    case "heartbeat":
      if (name === "heart-pulse") on(0, "transmit");
      else whole("pulse");
      break;
    case "shutter":
      inside("shutter", "focus");
      break;
    case "spotlight":
      inside("flash", "ripples", 1);
      break;
    case "record-spin":
      inside("spin", "spin");
      break;
    case "player":
      if (/rotate|loop|repeat|refresh|reload/.test(name))
        whole(/ccw|back/.test(name) ? "rewind" : "spin");
      else if (/stop|record|pause/.test(name)) sequence("signal");
      else if (/switch/.test(name)) whole("toggle");
      else if (/up|top|eject|step-out/.test(name)) whole("up");
      else if (/down|bottom|step-into/.test(name)) whole("down");
      else whole(/back|prev|left/.test(name) ? "left" : "right");
      break;
    case "trace-route": {
      const arrow = name.match(/(?:chevron|caret)s?-(up|down|left|right)$/)?.[1];
      if (/^arrows-(up-down|right-left|left-right|down-up)$/.test(name) && count === 4) {
        on(0, "reverse");
        on(1, "write", 3);
        on(3, "reverse", 2);
        on(2, "write", 5);
      } else if (arrow) sequence(arrow);
      else if (/rotation|iteration/.test(name))
        whole(name.endsWith("ccw") ? "rewind" : "spin");
      else if (/to-arc|to-square|to-line/.test(name) && count === 3)
        sequence("write", 0, 2, 3);
      else if (/autofit|bar-|to-/.test(name) && count > 1)
        sequence("write", count > 2 ? count - 2 : 1);
      else sequence("write", 0, count, count > 3 ? 1 : 3);
      break;
    }
    case "align":
      if (/top|bottom|height|vertical/.test(name))
        inside(/top/.test(name) ? "feed" : "grow", "compress");
      else inside(/right|end/.test(name) ? "align-right" : "extend", "contract");
      break;
    case "set-type":
    case "balance":
      if (/pen$|pencil$|ballpen|feather/.test(name)) whole("brush");
      else if (/braces|brackets/.test(name) && count > 1) {
        on(0, "open-brace");
        on(1, "close-brace");
      } else
        sequence(
          /quote|heading|letter|alphabet|signature/.test(name) ? "sign" : "write",
          0,
          count,
          count > 5 ? 1 : 2,
        );
      break;
    case "caret-blink":
      inside("flash", "flash", 1);
      break;
    case "plot":
      if (/bar|histogram|cohort/.test(name)) inside("grow", "grow");
      else if (/area|line|pulse|heartbeat|timeline|distribution|heart-rate/.test(name))
        sequence("transmit");
      else if (/pie|arc|donut/.test(name)) sequence("trace");
      else inside("transmit", "sweep");
      break;
    case "network":
      if (/database|server|queue|versions|table|column|row/.test(name))
        inside("extend", "scan");
      else if (/plug|socket|usb|sim-card|key-card|sd-card/.test(name))
        inside("signal", "feed");
      else
        items.forEach((s, i) =>
          on(i, /a[.\d]+ [\d.]+ 0 1|circle/.test(s) ? "signal" : "transmit", i),
        );
      break;
    case "scan-lines":
      inside(/shredder/.test(name) ? "feed" : "scan", "scan", 1);
      break;
    case "mark-page":
      inside("stamp", "feed");
      break;
    case "file-content":
      if (name.startsWith("file-type-")) sequence("sign", 1, Math.max(2, count - 1));
      else if (/download|upload|restore/.test(name))
        inside(/download/.test(name) ? "down" : "up", "feed");
      else if (/smile|heart/.test(name)) inside("pulse", "trace");
      else
        inside(
          /text|lines|report|note|receipt|list/.test(name) ? "extend" : "write",
          "feed",
        );
      break;
    case "reframe":
      if (/flip|mirror/.test(name)) whole("flip");
      else if (/crop|resize|radius|dimensions/.test(name)) inside("focus", "focus");
      else if (/layer|stack|layout|grid|window|frame|template|columns/.test(name))
        inside("unfold", "unfold");
      else if (/photo|image|panorama|picture/.test(name)) inside("sweep", "sweep");
      else if (/stroke|path|line|polygon|vector|shape|border|dashed/.test(name))
        sequence("trace", 0, count, 1);
      else inside("sweep", "unfold");
      break;
    case "weather":
      if (/temperature|thermometer/.test(name)) inside("grow", "grow");
      else if (/rain|snow|storm/.test(name)) inside("drop", "tide");
      else if (/umbrella/.test(name)) inside("unfold", "unfold");
      else if (/sun/.test(name)) inside("flash", "spin");
      else inside("tide", "tide");
      break;
    case "glow":
      if (/bolt|zap/.test(name)) sequence("write");
      else inside(/fire|candle|flame/.test(name) ? "flame" : "glint", "spark");
      break;
    case "landscape":
      if (/bridge|fence|wall|mountain/.test(name)) sequence("trace", 0, count, 1);
      else inside("signal", "grow", 1);
      break;
    case "navigate":
      if (/world/.test(name) && count >= 5) on([3, 4], "compress");
      else if (/map-|location|pin/.test(name)) inside("pin", "pin");
      else if (/compass|navigation|north/.test(name)) whole("twist");
      else inside("ripples", "orbit");
      break;
    case "express":
      if (/^mood-/.test(name)) {
        items.forEach((s, i) => {
          if (i === frame) return;
          if (/M(8|9|15|16) (9|10)/.test(s)) {
            on(i, "blink");
            return;
          }
          if (name === "mood-cry" && i === 3) on(i, "drop", 3);
          else if (/M(8|9|10|11|12|13|14)[.\d]* (1[3-6])/.test(s))
            on(i, /tongue|sing|kiss|sick|crazy/.test(name) ? "talk" : "smile", 2);
        });
        if (!cues.size) inside("signal", "blink");
      } else inside("blink", "blink");
      break;
    case "gesture":
      if (/thumb/.test(name)) whole(name.endsWith("down") ? "down" : "up");
      else if (/hand|foot|boxing/.test(name))
        whole(/grab/.test(name) ? "squash" : "pivot");
      else inside("swing", "pivot");
      break;
    case "stride":
      if (/dumbbell|barbell|kettlebell/.test(name)) whole("up");
      else if (/walk|run|trek|hike|skate/.test(name)) inside("walk", "walk", 3);
      else if (/sword|golf|cricket|badminton|hockey/.test(name)) whole("lever");
      else inside("pivot", "rock", 3);
      break;
    case "board-game":
      if (name.startsWith("chess")) whole("stamp");
      else inside("stamp", "toss");
      break;
    case "sea":
      whole(/fish|whale|swim/.test(name) ? "swim" : "tide");
      break;
    case "transport":
      if (/plane|jet|drone|air-|astronaut|parachute/.test(name)) whole("takeoff");
      else if (/stairs|escalator|elevator|lift/.test(name)) inside("up", "up");
      else if (/engine|crane|wiper|barrier/.test(name)) inside("lever", "lever");
      else whole("drive");
      break;
    case "cut-tool":
      if (/knife|saw|axe|scalpel|cut|chisel|razor/.test(name)) whole("slice");
      else if (/screw|wrench|drill/.test(name)) whole("twist");
      else if (/vaccine|flask|medicine|test-tube/.test(name)) whole("stir");
      else if (/link-|chain/.test(name)) inside("open-brace", "twist");
      else whole("brush");
      break;
    case "growing":
      if (/bug|ladybug|horse|dragon|bat|bird/.test(name)) inside("walk", "swim");
      else whole(/leaf|tree|wheat/.test(name) ? "sway" : "grow");
      break;
    case "pour":
      whole(/blender|whisk|spatula|frying/.test(name) ? "stir" : "pivot");
      break;
    case "food":
      if (/burger|sandwich|pancake|waffle/.test(name)) sequence("stamp");
      else inside("stamp", "squash");
      break;
    case "payment":
      if (/coin|currency|dollar|euro/.test(name)) whole("flip");
      else if (/card|wallet|banknote|cash/.test(name)) inside("sweep", "sweep");
      else if (/transfer|transaction/.test(name)) sequence("write");
      else inside("stamp", "stamp");
      break;
    case "wear":
      inside("sway", "swing");
      break;
    case "furnish":
      if (/door/.test(name)) inside("page", "page");
      else whole(/rock|hammock|crib|chandelier/.test(name) ? "pendulum" : "squash");
      break;
    case "construct":
      if (/cube|sphere|prism|hedron|pyramid|cuboid/.test(name)) inside("trace", "flip");
      else if (/circle-|square-|triangle-/.test(name)) inside("write", "trace");
      else sequence("trace", 0, count, 1);
      break;
    case "drop-anchor":
      whole("anchor");
      break;
    case "sift":
      whole("scan");
      break;
    case "drip":
      whole("drop");
      break;
    case "rock-pendulum":
      on([0, 1], "bob");
      break;
    case "pop":
      if (name === "party-popper") whole("sweep");
      else sequence("spark", 0, count, 1);
      break;
    case "focus":
      if (name.startsWith("search")) whole("orbit");
      else inside("zoom", "focus");
      break;
    case "rhythm":
      inside("strike", "type", 1);
      break;
    case "fire":
      ghost("M12 12Q8.5 17 12 18Q15.5 17 12 12Z", "glow-rays");
      break;
    case "open-door":
      on(1, "left");
      on(0, "page", 1);
      break;
    case "strands":
      sequence("trace", 0, count, 1);
      break;
    case "strike":
      whole(name === "hammer" ? "lever" : "strike");
      break;
    case "brush":
      whole("brush");
      break;
    case "stack":
      sequence("grow");
      break;
    case "coin":
      whole("flip");
      break;
    default:
      throw Error("Unknown motion for " + name);
  }
  let i = 0;
  const layers = body.replace(shapes, (s) => {
    const cue = cues.get(i++);
    return cue ? group(s, cue.step, cue.beat) : s;
  });
  if (!main && !extra && !cues.size) throw Error("No moving parts for " + name);
  return defs + (main ? group(layers, main) : layers) + extra;
}
