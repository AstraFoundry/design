// Parts are numbered after nested arrays are flattened. The two header
// controls stay at full contrast. Only the divider takes the secondary tone.
export default {
  "browser-window": {
    icon: (k) => [
      k.rect(2.5, 2.5, 11, 11, 2.5),
      k.det(k.line(2.85, 7.5, 13.15, 7.5)),
      k.dot(5.5, 5, 0.75),
      k.dot(8.5, 5, 0.75),
    ],
    frame: [0, 1, 2, 3],
    joins: [1],
  },
};
