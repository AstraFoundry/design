// Orthographic software rendering. Coordinates follow the modelling source:
// right, up, towards the viewer. Each primitive writes its nearest surface and
// normal. Keeping occlusion in 3D lets the same glasses work from either side.
const rad = Math.PI / 180;
function rotation({ pitch = 0, turn = 0, yaw = 0 }) {
  const a = pitch * rad,
    b = -turn * rad,
    c = yaw * rad;
  const ca = Math.cos(a),
    sa = Math.sin(a),
    cb = Math.cos(b),
    sb = Math.sin(b),
    cc = Math.cos(c),
    sc = Math.sin(c);
  return ([x, y, z]) => {
    const h = y * ca - z * sa,
      d = y * sa + z * ca;
    const u = x * cb - h * sb;
    return [u * cc + d * sc, x * sb + h * cb, d * cc - u * sc];
  };
}

function smoothPath(points) {
  const path = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)],
      b = points[i],
      c = points[i + 1],
      d = points[Math.min(i + 2, points.length - 1)];
    for (let j = 0; j < 8; j++) {
      const t = j / 8;
      path.push(
        b.map(
          (v, k) =>
            v +
            0.5 *
              t *
              (c[k] -
                a[k] +
                t *
                  (2 * a[k] -
                    5 * v +
                    4 * c[k] -
                    d[k] +
                    t * (3 * (v - c[k]) + d[k] - a[k]))),
        ),
      );
    }
  }
  path.push(points.at(-1));
  return path;
}

function circle(radius, depth, transform) {
  return Array.from({ length: 65 }, (_, i) => {
    const a = (i * Math.PI) / 32;
    return transform([radius * Math.cos(a), depth, radius * Math.sin(a)]);
  });
}

// The key light is above and to the left. Its view supplies the shadow map.
function keyView(x, y, z) {
  const right = 0.82 * x + 0.572 * z,
    back = -0.572 * x + 0.82 * z;
  return [right, 0.795 * y - 0.607 * back, 0.607 * y + 0.795 * back];
}

function surfaces(parts, scene, n, shadow = false) {
  const depth = new Float32Array(n * n).fill(-5);
  const normals = shadow ? null : new Float32Array(n * n * 3);
  const material = shadow ? null : new Uint8Array(n * n);
  const colors = Object.keys(scene.colors);
  const step = 4 / n,
    origin = 2 - step / 2;
  let ink;
  function put(i, z, xn, yn, zn) {
    if (z <= depth[i]) return;
    depth[i] = z;
    if (shadow) return;
    material[i] = ink;
    const inv = 1 / Math.sqrt(xn * xn + yn * yn + zn * zn);
    normals[3 * i] = xn * inv;
    normals[3 * i + 1] = yn * inv;
    normals[3 * i + 2] = zn * inv;
  }
  function scan(left, right, bottom, top, visit) {
    const x0 = Math.max(0, Math.ceil((left + origin) / step)),
      x1 = Math.min(n - 1, Math.floor((right + origin) / step));
    const y0 = Math.max(0, Math.ceil((bottom + origin) / step)),
      y1 = Math.min(n - 1, Math.floor((top + origin) / step));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++)
        visit(y * n + x, x * step - origin, y * step - origin);
  }

  // Intersect each camera ray with a rotated ellipsoid using its quadratic form.
  function ball([cx, cy, cz], radius, rotate) {
    const [w, h, d] = typeof radius === "number" ? [radius, radius, radius] : radius;
    const axes = [rotate([w, 0, 0]), rotate([0, h, 0]), rotate([0, 0, d])];
    const extent = (k) => Math.sqrt(axes.reduce((sum, v) => sum + v[k] * v[k], 0));
    const rx = extent(0),
      ry = extent(1);
    const form = (i, j) =>
      axes.reduce((sum, v, k) => sum + (v[i] * v[j]) / [w, h, d][k] ** 4, 0);
    const xx = form(0, 0),
      xy = form(0, 1),
      yy = form(1, 1),
      xz = form(0, 2),
      yz = form(1, 2),
      zz = form(2, 2);
    scan(cx - rx, cx + rx, cy - ry, cy + ry, (i, px, py) => {
      const x = px - cx,
        y = py - cy;
      const b = x * xz + y * yz,
        c = xx * x * x + 2 * xy * x * y + yy * y * y - 1;
      const disc = b * b - zz * c;
      if (disc < 0) return;
      const nz = Math.sqrt(disc),
        z = (nz - b) / zz;
      put(i, cz + z, xx * x + xy * y + xz * z, xy * x + yy * y + yz * z, nz);
    });
  }

  // The frontmost point on a swept sphere is offset from the nearest point
  // on its 2D projection when the segment slopes towards the camera.
  function stroke(path, r) {
    for (let j = 1; j < path.length; j++) {
      const [ax, ay, az] = path[j - 1],
        [bx, by, bz] = path[j];
      const vx = bx - ax,
        vy = by - ay,
        vz = bz - az;
      const l2 = vx * vx + vy * vy;
      if (l2 < 1e-12) {
        ball(az > bz ? path[j - 1] : path[j], r, (p) => p);
        continue;
      }
      const slope = vz / Math.sqrt(l2 * (l2 + vz * vz));
      scan(
        Math.min(ax, bx) - r,
        Math.max(ax, bx) + r,
        Math.min(ay, by) - r,
        Math.max(ay, by) + r,
        (i, px, py) => {
          const x = px - ax,
            y = py - ay;
          const u = (x * vx + y * vy) / l2;
          const lateral = x * vy - y * vx;
          const gap = r * r - (lateral * lateral) / l2;
          if (gap < 0) return;
          const t = Math.max(0, Math.min(1, u + slope * Math.sqrt(gap)));
          const dx = x - vx * t,
            dy = y - vy * t;
          const sq = r * r - dx * dx - dy * dy;
          if (sq < 0) return;
          const dz = Math.sqrt(sq);
          put(i, az + vz * t + dz, dx, dy, dz);
        },
      );
    }
  }

  function disk([cx, cy, cz], [r, height, edge], rotate, transform) {
    const [ax, ay, az] = rotate([0, 1, 0]);
    const half = height / 2,
      bound = r + half,
      planar = ax * ax + ay * ay;
    scan(cx - bound, cx + bound, cy - bound, cy + bound, (i, px, py) => {
      const x = px - cx,
        y = py - cy,
        along = ax * x + ay * y;
      if (Math.abs(az) > 0.00001) {
        const z = (Math.sign(az) * half - along) / az;
        if (x * x + y * y + z * z <= (r - edge) ** 2 + half * half)
          put(i, cz + z, ax * Math.sign(az), ay * Math.sign(az), Math.abs(az));
      }
      if (planar < 0.00001) return;
      const disc = planar * r * r - (x * ay - y * ax) ** 2;
      if (disc < 0) return;
      const z = (along * az + Math.sqrt(disc)) / planar;
      const t = along + az * z;
      if (Math.abs(t) <= half - edge) put(i, cz + z, x - t * ax, y - t * ay, z - t * az);
    });
    for (const sign of [-1, 1])
      stroke(circle(r - edge, sign * (half - edge), transform), edge + 0.0003);
  }

  const [turn, yaw] = scene.pose;
  for (const group of ["head", "body"]) {
    const orient =
      group === "head" ? rotation({ turn, yaw, pitch: 2 }) : rotation({ yaw: yaw / 2 });
    const move = shadow ? (p) => keyView(...orient(p)) : orient;
    function place(p) {
      const v = orient(p);
      if (group === "head") v[1] += 0.016;
      return shadow ? keyView(...v) : v;
    }
    for (const key of scene[group]) {
      for (const [shape, slot, pos, args, pose] of parts[key]) {
        ink = colors.indexOf(slot);
        if (shape === "line") {
          stroke((pose.smooth ? smoothPath(pos) : pos).map(place), args[0]);
          continue;
        }
        const local = rotation(shape === "ring" ? { pitch: 90, ...pose } : pose);
        const rotate = (p) => move(local(p));
        const center = place(pos);
        const transform = (p) => rotate(p).map((v, i) => v + center[i]);
        if (shape === "ball") ball(center, args[0], rotate);
        if (shape === "ring") stroke(circle(args[0], 0, transform), args[1]);
        if (shape === "disk") disk(center, args, rotate, transform);
      }
    }
  }
  return { depth, normals, material, colors };
}

function rgb(hex) {
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function light(buffers, scene, n, shadow, m) {
  const { depth, normals, material, colors } = buffers;
  const palette = colors.map((key) => rgb(scene.colors[key]));
  const bg = rgb(scene.background);
  const out = new Uint8ClampedArray(n * n * 4);
  const patterns = [];
  for (let variant = 0; variant < 32; variant++) {
    const taps = [];
    // A small spiral of depth samples estimates contact shadows under the hair,
    // on the collar and beside the glasses. Distances scale with the subject.
    for (let j = 0; j < 24; j++) {
      const r = 0.018 + 0.37 * ((j + 0.5) / 24) ** 1.6;
      const a = 2.399963 * j + (variant * Math.PI) / 16;
      const dx = Math.round((n * r * Math.cos(a)) / 4),
        dy = Math.round((n * r * Math.sin(a)) / 4);
      taps.push([dx, dy, (dx * 4) / n, (dy * 4) / n]);
    }
    patterns.push(taps);
  }
  for (let i = 0; i < depth.length; i++) {
    const x = i % n,
      y = Math.floor(i / n),
      p = 4 * ((n - y - 1) * n + x);
    const z = depth[i];
    out[p + 3] = 255;
    if (z === -5) {
      const v = 1 + 0.054 * (y / n - 0.5) - 0.036 * (x / n - 0.5);
      for (let c = 0; c < 3; c++) out[p + c] = bg[c] * v;
      continue;
    }
    const nx = normals[i * 3],
      ny = normals[i * 3 + 1],
      nz = normals[i * 3 + 2];
    // Rotate the sampling pattern between pixels to avoid visible arcs.
    const taps = patterns[Math.imul(i ^ (i >>> 11), 0x9e3779b1) >>> 27];
    let occlusion = 0;
    for (let j = 0; j < taps.length; j++) {
      const tap = taps[j];
      const sx = x + tap[0],
        sy = y + tap[1];
      if (sy < 0 || sy >= n || sx < 0 || sx >= n) continue;
      const dz = depth[sy * n + sx] - z;
      if (dz < -0.32 || dz > 1.38) continue;
      const dx = tap[2],
        dy = tap[3];
      const dot = dx * nx + dy * ny + dz * nz;
      if (dot > 0)
        occlusion +=
          (dot / (Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.002)) *
          (1 - Math.abs(dz) * 0.72) *
          (dy > dx ? 1.36 : 0.64);
    }
    const [u, v, w] = keyView((4 * (x + 0.5)) / n - 2, (4 * (y + 0.5)) / n - 2, z);
    const [a, b, c] = keyView(nx, ny, nz);
    let blocked = 0;
    if (c > 0) {
      // Test the receiving tangent plane instead of a constant depth. This
      // keeps a rounded surface from casting a dark fringe on itself.
      for (let j = 0; j < 16; j++) {
        const tap = taps[j];
        const sx = Math.floor(((u + tap[2] * 0.73 + 2) * m) / 4),
          sy = Math.floor(((v + tap[3] * 0.73 + 2) * m) / 4);
        if (sx < 0 || sx >= m || sy < 0 || sy >= m) continue;
        const delta =
          (shadow[sy * m + sx] - w) * c +
          a * (((sx + 0.5) * 4) / m - 2 - u) +
          b * (((sy + 0.5) * 4) / m - 2 - v);
        blocked += Math.min(1, Math.max(0, (delta - 0.012) * 10));
      }
    }
    const shade =
      (1 - Math.min(0.49, occlusion * 0.029)) *
      (1 - blocked * 0.012 * Math.max(0, Math.min(1, c * 3)));
    const key = -0.455 * nx + 0.607 * ny + 0.651 * nz;
    const fill = 0.71 * nx + 0.19 * ny + 0.66 * nz;
    const rim = 0.456 * nx + 0.7 * ny - 0.548 * nz;
    const diffuse = 0.788 + 0.238 * key + 0.095 * fill + 0.38 * Math.max(0, rim);
    const slot = colors[material[i]],
      base = palette[material[i]];
    const glossy = slot === "eye" || slot === "rim" || slot === "gold";
    const highlight = Math.max(0, -0.268 * nx + 0.36 * ny + 0.894 * nz);
    const edge = Math.max(0, 0.493 * nx + 0.746 * ny + 0.448 * nz);
    const shine =
      (glossy ? 215 : slot === "skin" ? 9 : 41) * highlight ** (glossy ? 92 : 26) +
      112 * edge ** 10 +
      14 * Math.max(0, 0.425 * nx + 0.129 * ny + 0.896 * nz) ** 19 +
      13 * (1 - nz) ** 3;
    for (let c = 0; c < 3; c++) {
      let value = (base[c] * diffuse + shine * (1 - 0.045 * c)) * shade;
      if (value > 242) value = 242 + 13 * (1 - Math.exp((242 - value) / 13));
      out[p + c] = value;
    }
  }
  return out;
}

export function createRenderer(parts) {
  // Pixel output has no DOM dependency. The optional 2x pass smooths small UI sizes.
  return function pixels(scene, size = 384, antialias = size <= 128) {
    if (!Number.isInteger(size) || size < 16 || size > 1024)
      throw new RangeError("Expected an integer size from 16 to 1024");
    const n = antialias ? size * 2 : size;
    const m = Math.min(256, n);
    const shadow = surfaces(parts, scene, m, true).depth;
    const pixels = light(surfaces(parts, scene, n), scene, n, shadow, m);
    if (n === size) return pixels;
    const out = new Uint8ClampedArray(size * size * 4);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const i = (y * 2 * n + x * 2) * 4;
        for (let c = 0; c < 4; c++)
          out[(y * size + x) * 4 + c] =
            (pixels[i + c] +
              pixels[i + c + 4] +
              pixels[i + c + 4 * n] +
              pixels[i + c + 4 * n + 4]) /
            4;
      }
    return out;
  };
}
