import { score } from "./score.mjs";

// Keep the case, terminal and final charge level stable. Discharge toward
// the left before restoring the real level, one cell at a time.
for (const [name, count] of [
  ["battery", 3],
  ["battery-medium", 2],
  ["battery-low", 1],
]) {
  const { move, ink } = score(name, 1640);
  for (let i = 0; i < count; i++) {
    const out = (count - i - 1) * 8,
      start = 37 + 16 * i;
    move(
      i + 1,
      `${out}%{transform:none;opacity:1}${out + 14}%,${start}%{transform:scaleY(.14);opacity:.11}${start + 13}%{transform:scaleY(1.21);opacity:1}${start + 23}%{transform:none}`,
      7 + 4 * i,
      12,
    );
  }
  if (count === 1) {
    ink(
      "M11 12H15",
      "11%,47%{transform:scaleX(.17);opacity:0}26%{transform:scaleX(1);opacity:.87}",
      13,
      12,
      2,
    );
  }
}
{
  const { ink } = score("battery-empty", 1710);
  // Two requests for power with a pause before the second. No filled cell
  // remains at any point.
  ink(
    "M11 8.8V12.3",
    "3%,39%,51%,93%{opacity:0;transform:scaleY(.23)}16%,29%,67%,78%{opacity:1;transform:scaleY(1)}",
    11,
    12.3,
    1.87,
  );
  ink("M11 15V15.1", "9%,43%,59%,96%{opacity:0}19%,32%,71%,82%{opacity:1}", 11, 15, 2.12);
}
{
  const { move, ink } = score("battery-charging", 1430);
  move(
    1,
    "14%,51%{transform:scaleX(.89);opacity:.69}26%,67%{transform:scale(1.035);opacity:1}42%,83%{transform:scale(.94)}",
    11,
    12,
  );
  for (const x of [5.3, 16.7])
    ink(
      `M${x} 10V14`,
      "16%,45%,54%,86%{opacity:0;transform:scaleY(.21)}29%,69%{opacity:1;transform:scaleY(1.23)}",
      x,
      12,
      1.6,
    );
}
{
  const { move, ink } = score("battery-backup", 1500);
  move(2, "13%,48%{opacity:.12}22%,64%{opacity:1}");
  for (const x of [4.02, 10.7]) {
    ink(
      `M${x} 6.35V9.65`,
      "4%,68%{opacity:0;transform:scaleY(.09)}28%,45%{opacity:.91;transform:scaleY(1)}",
      x,
      8,
      1.15,
    );
  }
}
