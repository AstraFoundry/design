import { score, trace } from "./score.mjs";

function basket(mark) {
  const { move } = score("basket-" + mark, 2740);
  const first = ["flame", "key", "spark"].includes(mark) ? 3 : 1;
  // Rock the handles around their contact points at the rim.
  for (const [i, x, s, t] of [
    [first, 16.333, -1, 0],
    [first + 1, 7.667, 1, 5],
  ]) {
    move(
      i,
      `${12 + t}%{transform:rotate(${s * 19}deg)}${31 + t}%{transform:rotate(${-s * 41}deg)}${49 + t}%{transform:rotate(${s * 12}deg)}${70 + t}%{transform:rotate(${-s * 27}deg)}`,
      x,
      8,
    );
  }
  return move;
}
trace(basket("bolt"), 5, 22, 31);
