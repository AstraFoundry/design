import { score, trace } from "./score.mjs";

for (const horizontal of [true, false]) {
  const { move } = score(horizontal ? "flip-horizontal" : "flip-vertical", 2420);
  const axis = horizontal ? "X" : "Y";
  // Turn edge-on, exchange sides while hidden, then open the
  // mirrored triangle. Keep the hinge in place throughout.
  for (const [j, part] of [2, 3].entries()) {
    const t = 8 + j * 9;
    // Fold about the near edge so no paint ever touches the rule.
    const frames = [
      [0, 1, 1],
      [t, 1.13, 1],
      [t + 14, 0.43, 1],
      [t + 18, 0.1, 0],
      [t + 20, -0.1, 0],
      [t + 26, -0.61, 1],
      [t + 42, -1.14, 1],
      [t + 59, -0.86, 1],
      [100, -1, 1],
    ];
    move(
      part,
      frames
        .map(([at, k, opacity]) => {
          const sign = j ? -1 : 1;
          const dx = sign * (Math.sign(k) - k) * 4;
          return `${at}%{opacity:${opacity};transform:translate${axis}(${dx}px) scale${axis}(${k})}`;
        })
        .join(""),
      12,
      12,
    );
  }
}

for (const align of ["left", "right", "center", "none"]) {
  const { move, ink } = score("float-" + align, 2520);
  const center = align === "center",
    none = align === "none";
  // Lay out lines on both sides of the same six-unit picture.
  // At an edge, collapse the empty line before its ends reverse.
  const start = align === "right" ? 14 : center ? 9 : 4;
  const layout = none
    ? [
        [0, 4, 1],
        [19, 4, 0.81],
        [44, 7.2, 1.61],
        [66, 10.5, 1.35],
        [82, 8.3, 0.92],
        [100, 4, 1],
      ]
    : center
      ? [
          [0, 9, 1],
          [21, 4, 1],
          [39, 7, 1],
          [63, 14, 1],
          [83, 8.27, 1],
          [100, 9, 1],
        ]
      : [
          [0, 4, 1],
          [21, 9, 1],
          [45, 14, 1],
          [59, 14, 1],
          [76, 7.5, 1],
          [88, 4, 1],
          [100, 4, 1],
        ];
  const beats = layout.map(([t, x, a]) => [t, start === 14 ? 18 - x : x, a]);
  move(
    1,
    beats
      .map(([t, x, a]) => `${t}%{transform:translateX(${x - start}px) scaleX(${a})}`)
      .join(""),
    start,
    8,
  );
  if (!none) {
    for (const left of [true, false]) {
      for (const [j, y] of [7, 11].entries()) {
        const poses = beats
          .map(([t, x]) => {
            const width = left ? x - 8 : 10 - x;
            const end = left ? x - 4 : x + 10;
            const outer = left ? Math.min(4, end) : Math.max(20, end);
            return `${t}%{opacity:${width < 0 ? 0 : 1};d:path("M${outer} ${y}H${end}")}`;
          })
          .join("");
        if (center || left === (start === 14)) move((center && !left ? 4 : 2) + j, poses);
        else ink(`M4 ${y}h6`, poses, 12, 8, 2.0833);
      }
    }
  }
  const first = center ? 6 : none ? 2 : 4;
  for (const j of [0, 1]) {
    const t = 14 + j * 11;
    move(
      first + j,
      `${t}%{transform:none}${t + 17}%{transform:scaleX(${none ? 0.52 : 0.76})}${t + 39}%{transform:scaleX(${none ? 0.93 : 0.46})}${t + 64}%{transform:none}`,
      start === 14 ? 20 : 4,
      15 + j * 4,
    );
  }
}
{
  const { move } = score("flood", 2620);
  // Both rows rise together. Retract the walls above the crest.
  const tide = [
    [0, 0, 0],
    [18, 0.91, -1.17],
    [39, -2.18, 1.68],
    [58, -3.79, -0.94],
    [78, -1.63, 1.22],
    [100, 0, 0],
  ];
  move(
    2,
    tide
      .map(
        ([t, y]) => `${t}%{d:path("M6 7.75V${12 + y * 1.02}M18 ${12 + y * 1.02}V7.75")}`,
      )
      .join(""),
  );
  for (const i of [3, 4])
    move(
      i,
      tide
        .map(
          ([t, y, x]) => `${t}%{transform:translate(${i === 3 ? x : x * 0.64}px,${y}px)}`,
        )
        .join(""),
    );
}
{
  const { move } = score("focus-auto", 2340);
  for (const [i, x, y] of [
    [1, -1, -1],
    [2, -1, 1],
    [3, 1, -1],
    [4, 1, 1],
  ]) {
    move(
      i,
      `17%{transform:translate(${1.61 * x}px,${1.61 * y}px)}36%{transform:translate(${-2.04 * x}px,${-1.72 * y}px)}51%{transform:translate(${x * 0.62}px,${y * 0.91}px)}68%,79%{transform:translate(${-x * 1.51}px,${-y * 1.24}px)}`,
    );
  }
  move(
    [5, 6],
    "16%{transform:scale(1.26)}34%{transform:scale(.79)}53%{transform:scale(1.09)}69%{transform:scale(.89)}",
    12,
    12,
  );
}
{
  const { move } = score("fold", 2290);
  for (const s of [-1, 1]) {
    move(
      s < 0 ? 1 : 2,
      `16%{transform:translateY(${s * 1.84}px)}35%{transform:translateY(${-s * 0.94}px) scaleY(.57)}53%{transform:translateY(${s * 0.59}px)}68%{transform:translateY(${-s * 0.74}px) scaleY(.69)}84%{transform:translateY(${s * 0.45}px)}`,
      12,
      12 + s * 3,
    );
  }
  for (const [j, x] of [4, 9, 14, 19].entries()) {
    const s = j < 2 ? 1 : -1;
    move(
      j + 3,
      `19%{transform:none}37%{transform:translateX(${s * (j === 0 || j === 3 ? 3.24 : 0.41)}px) scale(.67)}55%{transform:none}69%{transform:translateX(${s * 1.25}px) scale(.77)}`,
      x,
      12,
    );
  }
}

for (const name of ["arrow-right", "root", "stats"]) {
  const { move } = score("folder-" + name, 2410);
  const stats = name === "stats";
  // Retract the top and left edges. The bottom right corner stays put.
  const stops = [
    [0, 0, 0],
    [19, 0.61, 1.03],
    [39, 2.42, 2.14],
    [56, 1.68, 1.42],
    [72, 2.17, 1.73],
    [88, 0.24, 0.19],
    [100, 0, 0],
  ];
  move(
    name === "root" ? 3 : 1,
    stops
      .map(([t, x, y]) => {
        const tab = `H${9 + x}l3 3H19a2 2 0 0 1 2 2`;
        const left = `H${5 + x}a2 2 0 0 1 -2 -2V${6 + y}a2 2 0 0 1 2 -2`;
        const d = stats
          ? `M10.25 19${left}${tab}V12`
          : `M${5 + x} ${4 + y}${tab}V17a2 2 0 0 1 -2 2${left}`;
        return `${t}%{d:path("${d}")}`;
      })
      .join(""),
  );
  if (stats) {
    trace(move, 2, 18, 43);
    move(
      3,
      "12%,54%{opacity:0;transform:translate(-3px,3px) scale(.38)}68%{opacity:1;transform:scale(1.17)}81%{transform:none}",
      22,
      17,
    );
  } else if (name === "root") {
    move(
      1,
      stops
        .map(
          ([t, x, y]) =>
            `${t}%{transform:translate(${x}px,${0.67 * y}px) scale(${1 - 0.1 * x})}`,
        )
        .join(""),
      12,
      13,
    );
    move(
      2,
      stops
        .map(([t, x, y]) => `${t}%{d:path("M${12 + x} ${15 + 0.67 * y - 0.2 * x}V19")}`)
        .join(""),
    );
  } else {
    move(
      [2, 3],
      "14%{transform:translateX(-.77px)}41%{transform:translate(3.05px,1.07px) scale(.9)}54%{transform:translate(1.41px,.72px)}68%{transform:translate(2.84px,.82px) scale(.91)}86%{transform:none}",
      12,
      13,
    );
  }
}
{
  const { move, ink } = score("forms", 2540);
  // Move the insertion caret one character at a time. Transfer each
  // dot across the four-unit gap only while it is fully hidden.
  const cursor = [
    [0, 9],
    [16, 9],
    [31, 13],
    [45, 13],
    [59, 17],
    [69, 17],
    [81, 13],
    [93, 9],
    [100, 9],
  ];
  move(
    [1, 2],
    cursor.map(([t, x]) => `${t}%{transform:translateX(${x - 9}px)}`).join(""),
  );
  move(
    3,
    cursor
      .map(
        ([t, x]) =>
          `${t}%{d:path("M${Math.min(20, x + 4)} 7H20a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1H${Math.min(20, x + 4)}")}`,
      )
      .join(""),
  );
  move(
    4,
    cursor
      .map(
        ([t, x]) =>
          `${t}%{d:path("M${x - 4} 7H4a1 1 0 0 0 -1 1v8a1 1 0 0 0 1 1H${x - 4}")}`,
      )
      .join(""),
  );
  for (const j of [0, 1]) {
    const t = 8 + 29 * j,
      u = 90 - 12 * j;
    move(6 - j, `${t}%{opacity:1}${t + 8}%,${u + 3}%{opacity:0}${u + 10}%{opacity:1}`);
    ink(
      `M${9 + j * 4} 12h.01`,
      `${t + 21}%{opacity:0}${t + 29}%,${u - 16}%{opacity:1}${u - 9}%{opacity:0}`,
      9,
      12,
      2.0833,
    );
  }
}
{
  const { move, dot } = score("fountain", 2590);
  for (const i of [3, 4, 1, 2]) {
    const t = 7;
    move(
      i,
      `${t}%{transform:none}${t + 14}%{transform:scaleY(.81)}${t + 32}%{transform:scaleY(1.06)}${t + 47}%{transform:scaleY(.86)}${t + 66}%{transform:none}`,
      12,
      16,
    );
  }
  for (const s of [-1, 1]) {
    const t = s < 0 ? 46 : 52;
    dot(
      12 + s * 7,
      11,
      0.85,
      `${t}%{opacity:0}${t + 7}%{opacity:1;transform:translateY(1.76px)}${t + 19}%{opacity:0;transform:translateY(4.7px)}`,
    );
  }
}
{
  const { move } = score("freeze-column", 2380);
  // Expose another column and pin it. Stretch the hatch marks with
  // the divider while their opposite ends stay against the frame.
  const widths = [
    [0, 9],
    [19, 7.18],
    [44, 14.8],
    [61, 13.22],
    [74, 14.07],
    [100, 9],
  ];
  move(4, widths.map(([t, x]) => `${t}%{transform:translateX(${x - 9}px)}`).join(""));
  for (const [j, y] of [9.5, 4, 15].entries()) {
    const end = j === 2 ? 4 : 3;
    move(
      j + 1,
      widths
        .map(([t, x]) => `${t}%{d:path("M${x} ${y}L${end} ${y + 9 - end}")}`)
        .join(""),
    );
  }
}
