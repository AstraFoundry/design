// Import time only. Sample the MIT package's effect functions for the named
// layers, keeping mask copies and their corresponding strokes in lockstep.
// A layer can participate in several effects (e.g. the inner flame).
import { createHash } from "node:crypto";
const round = (n) => +n.toFixed(3);
const clamp = (n) => Math.min(1, Math.max(0, n));
function sample(parts, ms, hidden) {
  let x = 0,
    y = 0,
    angle = 0,
    sx = 1,
    sy = 1,
    alpha,
    ink,
    clip;
  for (const { fx, effect, index, count } of parts) {
    const p = effect.pose(fx, ms, index, count);
    x += p.x ?? 0;
    y += p.y ?? 0;
    angle += p.r ?? 0;
    sx *= (p.s ?? 1) * (p.sx ?? 1) * (p.gx ?? 1);
    sy *= (p.s ?? 1) * (p.sy ?? 1) * (p.gy ?? 1);
    if (p.a != null) alpha = (alpha ?? 1) * clamp(p.a);
    if (p.w != null) ink = clamp(p.w);
    if (p.clip != null)
      clip = `polygon(-6px -6px,${round(p.clip)}px -6px,${round(p.clip)}px 30px,-6px 30px)`;
    if (p.clipY != null)
      clip = `polygon(-6px -6px,30px -6px,30px ${round(p.clipY)}px,-6px ${round(p.clipY)}px)`;
  }
  if (ink != null && ink < 0.01) alpha = 0;
  return {
    x: round(x),
    y: round(y),
    angle: round(angle),
    sx: round(sx),
    sy: round(sy),
    alpha: alpha == null ? (hidden ? 0 : null) : round(alpha),
    ink: ink == null ? null : round(1.15 * (1 - ink)),
    clip,
  };
}

function frames(parts, duration, hidden) {
  const steps = Math.max(16, Math.ceil(duration / 36));
  const poses = Array.from({ length: steps + 1 }, (_, i) =>
    sample(parts, (duration * i) / steps, hidden),
  );
  // End precisely at rest. Preserve rotations of
  // rotationally symmetric shapes rather than snapping the angle back.
  const end = poses.at(-1);
  if (Math.abs(end.angle) < 90) end.angle = 0;
  else end.angle = Math.round(end.angle);
  end.x = end.y = 0;
  end.sx = end.sy = 1;
  if (end.alpha != null) end.alpha = hidden ? 0 : 1;
  const translate = poses.some((p) => p.x || p.y);
  const scale = poses.some((p) => p.sx !== 1 || p.sy !== 1);
  const rotate = poses.some((p) => p.angle);
  const alpha = poses.some((p) => p.alpha != null && p.alpha !== 1);
  const strings = poses.map((p) => {
    const transform = [];
    if (translate) transform.push(`translate(${p.x}px,${p.y}px)`);
    if (rotate) transform.push(`rotate(${p.angle}deg)`);
    if (scale) transform.push(`scale(${p.sx},${p.sy})`);
    return [
      transform.length && "transform:" + transform.join(" "),
      alpha && "opacity:" + (p.alpha ?? 1),
      p.ink != null && "stroke-dashoffset:" + p.ink,
      p.clip && "clip-path:" + p.clip,
    ]
      .filter(Boolean)
      .join(";");
  });
  return strings
    .map((s, i) =>
      s === strings[i - 1] && s === strings[i + 1]
        ? ""
        : round((i * 100) / steps) + "%{" + s + "}",
    )
    .join("");
}
export function collectTracks(i, effects, tracks) {
  const bindings = {};
  const layers = new Map();
  for (const fx of [i.fx].flat()) {
    const grouped = fx.by || ["draw", "turn", "variable", "scan", "leaf"].includes(fx.t);
    const targets =
      !fx.on || fx.on === "all"
        ? [["all"]]
        : grouped
          ? fx.on.map((a) => [a].flat())
          : [fx.on.flat()];
    const effect = effects[fx.t],
      count = targets.length;
    targets.forEach((names, index) => {
      for (const name of names) {
        if (!layers.has(name)) layers.set(name, []);
        layers.get(name).push({ fx, effect, index, count });
      }
    });
  }
  for (const [name, parts] of layers) {
    const hidden = i.w[2].o.some((l) => l.key === name && l.ghost);
    const ms = Math.max(...parts.map((p) => p.effect.len(p.fx, p.count)));
    const origin = parts.find((p) => p.fx.oBadge)
      ? "center"
      : (parts.find((p) => p.fx.o)?.fx.o ?? [12, 12])
          .map((n) => round(n) + "px")
          .join(" ");
    const keys = frames(parts, ms, hidden);
    const id =
      "part-" +
      createHash("sha256")
        .update(origin + ms + keys)
        .digest("hex")
        .slice(0, 12);
    const draw = parts.some((p) => p.fx.t === "draw");
    tracks[id] = { ms, origin, keys, draw };
    bindings[name] = id;
  }
  return bindings;
}
