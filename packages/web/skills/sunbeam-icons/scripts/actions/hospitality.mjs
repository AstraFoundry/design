import { score } from "./score.mjs";

// Leave clearance inside the circle as the uprights take a pulse.
// Derive the bridge from the two stems even on the off-beat.
{
  const { move } = score("hospital-circle", 2410);
  const beats = [
    [0, 10, 14, 8, 16, 12],
    [15, 9.2, 14.8, 9.4, 14.6, 12.9],
    [28, 10, 14, 6.5, 17.5, 10.65],
    [41, 9.4, 14.6, 8.7, 15.3, 12.5],
    [55, 9.75, 14.25, 6.9, 17.1, 10.87],
    [72, 9.8, 14.2, 8.36, 15.64, 12.1],
    [100, 10, 14, 8, 16, 12],
  ];
  for (const i of [1, 2])
    move(
      i === 1 ? 1 : 3,
      beats
        .map(
          (row) => row[0] + '%{d:path("M' + row[i] + " " + row[4] + "V" + row[3] + '")}',
        )
        .join(""),
    );
  move(
    4,
    beats
      .map(([t, l, r, , , y]) => t + '%{d:path("M' + l + " " + y + "H" + r + '")}')
      .join(""),
  );
  move(
    2,
    "15%{transform:scale(.9)}28%{transform:scale(1.11)}41%{transform:scale(.95)}55%{transform:scale(1.08)}72%{transform:scale(.98)}",
    12,
    12,
  );
}
{
  const { move } = score("hotel-service", 2710);
  move(
    1,
    "16%{transform:rotate(-17deg)}36%{transform:rotate(21deg)}55%{transform:rotate(-12deg)}71%{transform:rotate(7deg)}86%{transform:rotate(-3deg)}",
    12.5,
    8.5,
  );
}
