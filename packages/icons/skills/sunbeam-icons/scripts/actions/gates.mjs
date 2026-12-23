import { pose } from "./score.mjs";

// Pulse the upper input, then both, then neither. Only drive the
// output when the gate is high. An inverter has just one input.
const gates = {
  and: (a, b) => a && b,
  nand: (a, b) => !(a && b),
  or: (a, b) => a || b,
  nor: (a, b) => !(a || b),
  xor: (a, b) => a !== b,
  xnor: (a, b) => a === b,
  buffer: (a) => a,
  not: (a) => !a,
};
const round = (x) => +x.toFixed(3);
for (const [name, evaluate] of Object.entries(gates)) {
  const unary = evaluate.length === 1;
  const inverse = name.startsWith("n") || name === "xnor";
  const curved = name.endsWith("or");
  const extra = name.startsWith("x");
  const left = curved ? (extra ? 8 : 7) : inverse ? 5.5 : 7;
  const wire = left + (curved ? 1 : 0) - (extra ? 3 : 0);
  const tip = inverse ? 15 : 17;
  const output = tip + (inverse ? 4 : 0);
  const clock = unary
    ? [
        [9, true],
        [41, false],
        [69, true],
      ]
    : [
        [5, true, false],
        [35, true, true],
        [65, false, false],
      ];
  const stages = [[0, 0]];
  for (const [t, a, b] of clock)
    stages.push(
      [t + 5, 0],
      [t + 12, -1],
      [t + 19, evaluate(a, b) ? 1 : 0.38],
      [t + 26, 0],
    );
  stages.push([100, 0]);
  const { dot } = pose("logic-" + name, 3020, stages, (v) => {
    const l = round(left + 0.87 * v),
      r = round(tip + (inverse ? 0.98 : 1.72) * v);
    const h = round(7 + 1.25 * v);
    const body = unary
      ? `M${l} ${12 - h}L${r} 12L${l} ${12 + h}Z`
      : curved
        ? `M${l} 5Q${r - 1} 6 ${r} 12Q${r - 1} 18 ${l} 19Q${l + 2.45} 12 ${l} 5Z`
        : `M${l} ${12 - h}h2Q${r} ${12 - h} ${r} 12Q${r} ${12 + h} ${l + 2} ${12 + h}H${l}Z`;
    const inlet = round(wire + 0.87 * v);
    const lead = unary ? `M2 12H${inlet}` : `M2 9H${inlet}M2 15H${inlet}`;
    const bubble = inverse ? `M${r} 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0` : "";
    const arc = extra ? `M${l - 3} 5q2.45 7 0 14` : "";
    return [body, lead, `M22 12H${r + (inverse ? 4 : 0)}` + bubble + arc];
  });
  function pulse(x, y, dx, t) {
    dot(
      x,
      y,
      1.67,
      `${t}%{opacity:0;transform:none}${t + 3}%{opacity:1;transform:none}${t + 8}%{opacity:1;transform:translateX(${dx}px)}${t + 11}%,100%{opacity:0;transform:translateX(${dx}px)}`,
    );
  }
  for (const [t, a, b] of clock) {
    if (a) pulse(2.4, unary ? 12 : 9, wire - 3.5, t);
    if (b) pulse(2.4, 15, wire - 3.5, t);
    if (evaluate(a, b)) pulse(output, 12, 21.65 - output, t + 16);
  }
}
