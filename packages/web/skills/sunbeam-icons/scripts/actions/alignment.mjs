import { score } from "./score.mjs";

// Text alignment. Start from a ragged paragraph and snap lines to the
// requested edge. The anchors are measured in the original 24-unit grid.
for (const mode of ["center", "justify", "left", "right"]) {
  const { move } = score("align-" + mode, 1350);
  for (let i = 0; i < 4; i++) {
    const lag = [0, 5, 9, 12][i];
    const short = i % 2 === 1 && mode !== "justify";
    const anchor = mode === "right" ? 21 : mode === "center" ? 12 : 3;
    const offset =
      mode === "justify"
        ? 0
        : mode === "center"
          ? short
            ? -3.3
            : 1.9
          : mode === "left"
            ? short
              ? 6
              : 3
            : short
              ? -6
              : -3;
    const width = short ? 1 : [0.71, 0.4, 0.84, 0.63][i];
    move(
      i + 1,
      `${lag}%{transform:none}${lag + 23}%,${lag + 34}%{transform:translateX(${offset}px) scaleX(${width})}${lag + 54}%{transform:translateX(${-offset * 0.047}px) scaleX(1.01)}${lag + 71}%{transform:none}`,
      anchor,
      3 + 6 * i,
    );
  }
}

// Object alignment uses a stationary rail, perpendicular to the motion.
// The long object already fills its available span. Shorten it at the
// anchored end before the other object arrives, then restore its length.
for (const axis of ["horizontal", "vertical"]) {
  const dim = axis === "horizontal" ? "Y" : "X";
  const along = (value) => `translate${dim}(${value}px)`;
  for (const side of ["start", "center", "end"]) {
    const { move } = score("align-" + side + "-" + axis, 1280);
    const delta = { start: 6, end: -6, center: 3.35 }[side];
    const pivot = { start: 22, end: 2, center: 12 }[side];
    const props = (scale, n) => `transform:${along(n)} scale${dim}(${scale})`;
    move(
      2,
      `22%,28%{${props(0.68, side === "center" ? -2.5 : 0)}}54%{${props(1, 0)}}63%{${props(0.97, 0)}}81%{${props(1, 0)}}`,
      pivot,
      pivot,
    );
    move(
      3,
      `10%{transform:none}32%,39%{transform:${along(delta)}}65%{transform:${along(-delta * 0.06)}}82%{transform:none}`,
    );
    move(1, "19%,32%{opacity:.32}57%{opacity:1}67%{opacity:.55}78%{opacity:1}");
  }
  for (const mode of ["distribute-center", "justify-center", "space-between"]) {
    const { move } = score("align-" + axis + "-" + mode, 1390);
    const line = axis === "horizontal" ? "X" : "Y";
    const distance =
      mode === "space-between" ? 2.5 : mode === "justify-center" ? 2 : 2.25;
    for (const i of [0, 1]) {
      const travel = distance * (i ? -1 : 1);
      const lag = i * 7;
      const step = `${lag}%{transform:none}${lag + 27}%,${lag + 39}%{transform:translate${line}(${travel}px)}${lag + 67}%{transform:none}${lag + 76}%{transform:translate${line}(${travel * 0.08}px)}${lag + 86}%{transform:none}`;
      if (mode === "distribute-center") move([1 + i, 3 + i], step);
      else move((mode === "space-between" ? 3 : 2) + i, step);
    }
    if (mode !== "distribute-center")
      move(mode === "justify-center" ? 1 : [1, 2], "30%{opacity:.26}66%{opacity:1}");
  }
}
