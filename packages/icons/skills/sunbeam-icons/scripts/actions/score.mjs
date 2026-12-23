// A score runs once on the shared hover / focus / tap clock. Number the
// painted shapes from 1, excluding mask definitions. Temporary strokes are
// hidden presentation attributes, so exporting without CSS is safe.
export const scores = new Map();
export const cues = {};
const shapes = /<(?:path|rect|ellipse|circle)\b[^>]*\/>/g;

export function score(name, ms, { separateStrokes = false, registry = scores } = {}) {
  if (registry.has(name)) throw Error("Duplicate score for " + name);
  const parts = new Map(),
    reveals = new Map(),
    masks = new Map(),
    extra = [],
    morphs = new Set(),
    fades = new Set(),
    normalized = new Set();
  const sharedFades = new Set();
  let id = 0;
  let assembly;
  let carryExtras = false;
  // Move the physical assembly in its own local coordinate system. Nested
  // occlusion masks travel with it. Temporary scenery stays on the ground unless explicitly attached.
  function carry(keys, x, y, { includeExtras = false } = {}) {
    carryExtras = includeExtras;
    if (assembly) throw Error("Duplicate assembly for " + name);
    assembly = cue(keys, x, y);
  }
  function cue(keys, x, y) {
    const step = "act-" + name + "-" + ++id;
    const origin = x === undefined ? "center" : x + "px " + y + "px";
    cues[step] = { ms, keys, origin };
    return `data-step="${step}"`;
  }
  function move(indices, keys, x, y) {
    const attrs = cue(keys, x, y);
    // A shaft and its head must fade as one painted silhouette. With
    // fill-box pivots each part has a different origin. Morphs and
    // normalized writing cues also need to stay on individual paths.
    if (
      indices.length > 1 &&
      keys.includes("opacity:") &&
      !/d:path|stroke-dash/.test(keys) &&
      (x !== undefined || !keys.includes("transform:"))
    ) {
      sharedFades.add(attrs);
    }
    for (const i of [indices].flat()) {
      if (parts.has(i)) throw Error("Overlapping cues for " + name);
      parts.set(i, attrs);
      if (keys.includes("d:path(")) morphs.add(i);
      if (keys.includes("opacity:")) fades.add(i);
      if (keys.includes("stroke-dashoffset:")) normalized.add(i);
    }
  }
  // Mask strokes have their own geometry and pathLength. Bind the named
  // copies to the same timing without counting them as visible parts.
  function mask(key, index, outside = "") {
    if (!parts.has(index)) throw Error("Missing mask target in " + name);
    const attrs = parts.get(index);
    const morph = morphs.has(index);
    // d is not inherited. Morph each path, including the silhouette
    // subtracted from an outside mask, and retain its enclosing rectangle.
    let inverse;
    if (outside && morph) {
      const { keys } = cues[attrs.split('"')[1]];
      inverse = cue(keys.replaceAll('d:path("', 'd:path("' + outside));
    }
    masks.set(key, { attrs, morph, inverse, outside, normalize: normalized.has(index) });
  }
  function bindOutline(path, binding) {
    const { attrs, inverse, outside } = binding;
    const attr = inverse && path.includes(' d="' + outside) ? inverse : attrs;
    return path.replace("<path ", "<path " + attr + " ");
  }
  // A hidden group has its own opacity. Animate that group together
  // with its mask copies, leaving any secondary paint layer intact.
  function reveal(key, keys, x, y) {
    if (masks.has(key) || !keys.includes("opacity:") || keys.includes("d:path("))
      throw Error("Invalid reveal in " + name);
    const attrs = cue(keys, x, y);
    reveals.set(key, attrs);
    masks.set(key, { attrs });
  }
  function ink(d, keys, x, y, width = 1.25) {
    extra.push(`<path d="${d}" opacity="0" stroke-width="${width}" ${cue(keys, x, y)}/>`);
  }
  function dot(x, y, r, keys) {
    extra.push(
      `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none" opacity="0" ${cue(keys, x, y)}/>`,
    );
  }
  function paint(body) {
    if (assembly && body.includes("data-ink="))
      throw Error("Cannot move the writing surface of " + name);
    const split = body.lastIndexOf("</defs>"),
      start = split < 0 ? 0 : split + 7;
    let defs = body
      .slice(0, start)
      .replaceAll(/ data-part="([^"]+)"(><path [^>]*\/>)?/g, (_, key, path = "") => {
        const binding = masks.get(key);
        if (!binding) return path;
        if (binding.normalize && path && !path.includes("pathLength="))
          path = path.replace("/>", ' pathLength="1"/>');
        if (binding.morph && path) return bindOutline(path, binding);
        return " " + binding.attrs + path;
      });
    // The static exporter labels each clipping mask with the index of
    // its outline. Move the black stroke and the matching even-odd fill
    // together when an otherwise static part becomes a hinge.
    for (const [key, binding] of masks) {
      if (typeof key !== "number") continue;
      const needle = "-c" + key + "-";
      let count = 0;
      defs = defs.replaceAll(/<mask [^>]*>.*?<\/mask>/g, (mask) => {
        if (!mask.split(">")[0].includes(needle)) return mask;
        count++;
        if (binding.morph)
          return mask.replaceAll(/<path [^>]+\/>/g, (path) => bindOutline(path, binding));
        return mask
          .replace(/<path /, "<g " + binding.attrs + "><path ")
          .replace("</mask>", "</g></mask>");
      });
      if (!count) throw Error("Missing outline mask for " + name);
    }
    let i = 0;
    let visible = body.slice(start);
    for (const [key, attrs] of reveals) {
      const target = 'data-part="' + key + '" opacity="0"';
      if (!visible.includes(target)) throw Error("Missing hidden group in " + name);
      visible = visible.replace(target, attrs + ' opacity="0"');
    }
    if (separateStrokes) {
      // SVG restarts the dash pattern at every move. Split only compound
      // pen paths and keep their attributes, including one opacity group.
      visible = visible.replace(/<path d="(M[^"]+)"([^>]*)\/>/g, (path, d, rest) => {
        const strokes = d.match(/M[^M]+/g);
        if (strokes.length === 1) return path;
        const attrs = rest.replace(/ pathLength="[^"]+"/g, "");
        return (
          "<g" +
          attrs +
          ">" +
          strokes.map((part) => '<path d="' + part + '"/>').join("") +
          "</g>"
        );
      });
    }
    let art = visible.replaceAll(/ data-part="[^"]+"/g, "").replace(shapes, (s) => {
      const attrs = parts.get(++i);
      if (!attrs) return s;
      if (s.includes("data-ink="))
        throw Error("Cannot animate a pen stroke twice in " + name);
      // A reveal uses fractions of the path even when the original SVG
      // had no pen animation. Temporary ink uses its own local units.
      if (normalized.has(i) && !s.includes("pathLength="))
        s = s.replace("/>", ' pathLength="1"/>');
      // A path morph must target the path itself. Keep the baseline
      // alpha on a parent so a fade to 1 cannot override the tone.
      // Preserve opacity="0" on intentionally hidden temporary art.
      if (morphs.has(i) && fades.has(i)) {
        const tone = s.match(/ opacity="0?\.\d+"/)?.[0];
        if (tone)
          return (
            "<g" +
            tone +
            ">" +
            s.replace(tone, "").replace("/>", " " + attrs + "/>") +
            "</g>"
          );
      }
      // A wrapper protects existing SVG transforms and stroke opacity.
      return s.includes(" transform=") || (s.includes(" opacity=") && !morphs.has(i))
        ? `<g ${attrs}>${s}</g>`
        : s.replace("/>", ` ${attrs}/>`);
    });
    if (Math.max(...parts.keys()) > i) throw Error("Missing moving part in " + name);
    // Only join sibling shapes. Never hoist motion out of a mask,
    // a secondary layer, or a pre-existing transform. All strokes in
    // a run use currentColor, so their paint order is interchangeable.
    if (sharedFades.size) {
      art = art.replace(/(?:<(?:path|rect|ellipse|circle)\b[^>]*\/>){2,}/g, (run) => {
        let nodes = run.match(shapes);
        for (const attrs of sharedFades) {
          const group = nodes.filter((node) => node.includes(attrs));
          if (group.length < 2) continue;
          const paths = group.join("").replaceAll(" " + attrs, "");
          const start = nodes.indexOf(group[0]);
          nodes = nodes.map((node, i) =>
            i === start ? `<g ${attrs}>${paths}</g>` : node.includes(attrs) ? "" : node,
          );
        }
        return nodes.join("");
      });
    }
    if (carryExtras) art += extra.join("");
    const subject = assembly ? `<g ${assembly}>${art}</g>` : art;
    return defs + subject + (carryExtras ? "" : extra.join(""));
  }
  registry.set(name, paint);
  return { move, ink, dot, mask, carry, reveal };
}
export function play(name, body) {
  const paint = scores.get(name);
  if (!paint) return;
  return paint(body.replaceAll(/ data-(?:step|beat)="[^"]+"/g, ""));
}

export function trace(move, i, t, duration = 23, back = false) {
  const dir = back ? -1 : 1;
  move(
    i,
    `0%,100%{stroke-dasharray:1.24 1.24;stroke-dashoffset:0}14%,${t}%{opacity:0;stroke-dashoffset:${dir * 1.21}}${t + 5}%{opacity:1}${t + duration}%{stroke-dashoffset:0}`,
  );
}

// Compute all incident edges from the same projected vertices. Linear
// interpolation between poses then preserves the joints on every frame.
export function pose(name, ms, frames, draw, parts = [], timing) {
  const a = score(name, ms);
  const ease = timing ? `;animation-timing-function:${timing}` : "";
  const states = frames.map(([t, ...v]) => [t, draw(...v)]);
  states[0][1].forEach((_, j) =>
    a.move(
      parts[j] ?? j + 1,
      states.map(([t, row]) => `${t}%{d:path("${row[j]}")${ease}}`).join(""),
    ),
  );
  return a;
}

// A fading knockout exposes the shape below the slash. Retract the
// opaque stroke and its wider mask together, including the round cap.
export function drawSlash({ move, mask }, part, start, duration) {
  move(
    part,
    `0%,100%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}14%,${start}%{stroke-dasharray:1.4 1.4;stroke-dashoffset:1.6}${start + duration}%{stroke-dasharray:1.4 1.4;stroke-dashoffset:0}`,
  );
  mask("slash", part);
}
