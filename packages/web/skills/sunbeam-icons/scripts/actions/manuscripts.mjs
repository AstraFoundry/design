import { family } from "./badges.mjs";
family("file", "star sync");
family(
  "file-spreadsheet",
  "clock down heart info lock minus plus right search sparkle star sync up x",
);
{
  // Write a line in uneven bursts, lift the caret for carriage return
  // and blink it once on the second line. Use the same endpoint for
  // the text and the caret so the gap survives interpolation.
  const { move, ink } = family(
    "file-text",
    "ai alert bolt check clock code cog dollar down exclamation heart info lock minus pause pin plus question right search share spark sparkle star sync up",
    {
      drawing:
        '<path d="M7.27 14.04H4.65Q2.02 14.04 2.02 11.41V4.59Q2.02 1.96 4.65 1.96H7.57Q8.28 1.96 8.81 2.49L12.07 5.75Q12.59 6.27 12.59 7.22"/><path d="M4.42 6.79H8.32"/><path d="M4.42 10.32H5.93"/>',
    },
  );
  const typing = [
    [0, 8.32, 5.93, 0, 0],
    [12, 4.42, 4.42, 0, 0],
    [17, 4.42, 4.42, 0, 1],
    [25, 5.92, 4.42, 0, 1],
    [31, 6.11, 4.42, 0, 1],
    [39, 8.32, 4.42, 0, 1],
    [44, 8.32, 4.42, 0, 0],
    [48, 8.32, 4.42, 1, 0],
    [53, 8.32, 4.42, 1, 1],
    [60, 8.32, 5.25, 1, 1],
    [69, 8.32, 5.93, 1, 1],
    [74, 8.32, 5.93, 1, 0],
    [81, 8.32, 5.93, 1, 1],
    [87, 8.32, 5.93, 1, 0],
    [100, 8.32, 5.93, 1, 0],
  ];
  const baseline = [6.79, 10.32];
  for (const [i, y] of baseline.entries())
    move(
      i + 2,
      typing
        .map(
          ([t, ...vals]) =>
            `${t}%{d:path("M4.42 ${y}H${vals[i]}");opacity:${vals[i] === 4.42 ? 0 : 1}}`,
        )
        .join(""),
    );
  ink(
    "M0 -1V1",
    typing
      .map(
        ([t, a, b, line, alpha]) =>
          `${t}%{transform:translate(${(line ? b : a) + 1.48}px,${baseline[line]}px);opacity:${alpha}}`,
      )
      .join(""),
    0,
    0,
    0.86,
  );
}
