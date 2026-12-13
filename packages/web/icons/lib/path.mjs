// SVG path data to polylines: every command of the path grammar, absolute and
// relative, with curves and arcs flattened to points no farther apart than
// `step` units, so that the compiler can offset and combine them.

const NUMBER = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const COMMAND = /[MLHVCSQTAZ]/i;
const ARITY = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

/** Tokens of path data: commands and their numbers, arc flags read one digit at a time. */
function tokenize(d) {
  const out = [];
  let i = 0;
  let command = null;
  let index = 0; // the index of the next number in the current command's argument list
  while (i < d.length) {
    const ch = d[i];
    if (/[\s,]/.test(ch)) {
      i++;
      continue;
    }
    if (COMMAND.test(ch)) {
      command = ch;
      index = 0;
      out.push(ch);
      i++;
      continue;
    }
    if (!command) throw new Error(`Path data must start with a command: "${d}"`);
    const upper = command.toUpperCase();
    const position = index % ARITY[upper];
    if (upper === "A" && (position === 3 || position === 4)) {
      // The large-arc and sweep flags are one digit each and need no separator.
      if (ch !== "0" && ch !== "1") throw new Error(`Bad arc flag in "${d}"`);
      out.push(Number(ch));
      i++;
      index++;
      continue;
    }
    NUMBER.lastIndex = i;
    const match = NUMBER.exec(d);
    if (!match || match.index !== i)
      throw new Error(`Cannot read path data at ${i}: "${d}"`);
    out.push(Number(match[0]));
    i += match[0].length;
    index++;
  }
  return out;
}

function arcToCenter(x1, y1, rx, ry, phi, large, sweep, x2, y2) {
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (x1 - x2) / 2;
  const dy = (y1 - y2) / 2;
  const x1p = cos * dx + sin * dy;
  const y1p = -sin * dx + cos * dy;
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lambda > 1) {
    rx *= Math.sqrt(lambda);
    ry *= Math.sqrt(lambda);
  }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let coef = Math.sqrt(Math.max(0, num / den));
  if (large === sweep) coef = -coef;
  const cxp = (coef * rx * y1p) / ry;
  const cyp = (-coef * ry * x1p) / rx;
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2;
  const cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const angle = (ux, uy, vx, vy) => {
    const a = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a;
  };
  const theta = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let delta = angle(
    (x1p - cxp) / rx,
    (y1p - cyp) / ry,
    (-x1p - cxp) / rx,
    (-y1p - cyp) / ry,
  );
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  return { cx, cy, rx, ry, theta, delta, cos, sin };
}

/**
 * Subpaths of path data as `{ points: [[x, y], ...], closed }`, curves and
 * arcs flattened so that consecutive points are at most `step` apart.
 */
export function flatten(d, step = 0.2) {
  const tokens = tokenize(d);
  const subpaths = [];
  let current = null;
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let lastControl = null; // [x, y, kind] of the last curve's second control point
  let i = 0;
  let command = null;

  const begin = (px, py) => {
    if (current && current.points.length > 1) subpaths.push(current);
    current = { points: [[px, py]], closed: false };
  };
  const lineTo = (px, py) => {
    if (!current) begin(x, y);
    current.points.push([px, py]);
  };
  const samples = (length) => Math.max(1, Math.ceil(length / step));
  const cubic = (x1, y1, x2, y2, px, py) => {
    const length =
      Math.hypot(x1 - x, y1 - y) +
      Math.hypot(x2 - x1, y2 - y1) +
      Math.hypot(px - x2, py - y2);
    const n = samples(length);
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const u = 1 - t;
      lineTo(
        u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * px,
        u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * py,
      );
    }
  };
  const quad = (x1, y1, px, py) => {
    const n = samples(Math.hypot(x1 - x, y1 - y) + Math.hypot(px - x1, py - y1));
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const u = 1 - t;
      lineTo(
        u * u * x + 2 * u * t * x1 + t * t * px,
        u * u * y + 2 * u * t * y1 + t * t * py,
      );
    }
  };
  const arc = (rx, ry, rotation, large, sweep, px, py) => {
    if (rx === 0 || ry === 0 || (px === x && py === y)) {
      lineTo(px, py);
      return;
    }
    const a = arcToCenter(x, y, rx, ry, (rotation * Math.PI) / 180, large, sweep, px, py);
    const n = samples(Math.abs(a.delta) * Math.max(a.rx, a.ry));
    for (let k = 1; k <= n; k++) {
      if (k === n) {
        lineTo(px, py);
        break;
      }
      const t = a.theta + (a.delta * k) / n;
      const ex = a.rx * Math.cos(t);
      const ey = a.ry * Math.sin(t);
      lineTo(a.cos * ex - a.sin * ey + a.cx, a.sin * ex + a.cos * ey + a.cy);
    }
  };

  const next = () => tokens[i++];
  while (i < tokens.length) {
    if (typeof tokens[i] === "string") command = next();
    const relative = command === command.toLowerCase();
    const ox = relative ? x : 0;
    const oy = relative ? y : 0;
    switch (command.toUpperCase()) {
      case "M": {
        x = ox + next();
        y = oy + next();
        begin(x, y);
        startX = x;
        startY = y;
        command = relative ? "l" : "L"; // further pairs are line-tos
        lastControl = null;
        break;
      }
      case "L":
        x = ox + next();
        y = oy + next();
        lineTo(x, y);
        lastControl = null;
        break;
      case "H":
        x = ox + next();
        lineTo(x, y);
        lastControl = null;
        break;
      case "V":
        y = oy + next();
        lineTo(x, y);
        lastControl = null;
        break;
      case "C": {
        const [x1, y1, x2, y2, px, py] = [
          ox + next(),
          oy + next(),
          ox + next(),
          oy + next(),
          ox + next(),
          oy + next(),
        ];
        cubic(x1, y1, x2, y2, px, py);
        lastControl = [x2, y2, "C"];
        x = px;
        y = py;
        break;
      }
      case "S": {
        const [x1, y1] =
          lastControl?.[2] === "C"
            ? [2 * x - lastControl[0], 2 * y - lastControl[1]]
            : [x, y];
        const [x2, y2, px, py] = [ox + next(), oy + next(), ox + next(), oy + next()];
        cubic(x1, y1, x2, y2, px, py);
        lastControl = [x2, y2, "C"];
        x = px;
        y = py;
        break;
      }
      case "Q": {
        const [x1, y1, px, py] = [ox + next(), oy + next(), ox + next(), oy + next()];
        quad(x1, y1, px, py);
        lastControl = [x1, y1, "Q"];
        x = px;
        y = py;
        break;
      }
      case "T": {
        const [x1, y1] =
          lastControl?.[2] === "Q"
            ? [2 * x - lastControl[0], 2 * y - lastControl[1]]
            : [x, y];
        const [px, py] = [ox + next(), oy + next()];
        quad(x1, y1, px, py);
        lastControl = [x1, y1, "Q"];
        x = px;
        y = py;
        break;
      }
      case "A": {
        const [rx, ry, rotation, large, sweep] = [next(), next(), next(), next(), next()];
        const [px, py] = [ox + next(), oy + next()];
        arc(rx, ry, rotation, large, sweep, px, py);
        x = px;
        y = py;
        lastControl = null;
        break;
      }
      case "Z": {
        if (current) {
          current.closed = true;
          const [fx, fy] = current.points[0];
          const [lx, ly] = current.points.at(-1);
          if (Math.hypot(fx - lx, fy - ly) < 1e-9) current.points.pop();
          subpaths.push(current);
          current = null;
        }
        x = startX;
        y = startY;
        lastControl = null;
        break;
      }
      default:
        throw new Error(`Unknown path command ${command}`);
    }
  }
  if (current && current.points.length > 1) subpaths.push(current);
  return subpaths;
}

/**
 * Compact path data of polygons whose points are integers in hundredths of
 * a unit: an absolute move to each ring's first point, relative line-tos
 * after it, numbers without leading zeros or needless separators.
 */
export function polygonsToPath(rings) {
  const num = (n) => {
    const s = (n / 100).toString();
    return s.replace(/^(-?)0\./, "$1.");
  };
  let d = "";
  const push = (numbers) => {
    for (const s of numbers) {
      const last = d.at(-1);
      // A number follows another with no space when it starts with a minus
      // sign, or with a point after a number that already has one.
      const needsSpace =
        last !== undefined &&
        /[\d.]/.test(last) &&
        !s.startsWith("-") &&
        !(s.startsWith(".") && lastHasDot(d));
      d += needsSpace ? ` ${s}` : s;
    }
  };
  for (const ring of rings) {
    if (ring.length < 3) continue;
    d += "M";
    push([num(ring[0][0]), num(ring[0][1])]);
    d += "l";
    const deltas = [];
    for (let k = 1; k < ring.length; k++) {
      deltas.push(num(ring[k][0] - ring[k - 1][0]), num(ring[k][1] - ring[k - 1][1]));
    }
    push(deltas);
    d += "z";
  }
  return d;
}

/** Whether the last number written to d holds a decimal point. */
function lastHasDot(d) {
  const match = /-?[\d.]+$/.exec(d);
  return Boolean(match && match[0].includes("."));
}
