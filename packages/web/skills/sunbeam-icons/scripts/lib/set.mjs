/**
 * The drawings. Each icon is a function of the kit and returns its parts.
 *
 * Coordinates are centerlines on the 16 grid. A straight horizontal or
 * vertical stroke sits on a half unit (2.5, 7.5 …), so its two edges land on
 * whole pixels at 16px. An icon with a stroke on its own axis (plus, an
 * arrow's shaft, a clock's hand) is an odd number of units wide and is
 * centered on 7.5; every other icon is centered on 8.
 */

const D = Math.SQRT1_2;

/**
 * A gear of `teeth` flat-topped teeth. The flat tops sit `tip` from the
 * center and the valleys `root`, so the four teeth on the axes land on whole
 * pixels. `top` and `foot` are half the angle a tooth takes at each.
 */
function gear(k, cx, cy, tip, root, teeth = 8, top = 9, foot = 14.5) {
  const points = [];
  const at = (radius, deg) => {
    const a = (deg * Math.PI) / 180;
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
  };
  const corner = tip / Math.cos((top * Math.PI) / 180);
  for (let i = 0; i < teeth; i++) {
    const mid = (i * 360) / teeth - 90;
    points.push(
      at(root, mid - foot),
      at(corner, mid - top),
      at(corner, mid + top),
      at(root, mid + foot),
    );
  }
  return k.poly(points, { r: 0.45, closed: true });
}

/** A crescent: the disc at `c1` with the disc at `c2` taken out of it. */
function crescent(k, c1, r1, c2, r2) {
  const d = Math.hypot(c2[0] - c1[0], c2[1] - c1[1]);
  const toward = (Math.atan2(c2[1] - c1[1], c2[0] - c1[0]) * 180) / Math.PI;
  const along = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const outer = (Math.acos(along / r1) * 180) / Math.PI;
  const inner = (Math.acos((d - along) / r2) * 180) / Math.PI;
  const from = ((toward + outer) * Math.PI) / 180;
  return k.path([
    ["M", c1[0] + r1 * Math.cos(from), c1[1] + r1 * Math.sin(from)],
    // The long way round the first disc, then back along the second.
    ["A", c1[0], c1[1], r1, toward + outer, toward - outer + 360],
    ["A", c2[0], c2[1], r2, toward + 180 + inner, toward + 180 - inner],
    ["Z"],
  ]);
}

export const ICONS = {
  /* -------------------------------------------------------------- glyphs */

  check: (k) => [
    k.poly([
      [2.75, 8.25],
      [6, 11.5],
      [13, 4.5],
    ]),
  ],

  x: (k) => [k.line(4, 4, 12, 12), k.line(12, 4, 4, 12)],

  plus: (k) => [k.line(7.5, 2.5, 7.5, 12.5), k.line(2.5, 7.5, 12.5, 7.5)],

  minus: (k) => [k.line(2.5, 7.5, 12.5, 7.5)],

  "chevron-down": (k) => [
    k.poly([
      [4.5, 6.25],
      [8, 9.75],
      [11.5, 6.25],
    ]),
  ],

  "chevron-right": (k) => [
    k.poly([
      [6.25, 4.5],
      [9.75, 8],
      [6.25, 11.5],
    ]),
  ],

  "chevrons-up-down": (k) => [
    k.poly([
      [5, 6],
      [8, 3],
      [11, 6],
    ]),
    k.poly([
      [5, 10],
      [8, 13],
      [11, 10],
    ]),
  ],

  "arrow-right": (k) => [
    k.line(2.5, 7.5, 12.5, 7.5),
    k.poly([
      [8.5, 3.5],
      [12.5, 7.5],
      [8.5, 11.5],
    ]),
  ],

  "arrow-up": (k) => [
    k.line(7.5, 12.5, 7.5, 2.5),
    k.poly([
      [3.5, 6.5],
      [7.5, 2.5],
      [11.5, 6.5],
    ]),
  ],

  menu: (k) => [
    k.line(2.5, 3.5, 12.5, 3.5),
    k.line(2.5, 7.5, 12.5, 7.5),
    k.line(2.5, 11.5, 12.5, 11.5),
  ],

  more: (k) => [k.dot(3, 8), k.dot(8, 8), k.dot(13, 8)],

  search: (k) => {
    const from = 7 + (4.5 + k.j(0, 2)) * D;
    return [k.circle(7, 7, 4.5), k.line(from, from, 13.5, 13.5)];
  },

  /* ------------------------------------------------------------- objects */

  home: (k) =>
    k.seam
      ? [
          k.poly(
            [
              [1.75, 7.5],
              [8, 2],
              [14.25, 7.5],
            ],
            { r: [0, 1, 0] },
          ),
          k.poly(
            [
              [3.5, 9.25],
              [3.5, 13.5],
              [12.5, 13.5],
              [12.5, 9.25],
            ],
            { r: [0, 2, 2, 0] },
          ),
        ]
      : [
          k.poly(
            [
              [8, 2],
              [13.5, 7.25],
              [13.5, 13.5],
              [2.5, 13.5],
              [2.5, 7.25],
            ],
            { r: [1, 1, 2.5, 2.5, 1], closed: true },
          ),
          k.spot(
            k.det(
              k.poly(
                [
                  [6.5, 13.5],
                  [6.5, 10.5],
                  [9.5, 10.5],
                  [9.5, 13.5],
                ],
                { r: [0, 1.5, 1.5, 0] },
              ),
            ),
            k.rect(7, 10, 2, 3.5, [1, 1, 0, 0]),
          ),
        ],

  inbox: (k) => [
    k.rect(2.5, 2.5, 11, 11, 2.5),
    k.det(
      k.poly(
        [
          [k.j(2.5, 4.5), 8.5],
          [5.5, 8.5],
          [6.5, 10.5],
          [9.5, 10.5],
          [10.5, 8.5],
          [k.j(13.5, 11.5), 8.5],
        ],
        { r: [0, 0.75, 0.75, 0.75, 0.75, 0] },
      ),
    ),
  ],

  folder: (k) => [
    k.poly(
      [
        [2.5, 3.5],
        [6.25, 3.5],
        [7.75, 5.5],
        [13.5, 5.5],
        [13.5, 12.5],
        [2.5, 12.5],
      ],
      { r: [2, 0.75, 0.75, 2, 2, 2], closed: true },
    ),
  ],

  "file-text": (k) => [
    k.poly(
      [
        [3.5, 1.5],
        [9, 1.5],
        [12.5, 5],
        [12.5, 14.5],
        [3.5, 14.5],
      ],
      { r: [2, 0.75, 0.75, 2, 2], closed: true },
    ),
    k.det(k.line(6, 8.5, 10, 8.5), k.line(6, 11.5, 10, 11.5)),
  ],

  image: (k) => [
    k.rect(2.5, 2.5, 11, 11, 2.5),
    k.spot(k.det(k.circle(6, 6, 1.5)), k.dot(6.5, 6.5, 1.5)),
    k.det(
      k.seam
        ? k.poly(
            [
              [6.25, 11.25],
              [8.75, 8.75],
              [11.25, 11.25],
            ],
            { r: [0, 1, 0] },
          )
        : k.poly(
            [
              [5.5, 13.5],
              [10, 9],
              [13.5, 12.5],
            ],
            { r: [0, 1.25, 0] },
          ),
    ),
  ],

  camera: (k) => [
    k.poly(
      [
        [1.5, 4.5],
        [4.75, 4.5],
        [6, 2.5],
        [10, 2.5],
        [11.25, 4.5],
        [14.5, 4.5],
        [14.5, 13.5],
        [1.5, 13.5],
      ],
      { r: [2, 0.5, 0.75, 0.75, 0.5, 2, 2, 2], closed: true },
    ),
    k.spot(k.det(k.circle(8, 9, 2.5)), k.dot(8, 9, 2)),
  ],

  calendar: (k) => [
    k.rect(2.5, 3.5, 11, 10, 2.5),
    k.line(5.5, 2.5, 5.5, 4.5),
    k.line(10.5, 2.5, 10.5, 4.5),
    k.det(k.line(k.j(2.5, 4.5), 7.5, k.j(13.5, 11.5), 7.5)),
    k.spot([], k.dot(6, 10.5)),
  ],

  clock: (k) => [
    k.circle(7.5, 7.5, 6),
    k.det(
      k.poly([
        [7.5, 4.5],
        [7.5, 7.5],
        [9.75, 8.75],
      ]),
    ),
  ],

  settings: (k) => [
    gear(k, 8, 8, 6.5, 5),
    k.spot(k.det(k.circle(8, 8, 2)), k.dot(8, 8, 1.5)),
  ],

  trash: (k) => [
    k.line(2.5, 4.5, 13.5, 4.5),
    k.seam
      ? k.line(6.5, 2.5, 9.5, 2.5)
      : k.poly(
          [
            [5.5, 4.5],
            [5.5, 2.5],
            [10.5, 2.5],
            [10.5, 4.5],
          ],
          { r: [0, 1.5, 1.5, 0] },
        ),
    k.poly(
      [
        [3.5, k.j(4.5, 6.5)],
        [3.5, 13.5],
        [12.5, 13.5],
        [12.5, k.j(4.5, 6.5)],
      ],
      { r: [0, 2, 2, 0] },
    ),
    k.det(k.line(6.5, k.j(7.5, 8.5), 6.5, 10.5), k.line(9.5, k.j(7.5, 8.5), 9.5, 10.5)),
  ],

  copy: (k) => [
    k.rect(5.5, 5.5, 8, 8, 2),
    k.det(
      k.poly(
        [
          [2.5, 10],
          [2.5, 2.5],
          [10, 2.5],
        ],
        { r: [0, 2, 0] },
      ),
    ),
  ],

  download: (k) => [
    k.line(7.5, 2.5, 7.5, 9.5),
    k.poly([
      [4.5, 6.5],
      [7.5, 9.5],
      [10.5, 6.5],
    ]),
    k.det(
      k.poly(
        [
          [2.5, 11],
          [2.5, 13.5],
          [12.5, 13.5],
          [12.5, 11],
        ],
        { r: [0, 2, 2, 0] },
      ),
    ),
  ],

  share: (k) => [
    k.line(7.5, 2.5, 7.5, 10),
    k.poly([
      [4.5, 5.5],
      [7.5, 2.5],
      [10.5, 5.5],
    ]),
    k.det(
      k.poly(
        [
          [2.5, 8],
          [2.5, 13.5],
          [12.5, 13.5],
          [12.5, 8],
        ],
        { r: [0, 2, 2, 0] },
      ),
    ),
  ],

  "external-link": (k) => [
    k.det(
      k.poly(
        [
          [7, 3.5],
          [2.5, 3.5],
          [2.5, 13.5],
          [12.5, 13.5],
          [12.5, 9],
        ],
        { r: [0, 2.5, 2.5, 2.5, 0] },
      ),
    ),
    k.line(7.5, 8.5, 13.5, 2.5),
    k.poly([
      [9.5, 2.5],
      [13.5, 2.5],
      [13.5, 6.5],
    ]),
  ],

  link: (k) => [
    k.path([
      ["M", 7, 4.5],
      ["L", 5.5, 4.5],
      ["A", 5.5, 7.5, 3, -90, -270],
      ["L", 7, 10.5],
    ]),
    k.path([
      ["M", 9, 4.5],
      ["L", 10.5, 4.5],
      ["A", 10.5, 7.5, 3, -90, 90],
      ["L", 9, 10.5],
    ]),
    k.line(5.5, 7.5, 10.5, 7.5),
  ],

  pencil: (k) =>
    k.rot(
      [
        k.poly(
          [
            [6.25, 1.6],
            [9.75, 1.6],
            [9.75, 11.85],
            [8, 15.1],
            [6.25, 11.85],
          ],
          { r: [1.25, 1.25, 0.4, 0.4, 0.4], closed: true },
        ),
        k.seam ? [] : k.det(k.line(6.25, 4.35, 9.75, 4.35)),
      ],
      45,
    ),

  message: (k) => {
    const a = (160 * Math.PI) / 180;
    return [
      k.path([
        ["M", 8 + 5.75 * Math.cos(a), 7.75 + 5.75 * Math.sin(a)],
        ["A", 8, 7.75, 5.75, 160, 470],
        ["L", 2.75, 13.25],
        ["Z"],
      ]),
    ];
  },

  users: (k) => {
    const a = (-65 * Math.PI) / 180;
    return [
      k.spot(k.circle(6, 5, 2), k.dot(6, 5, 2.5)),
      k.path([
        ["M", 2, 13.5],
        ["L", 2, 13],
        ["A", 6, 13, 4, 180, 360],
        ["L", 10, 13.5],
      ]),
      k.det(
        k.arc(10.5, 5, 2, -75, 75),
        k.path([
          ["M", 10.5 + 4 * Math.cos(a), 13 + 4 * Math.sin(a)],
          ["A", 10.5, 13, 4, -65, 0],
          ["L", 14.5, 13.5],
        ]),
      ),
    ];
  },

  bot: (k) => [
    k.rect(2.5, 5.5, 10, 7, 2.5),
    k.line(7.5, 2.5, 7.5, k.j(5.5, 3.5)),
    k.spot(k.det(k.line(5.5, 8.5, 5.5, 9.5), k.line(9.5, 8.5, 9.5, 9.5)), [
      k.dot(5, 9),
      k.dot(10, 9),
    ]),
  ],

  megaphone: (k) => [
    k.poly(
      [
        [2.5, 5.5],
        [7, 5.5],
        [13.5, 2.5],
        [13.5, 13.5],
        [7, 10.5],
        [2.5, 10.5],
      ],
      { r: [2, 0.5, 1, 1, 0.5, 2], closed: true },
    ),
    k.det(k.line(5.5, k.j(10.5, 12.5), 5.5, 13.5)),
  ],

  workflow: (k) => [
    k.rect(2.5, 2.5, 4, 4, 1.25),
    k.spot(k.rect(9.5, 9.5, 4, 4, 1.25), k.rect(9, 9, 5, 5, 1.75)),
    k.det(
      k.poly(
        [
          [4.5, k.j(6.5, 8.5)],
          [4.5, 11.5],
          [k.j(9.5, 7.5), 11.5],
        ],
        { r: [0, 2, 0] },
      ),
    ),
  ],

  globe: (k) => [
    k.circle(7.5, 7.5, 6),
    k.det(
      k.line(k.j(1.5, 3.5), 7.5, k.j(13.5, 11.5), 7.5),
      k.seam ? k.ellipse(7.5, 7.5, 2.5, 4) : k.ellipse(7.5, 7.5, 3, 6),
    ),
  ],

  sun: (k) => {
    const near = 5 * D;
    const far = 6 * D;
    return [
      k.spot(k.circle(7.5, 7.5, 2), k.dot(7.5, 7.5, 2.5)),
      k.line(7.5, 1.5, 7.5, 2.5),
      k.line(7.5, 12.5, 7.5, 13.5),
      k.line(1.5, 7.5, 2.5, 7.5),
      k.line(12.5, 7.5, 13.5, 7.5),
      ...[
        [1, -1],
        [1, 1],
        [-1, 1],
        [-1, -1],
      ].map(([x, y]) =>
        k.line(7.5 + x * near, 7.5 + y * near, 7.5 + x * far, 7.5 + y * far),
      ),
    ];
  },

  moon: (k) => [crescent(k, [8, 8], 6.25, [11, 4.75], 5.25)],

  monitor: (k) => [
    k.rect(1.5, 2.5, 12, 8, 2),
    k.seam ? [] : k.det(k.line(7.5, 10.5, 7.5, 13.5)),
    k.line(4.5, 13.5, 10.5, 13.5),
  ],

  layers: (k) => [
    k.spot(
      k.poly(
        [
          [8, 2],
          [13.5, 5],
          [8, 8],
          [2.5, 5],
        ],
        { r: 0.5, closed: true },
      ),
      k.poly(
        [
          [8, 1.6],
          [14.2, 5],
          [8, 8.4],
          [1.8, 5],
        ],
        { r: 0.75, closed: true },
      ),
    ),
    k.det(
      k.poly([
        [2.5, 7.75],
        [8, 10.75],
        [13.5, 7.75],
      ]),
      k.poly([
        [2.5, 10.5],
        [8, 13.5],
        [13.5, 10.5],
      ]),
    ),
  ],

  scan: (k) =>
    [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ].map(([x, y]) =>
      k.poly(
        [
          [8 - x * 5.5, 8 - y * 2.5],
          [8 - x * 5.5, 8 - y * 5.5],
          [8 - x * 2.5, 8 - y * 5.5],
        ],
        { r: [0, 2.5, 0] },
      ),
    ),

  maximize: (k) => [
    k.line(9, 7, 13.5, 2.5),
    k.poly([
      [9.5, 2.5],
      [13.5, 2.5],
      [13.5, 6.5],
    ]),
    k.line(7, 9, 2.5, 13.5),
    k.poly([
      [2.5, 9.5],
      [2.5, 13.5],
      [6.5, 13.5],
    ]),
  ],

  sparkles: (k) => [
    k.spot(
      k.path([
        ["M", 7, 3.5],
        ["Q", 8.2, 7.3, 12, 8.5],
        ["Q", 8.2, 9.7, 7, 13.5],
        ["Q", 5.8, 9.7, 2, 8.5],
        ["Q", 5.8, 7.3, 7, 3.5],
        ["Z"],
      ]),
      k.path([
        ["M", 7, 3],
        ["Q", 8.3, 7.2, 12.5, 8.5],
        ["Q", 8.3, 9.8, 7, 14],
        ["Q", 5.7, 9.8, 1.5, 8.5],
        ["Q", 5.7, 7.2, 7, 3],
        ["Z"],
      ]),
    ),
    k.det(k.line(12.5, 2.5, 12.5, 4.5), k.line(11.5, 3.5, 13.5, 3.5)),
  ],

  lock: (k) => [
    k.rect(3.5, 6.5, 9, 7, 2),
    k.seam
      ? k.arc(8, 4.5, 2.5, 180, 360)
      : k.path([
          ["M", 5.5, 6.5],
          ["L", 5.5, 5],
          ["A", 8, 5, 2.5, 180, 360],
          ["L", 10.5, 6.5],
        ]),
    k.dot(8, 10),
  ],

  bell: (k) => [
    k.path([
      ["M", 4.5, k.j(10.5, 8.5)],
      ["L", 4.5, 6],
      ["A", 8, 6, 3.5, 180, 360],
      ["L", 11.5, k.j(10.5, 8.5)],
    ]),
    k.line(2.5, 10.5, 13.5, 10.5),
    k.spot(
      k.det(k.arc(8, 12.5, 1.5, 0, 180)),
      k.path([["M", 6, 12.5], ["L", 10, 12.5], ["A", 8, 12.5, 2, 0, 180], ["Z"]]),
    ),
  ],

  contrast: (k) => [
    k.circle(7.5, 7.5, 6),
    k.spot(
      k.det(k.path([["M", 7.5, 4.5], ["A", 7.5, 7.5, 3, -90, 90], ["Z"]])),
      k.path([["M", 7.5, 4], ["A", 7.5, 7.5, 3.5, -90, 90], ["Z"]]),
    ),
  ],

  code: (k) => [
    k.poly([
      [5.75, 4.5],
      [2.25, 8],
      [6, 11.25],
    ]),
    k.poly([
      [10.25, 4.5],
      [13.75, 8],
      [10.25, 11.5],
    ]),
  ],

  terminal: (k) => [
    k.rect(2.5, 2.5, 11, 11, 2.5),
    k.poly([
      [5.25, 6.5],
      [7.25, 8.5],
      [5.25, 10.5],
    ]),
    k.det(k.line(8.75, 10.5, 10.75, 10.5)),
  ],

  rotate: (k) => {
    const a = (170 * Math.PI) / 180;
    return [
      k.path([
        ["M", 8 + 5.5 * Math.cos(a), 8 + 5.5 * Math.sin(a)],
        ["A", 8, 8, 5.5, 170, -140],
        ["L", 2.5, 6.5],
      ]),
      k.poly([
        [2.5, 2.5],
        [2.5, 6.5],
        [6.5, 6.5],
      ]),
    ];
  },

  "circle-check": (k) => [
    k.circle(8, 8, 6.5),
    k.poly([
      [5.25, 8.25],
      [7, 10],
      [10.75, 6.25],
    ]),
  ],
};

export const NAMES = Object.keys(ICONS);

/**
 * The rules an icon is allowed to break, each with its reason in a comment.
 * See check.mjs for the rules.
 */
export const ALLOW = {
  // Small by nature: a glyph as wide as its neighbors would shout.
  x: ["extent"],
  "chevron-down": ["extent"],
  "chevron-right": ["extent"],
};
