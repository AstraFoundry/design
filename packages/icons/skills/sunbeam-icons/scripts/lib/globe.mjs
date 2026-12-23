// All three internal strokes end inside the outer stroke. Keep this inset
// for the animated meridians too, including the frames near the horizon.
export const globe = { center: 7.5, radius: 5.85, halfWidth: 2.62, inset: 0.4 };
export function meridian(k, dx) {
  const c = globe.center,
    r = globe.radius - globe.inset;
  const h = (4 * (Math.SQRT2 - 1)) / 3;
  return k.path([
    ["M", c, c - r],
    ["C", c + h * dx, c - r, c + dx, c - h * r, c + dx, c],
    ["C", c + dx, c + h * r, c + h * dx, c + r, c, c + r],
  ]);
}
// The middle meridian visibly sweeps left to right. Its neighbor disappears
// behind the rim, then emerges on the opposite side. At the end of a pass
// the two strokes trade places, with no visual reset between passes.
export function globeFrame(t) {
  const radius = globe.radius - globe.inset;
  const angle = Math.asin(globe.halfWidth / radius);
  const x = radius * Math.sin((2 * t - 1) * angle);
  const distance = Math.min(t, 1 - t);
  const side = (t < 0.5 ? 1 : -1) * radius * Math.sin(angle + (distance * Math.PI) / 2);
  const fade = Math.max(0, Math.min(1, (0.4 - distance) / 0.25));
  return [
    { dx: x, opacity: 1 },
    { dx: side, opacity: fade * fade * (3 - 2 * fade) },
  ];
}
