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

// A regular Catmull-Clark grid can be refined one axis at a time. Cache only
// object-space geometry, so different poses, lights and dyes share a cage.
const garments = new WeakMap();
function garment(cage) {
  if (garments.has(cage)) return garments.get(cage);
  function refine(row, closed) {
    const result = [];
    for (let i = 0; i < row.length; i++) {
      const point = row[i],
        next = row[i + 1] ?? row[0];
      if (!closed && (i === 0 || i === row.length - 1)) result.push(point);
      else {
        const prev = row[i - 1] ?? row.at(-1);
        result.push(point.map((v, k) => (prev[k] + 6 * v + next[k]) / 8));
      }
      if (closed || i + 1 < row.length)
        result.push(point.map((v, k) => (v + next[k]) / 2));
    }
    return result;
  }
  const transpose = (rows) => rows[0].map((_, i) => rows.map((row) => row[i]));
  let grid = cage;
  for (let i = 0; i < 2; i++) {
    const columns = transpose(grid.map((row) => refine(row, true)));
    grid = transpose(columns.map((column) => refine(column, false)));
  }
  const mesh = grid.map((row, j) =>
    row.map((p, i) => {
      const left = row[i - 1] ?? row.at(-1),
        right = row[i + 1] ?? row[0];
      const down = (grid[j - 1] ?? row)[i],
        up = (grid[j + 1] ?? row)[i];
      const [a, b, c] = right.map((v, k) => v - left[k]);
      const [d, e, f] = up.map((v, k) => v - down[k]);
      const normal = [b * f - c * e, c * d - a * f, a * e - b * d];
      const length = Math.hypot(...normal) || 1;
      return [p, normal.map((v) => v / length)];
    }),
  );
  garments.set(cage, mesh);
  return mesh;
}

// Sweep the lower half of a vertical lock inwards. Share the mesh between
// the light and camera passes. The derivative of the sweep tilts the normals.
const curledLocks = new WeakMap();
function curledLock([w, h, d], flow) {
  if (curledLocks.has(flow)) return curledLocks.get(flow);
  const mesh = Array.from({ length: 25 }, (_, j) => {
    const a = Math.PI * (j / 24 - 0.5);
    const t = Math.sin(a),
      r = Math.cos(a),
      lower = Math.min(0, t);
    const x = flow.curl * lower * lower;
    const slope = (2 * flow.curl * lower) / h;
    return Array.from({ length: 32 }, (_, i) => {
      const phi = (Math.PI * i) / 16;
      const u = r * Math.sin(phi),
        v = r * Math.cos(phi);
      const normal = [u / w, t / h - (slope * u) / w, v / d];
      const length = Math.hypot(...normal);
      return [[w * u + x, h * t, d * v], normal.map((value) => value / length)];
    });
  });
  curledLocks.set(flow, mesh);
  return mesh;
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
  const colors = [],
    onHead = [],
    locks = [];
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
  function ball([cx, cy, cz], radius, rotate, cut) {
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
      // Intersect the slanted lower plane of a blunt bob with the same ray.
      if (cut !== undefined) {
        const [ax, ay, az] = axes[1];
        const plane = cut * h * h - ax * x - ay * y;
        if (az * z < plane) {
          if (az < 0 && plane / az >= (-nz - b) / zz)
            put(i, cz + plane / az, -ax, -ay, -az);
          return;
        }
      }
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

  function triangle(a, b, c) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      ex = c[0] - a[0],
      ey = c[1] - a[1];
    const det = dx * ey - ex * dy;
    if (Math.abs(det) < 1e-10) return;
    scan(
      Math.min(a[0], b[0], c[0]),
      Math.max(a[0], b[0], c[0]),
      Math.min(a[1], b[1], c[1]),
      Math.max(a[1], b[1], c[1]),
      (i, x, y) => {
        const v = ((x - a[0]) * ey - (y - a[1]) * ex) / det;
        const w = ((y - a[1]) * dx - (x - a[0]) * dy) / det;
        const u = 1 - v - w;
        if (u < -1e-7 || v < -1e-7 || w < -1e-7) return;
        const z = a[2] * u + b[2] * v + c[2] * w;
        if (shadow) {
          put(i, z);
          return;
        }
        const nz = a[5] * u + b[5] * v + c[5] * w;
        const side = nz < 0 ? -1 : 1;
        put(
          i,
          z,
          (a[3] * u + b[3] * v + c[3] * w) * side,
          (a[4] * u + b[4] * v + c[4] * w) * side,
          nz * side,
        );
      },
    );
  }

  function shell(mesh, place, rotate) {
    let prev;
    for (const row of mesh) {
      const curr = row.map(([point, normal]) =>
        shadow ? place(point) : place(point).concat(rotate(normal)),
      );
      if (prev)
        for (let i = 0; i < row.length; i++) {
          const j = (i + 1) % row.length;
          triangle(prev[i], prev[j], curr[j]);
          triangle(prev[i], curr[j], curr[i]);
        }
      prev = curr;
    }
  }

  const [turn, yaw] = scene.pose;
  for (const group of ["head", "body"]) {
    const slots = new Map();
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
        const paint = slot === "top/body" ? "top/" + scene.body[1] : slot;
        // Each lock has its own local frame even when the dye is shared.
        const id = shape === "lock" ? args : paint;
        ink = slots.get(id);
        if (ink === undefined) {
          ink = colors.push(paint) - 1;
          slots.set(id, ink);
          onHead.push(group === "head");
        }
        if (shape === "shell") {
          shell(garment(pos), place, move);
          continue;
        }
        if (shape === "line") {
          stroke((pose.smooth ? smoothPath(pos) : pos).map(place), args[0]);
          continue;
        }
        const local = rotation(shape === "ring" ? { pitch: 90, ...pose } : pose);
        const rotate = (p) => move(local(p));
        const center = place(pos);
        const transform = (p) => rotate(p).map((v, i) => v + center[i]);
        if (shape === "lock" && !shadow)
          locks[ink] = comb(
            center,
            rotate,
            args[0],
            args[1],
            n,
            scene.colors.highlights && (!args[1].scalp || scene.showScalpHighlights),
          );
        if (shape === "lock" && args[1].curl)
          shell(curledLock(args[0], args[1]), transform, rotate);
        else if (shape === "ball" || shape === "lock")
          ball(center, args[0], rotate, args[1]?.cut);
        if (shape === "ring") stroke(circle(args[0], 0, transform), args[1]);
        if (shape === "disk") disk(center, args, rotate, transform);
      }
    }
  }
  return { depth, normals, material, colors, onHead, locks };
}

function rgb(hex) {
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

// Use garment-local coordinates. The yarn follows the head or shoulders when
// a pose changes, and does not jump when the export resolution changes.
function fibre(x, y) {
  let h = Math.imul(Math.floor(x), 0x1f1f1f1f) ^ Math.imul(Math.floor(y), 0x6b43a9b5);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296 - 0.5;
}

function textile(slot, [turn, yaw], hat, n) {
  const kind = slot.split("/")[1];
  if (!kind) return null;
  const a = (hat ? yaw : yaw / 2) * rad,
    b = (hat ? turn : 0) * rad;
  const sa = Math.sin(a),
    ca = Math.cos(a),
    sb = Math.sin(b),
    cb = Math.cos(b);
  const twopi = Math.PI * 2;
  // Filter each scale separately. Fine yarn would alias in a 32px avatar.
  const fine = Math.max(0, Math.min(1, (n - 160) / 420));
  const medium = Math.max(0, Math.min(1, (n - 104) / 240));
  const coarse = Math.max(0, Math.min(1, (n - 60) / 144));
  return (px, py, z, nz) => {
    const x = (4 * (px + 0.5)) / n - 2,
      y = (4 * (py + 0.5)) / n - 2 - (hat ? 0.016 : 0);
    const right = x * ca - z * sa,
      forward = z * ca + x * sa;
    const h = right * cb - y * sb;
    const up = right * sb + y * cb;
    const v = hat ? up * Math.cos(2 * rad) + forward * Math.sin(2 * rad) : up;
    const depth = hat ? forward * Math.cos(2 * rad) - up * Math.sin(2 * rad) : forward;
    const u = h * (1 + 0.135 * h * h) - 0.055 * h * depth;
    const row = v - depth * 0.3 + 0.054 * h * h;
    const lint = fibre(u * 148, row * 186);
    const nep = fibre(u * 47 + row * 5, row * 110);
    const nap = fibre(u * 23, row * 51);
    let light = (0.178 * lint + 0.119 * nep) * fine + 0.079 * nap * medium;
    if (kind === "knit" || kind === "wool" || kind === "rib") {
      const rib = kind === "rib";
      const around = Math.atan2(h, depth + (hat ? 0.04 : 0));
      const s = rib ? (around * (hat ? 68 : 44)) / twopi : u * 11.7;
      const t = (rib ? v - depth * 0.085 : row) * (rib ? 25 : 16.8);
      const col = s - Math.floor(s) - 0.5;
      // Two spun legs meeting in a V, shaded on opposite sides.
      const loop = twopi * (t - 1.18 * Math.abs(col));
      const ridge = twopi * (s + 0.043 * Math.sin(loop));
      const groove = Math.cos(ridge);
      light +=
        coarse *
        (-(rib ? 0.121 : 0.061) * groove - (rib ? 0.091 : 0.03) * Math.sin(ridge));
      light +=
        medium *
        (0.092 * Math.cos(loop) -
          0.066 * Math.cos(2 * ridge) +
          0.054 * Math.sin(loop + ridge));
      light += fine * (0.044 * Math.sin(loop * 2 + ridge));
    } else if (kind === "felt") {
      // Short fibres scattered over a softer, matted underlayer.
      light += medium * (0.091 * fibre(31 * u, 33 * row) + 0.102 * nep);
      light += fine * 0.083 * fibre(113 * (u - row), 90 * (u + row));
    } else if (kind === "cord") {
      light +=
        medium *
        (0.102 * Math.cos(twopi * (v * 46 - 15 * Math.abs(h))) +
          0.05 * Math.sin(twopi * (v * 52 + 12 * Math.abs(h))));
    } else if (kind === "polo" || kind === "drill") {
      light +=
        fine *
        0.106 *
        Math.sin(twopi * 27 * (u + row)) *
        Math.cos(twopi * 27 * (row - u));
    } else {
      light += fine * 0.063 * Math.sin(twopi * (u * 57 + row * 9));
      if (kind === "fleece" || kind === "hoodie")
        light += medium * (0.078 * fibre(15 * u, 36 * row) + 0.075 * nep);
    }
    return 1 + light * (0.5 + 0.5 * nz);
  };
}

function halfLight(x, y, z) {
  return -0.268 * x + 0.36 * y + 0.894 * z;
}

// Parameterise a lock on the unit sphere before it is stretched and posed.
// t measures length. Points on one strand have the same longitude after
// removing the twist and the bow of the lock. All frequencies wrap at 2π.
function comb(center, rotate, radius, flow, n, highlights) {
  const { axis, bend, twist, offset, count, curl = 0 } = flow;
  const ca = Math.cos(axis * rad),
    sa = Math.sin(axis * rad);
  const along = rotate([ca / radius[0], sa / radius[1], 0]);
  const across = rotate([-sa / radius[0], ca / radius[1], 0]);
  const front = rotate([0, 0, 1 / radius[2]]);
  const light = [
    halfLight(...rotate([radius[0], 0, 0])),
    halfLight(...rotate([0, radius[1], 0])),
    halfLight(...rotate([0, 0, radius[2]])),
  ];
  const scale = (Math.min(...radius) * n) / 4;
  const [cx, cy, cz] = center;
  return (x, y, z, nz, highlight, edge) => {
    const px = ((x + 0.5) * 4) / n - 2 - cx,
      py = ((y + 0.5) * 4) / n - 2 - cy,
      pz = z - cz;
    const t = px * along[0] + py * along[1] + pz * along[2];
    // Invert the sweep before looking up strand longitude, then bend
    // the tangent used by the specular band along the same curve.
    const lower = curl ? Math.min(t, 0) : 0;
    const s =
      px * across[0] +
      py * across[1] +
      pz * across[2] +
      (curl * lower * lower) / radius[0];
    const d = px * front[0] + py * front[1] + pz * front[2];
    const r2 = s * s + d * d,
      r = Math.sqrt(r2);
    const angle = Math.atan2(s, d) - twist * t - bend * r2 + offset;
    const turn = twist - 2 * bend * t;
    // The tangent to a swept strand determines the direction of its glint.
    const ds = -s * t + d * r2 * turn,
      dd = -d * t - s * r2 * turn;
    const tx = ca * r2 - sa * ds + (2 * curl * lower * r2) / radius[0],
      ty = sa * r2 + ca * ds;
    const dot =
      (tx * light[0] + ty * light[1] + dd * light[2]) /
      Math.sqrt(
        (tx * radius[0]) ** 2 + (ty * radius[1]) ** 2 + (dd * radius[2]) ** 2 + 1e-6,
      );
    const band = Math.exp(-13 * (dot + 0.09) ** 2);
    // Fade fine strands as their spacing approaches the pixel size.
    const footprint = (scale * r * (0.33 + 0.67 * nz)) / Math.sqrt(1 + turn * turn * r2);
    const fade = Math.min(1, r * 1.65);
    const coarse = fade * Math.min(1, (footprint * 1.45) / count);
    const fine = fade * Math.min(1, Math.max(0, (footprint / count - 0.8) / 3.4));
    const wave =
      count * angle +
      0.82 * Math.sin(3 * angle + 1.5 * t) +
      0.39 * Math.sin(5 * angle - 2 * t);
    const hollow = (0.5 + 0.5 * Math.cos(wave)) ** 5;
    const depth =
      0.62 + 0.27 * Math.sin(5 * angle + 3 * t) + 0.11 * Math.sin(11 * angle - 3 * t);
    const sweep = depth * (0.046 * Math.sin(wave) + 0.032 - 0.205 * hollow);
    const split = wave * 3 + 0.84 * Math.sin(5 * angle + 4 * t) + 2.8 * t;
    const wisps = 0.037 * Math.cos(split) + 0.023 * Math.sin(2 * split + 1.6 * t);
    let texture = coarse * (sweep + 0.65 * wisps),
      streaks = 0;
    if (fine > 0) {
      const thread =
        split * 3 + 2.32 * Math.sin(wave + 2.9 * t) + 0.4 * Math.cos(8 * t + 3 * angle);
      const grain =
        0.035 * Math.cos(thread) +
        0.033 * Math.cos(2 * thread + 3 * Math.sin(wave - 2 * t));
      texture += fine * (grain + 0.35 * wisps);
      streaks =
        fine *
        (0.5 + 0.5 * Math.cos(split + 0.65 * Math.sin(wave))) ** 9 *
        (0.5 + 0.5 * Math.sin(7 * t + wave)) ** 5;
    }
    // A broad ribbon and a fine companion follow the combed longitude.
    // Both soften at the edges and pick up the underlying strands.
    let dye = 0;
    if (highlights && flow.streaks) {
      const longitude = angle - offset;
      for (const [centre, width] of flow.streaks) {
        const delta = longitude - centre;
        const q = (delta - 2 * Math.PI * Math.round(delta / (2 * Math.PI))) / width;
        const ribbon = Math.max(0, Math.min(1, (1.14 - Math.abs(q)) * 2.35));
        const accent = Math.max(0, 1 - Math.abs(q - 1.64) * 2.9);
        dye = Math.max(dye, ribbon, 0.78 * accent);
      }
      dye *= fade * (0.803 + 0.158 * coarse * Math.cos(split));
    }
    const glint = (8 + 39 * band) * highlight ** 3 + 65 * edge ** 8 + 10 * (1 - nz) ** 2;
    return [
      1 + texture,
      glint * (1 + 2.4 * texture) + 42 * streaks * (0.3 + 0.7 * highlight),
      dye,
    ];
  };
}

function light(buffers, scene, n, shadow, m) {
  const { depth, normals, material, colors } = buffers;
  const palette = colors.map((key) => rgb(scene.colors[key.split("/")[0]]));
  const fabrics = colors.map((key, i) => textile(key, scene.pose, buffers.onHead[i], n));
  const highlights = scene.colors.highlights && rgb(scene.colors.highlights);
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
    const highlight = Math.max(0, halfLight(nx, ny, nz));
    const edge = Math.max(0, 0.493 * nx + 0.746 * ny + 0.448 * nz);
    const textileSample = fabrics[material[i]];
    const thread = textileSample ? textileSample(x, y, z, nz) : 1;
    const hair = buffers.locks[material[i]];
    let tint = 1,
      dye = 0,
      shine;
    if (hair) [tint, shine, dye] = hair(x, y, z, nz, highlight, edge);
    else if (slot === "iris") {
      tint = 0.54 - 0.38 * ny;
      shine = 50 * highlight ** 32 + 25 * edge ** 8;
    } else if (slot === "rim" && scene.rimMetal) {
      // Narrow reflections from the two softboxes, with a darker underside.
      tint = 0.59 + 0.42 * nz + 0.27 * ny;
      shine =
        230 * highlight ** 54 +
        135 * edge ** 7 +
        83 * Math.max(0, 0.52 * nx - 0.27 * ny + 0.81 * nz) ** 38;
    } else if (textileSample)
      shine = 9 * highlight ** 5 + 19 * edge ** 5 + 31 * (1 - nz) ** 3;
    else if (slot === "hair")
      shine = 32 * highlight ** 15 + 76 * edge ** 8 + 13 * (1 - nz) ** 2;
    else if (slot === "skin")
      shine = 10 * highlight ** 9 + 58 * edge ** 7 + 6 * (1 - nz) ** 2;
    else
      shine =
        (glossy ? 215 : 41) * highlight ** (glossy ? 92 : 26) +
        112 * edge ** 10 +
        14 * Math.max(0, 0.425 * nx + 0.129 * ny + 0.896 * nz) ** 19 +
        13 * (1 - nz) ** 3;
    for (let c = 0; c < 3; c++) {
      const pigment = dye ? base[c] + dye * (highlights[c] - base[c]) : base[c];
      let value =
        (pigment * diffuse * tint + shine * (1 - (hair ? 0.125 : 0.045) * c)) * shade;
      if (hair && value > 193) value = 193 + 62 * (1 - Math.exp((193 - value) / 62));
      if (textileSample) {
        value = (value * 0.96 + 2) * thread;
        if (value > 204) value = 204 + 51 * (1 - Math.exp((204 - value) / 51));
      }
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
