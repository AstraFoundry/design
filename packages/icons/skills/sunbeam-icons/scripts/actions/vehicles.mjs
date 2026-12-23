import { score } from "./score.mjs";

// Wheels and wheel-well masks share a rigid frame. The road moves between
// the two contact patches, so even the fastest part never hides the vehicle.
for (const name of ["bus", "car", "camper-van"]) {
  const { move, ink, carry } = score(
    name,
    name === "bus" ? 1920 : name === "car" ? 1610 : 1870,
  );
  if (name === "bus") {
    // Decelerate at the stop. Open the folding door after the bus settles.
    carry(
      "23%{transform:translateX(.96px) rotate(2deg)}36%{transform:rotate(-1deg)}51%,68%{transform:none}83%{transform:translateX(-.7px)}",
      12,
      18,
    );
    ink(
      "M11 17V14H13V17",
      "26%,81%{opacity:0;transform:scaleX(.11)}42%,66%{opacity:1;transform:scaleX(1.21)}",
      12,
      16,
      1.53,
    );
  } else if (name === "car") {
    carry(
      "14%{transform:translateX(-1.12px) rotate(-2deg)}41%{transform:translateX(1.09px) rotate(2deg)}61%{transform:translate(.34px,-1.1px) rotate(-1deg)}75%{transform:translateY(.5px)}",
      12,
      16,
    );
  } else {
    // Pop the roof up while parked.
    carry(
      "18%{transform:translateX(.82px)}36%{transform:rotate(1.5deg)}48%,73%{transform:none}86%{transform:translateX(-.43px)}",
      12,
      16,
    );
    move(
      2,
      "12%,34%{transform:scaleY(.18)}51%,66%{transform:scaleY(1.24)}76%{transform:scaleY(.8)}",
      8,
      5,
    );
  }
  for (let i = 0; i < 2; i++) {
    const t = i * (name === "bus" ? 59 : 31);
    const span = name === "bus" ? 30 : 49;
    ink(
      "M8 22.11H13",
      `${t}%{opacity:0;transform:translateX(9px) scaleX(.16)}${t + span * 0.32}%{opacity:.93}${t + span * 0.65}%{opacity:.72}${t + span}%{opacity:0;transform:translateX(-8px) scaleX(.34)}`,
      10,
      22,
      1.34,
    );
  }
}
for (const name of ["bus-front", "car-front", "car-taxi-front"]) {
  const bus = name === "bus-front",
    taxi = name === "car-taxi-front";
  const { move, ink } = score(name, bus ? 1850 : 1510);
  // Signal, then sweep the windscreen. The taxi roof light comes on first.
  for (const i of [0, 1]) {
    const t = taxi ? 19 : bus ? 14 * i : 0;
    move(
      i + 2,
      `${t}%{transform:none}${t + 9}%,${t + 39}%{transform:scale(.49);opacity:.25}${t + 21}%,${t + 52}%{transform:scale(1.38);opacity:1}${t + 66}%{transform:none}`,
    );
  }
  if (taxi) {
    move(
      4,
      "13%{transform:scaleY(.24);opacity:.33}28%{transform:scaleY(1.09);opacity:1}41%{transform:scaleY(.87)}",
      12,
      4,
    );
  } else {
    const y = bus ? 9 : 8;
    ink(
      `M12 ${y}l-3.1 -1.1`,
      "7%{opacity:0;transform:rotate(0deg)}18%,73%{opacity:.96}43%,48%{transform:rotate(140deg)}86%{transform:none;opacity:0}",
      12,
      y,
      1.49,
    );
  }
}
{
  const { move, ink } = score("car-battery", 1660);
  move(2, "13%,47%{transform:scaleY(.62)}26%,59%{transform:scaleY(1.14)}", 12, 8);
  move(1, "16%,51%{opacity:.26}33%,68%{opacity:1}");
  ink(
    "M13.54 2L10.8 4.9H13.2L11 7",
    "9%,42%,84%{opacity:0;transform:scale(.36)}23%,58%{opacity:1;transform:scale(1)}",
    12,
    4.5,
    1.52,
  );
}
{
  const { move, ink } = score("car-key", 1500);
  // The blade turns edge on. The tooth passes from one side to the other.
  const blade = (x) => `d:path("M12 13L12 22M12 19L${x} 19")`;
  move(
    2,
    `0%,100%{${blade(15.5)}}18%,56%{${blade(13)}}35%,40%{${blade(8.5)}}76%{${blade(15.9)}}`,
  );
  move(1, "14%,52%{transform:scale(.62)}31%,69%{transform:scale(1.32)}");
  for (const side of [-1, 1])
    ink(
      `M${12 + side * 8} 5q${side * 1.8} 2.5 0 5`,
      "31%,78%{opacity:0;transform:scaleY(.11)}51%{opacity:.93;transform:scaleY(1.32)}",
      12,
      7.5,
      1.59,
    );
}
{
  const { move, ink } = score("canoe", 2030);
  // Pull the blade down to the waterline, draw it aft and feather it back.
  move(
    [1, 2],
    "14%{transform:translate(-1.14px,.68px) rotate(-2deg)}37%{transform:translate(1px,1px) rotate(39deg)}56%{transform:translate(-3px,1.6px) rotate(34deg)}77%{transform:translate(-2px,-.4px) rotate(7deg)}",
    9,
    8,
  );
  move(
    3,
    "18%{transform:rotate(-2deg)}46%{transform:translateY(1px) rotate(3deg)}67%{transform:translateY(-.31px) rotate(-1deg)}",
    12,
    15,
  );
  ink(
    "M4 22.5q2 -.68 4 0t4 0",
    "32%,86%{opacity:0;transform:translateX(3px) scaleX(.24)}54%{opacity:1;transform:translateX(-1.27px)}",
    8,
    21,
    1.4,
  );
}
