// Animate a whole drawing as one unit to keep its masked joins together.
// A status mark moves by itself, leaving the host glyph in place.
const poses = {
  lift: "40%{transform:translateY(-4.5%)}75%{transform:translateY(.875%)}",
  press: "38%{transform:scale(.87)}73%{transform:scale(1.04)}",
  beat: "25%{transform:scale(1.09)}46%{transform:scale(.97)}68%{transform:scale(1.05)}",
  rotate: "65%{transform:rotate(23deg)}85%{transform:rotate(-4deg)}",
  shake: "25%,65%{transform:translateX(-3.25%)}45%,80%{transform:translateX(3.25%)}",
  wiggle:
    "24%{transform:rotate(-9deg)}54%{transform:rotate(7deg)}78%{transform:rotate(-3deg)}",
  badge: "0%{opacity:0;transform:scale(.38)}65%{opacity:1;transform:scale(1.08)}",
  left: "42%{transform:translateX(-4.875%)}",
  right: "42%{transform:translateX(4.875%)}",
  up: "42%{transform:translateY(-4.875%)}",
  down: "42%{transform:translateY(4.875%)}",
};
export function collectionMotion(preview) {
  const keys = Object.entries(poses)
    .map(([k, v]) => "@keyframes sb-set-" + k + "{" + v + "}")
    .join("\n");
  const apply = (trigger) => {
    const target = "[data-sunbeam]" + preview + trigger + " > svg";
    return Object.keys(poses)
      .map((k) => {
        const part = k === "badge" ? " > [data-mark]" : "";
        return (
          target +
          '[data-motion="' +
          k +
          '"]' +
          part +
          "{transform-box:view-box;transform-origin:" +
          (part ? "12px 12px" : "50% 50%") +
          ";animation:sb-set-" +
          k +
          " 540ms ease-in-out}"
        );
      })
      .join("\n");
  };
  const ink = (trigger) =>
    "[data-sunbeam]" + trigger + ' > svg[data-motion="ink"] [data-ink]';
  const selectors = [
    ink(preview + ":is(:focus-visible,[data-active])"),
    ink('[data-state="complete"]:not([data-still])') + '[data-ink^="check"]',
    ink('[data-state="error"]:not([data-still])') + '[data-ink^="x"]',
  ].join(",\n");
  const write =
    "{--sb-run:1.3;stroke-dasharray:1.3 1.3;animation:sb-ink var(--sb-time,390ms) cubic-bezier(.32,.1,.55,1) var(--sb-delay,0ms) both}";
  return `${keys}
svg[data-motion] [data-ink^="x"]{--sb-time:185ms}
svg[data-motion] [data-ink="x1"]{--sb-delay:230ms}
svg[data-motion] [data-ink="check1"]{--sb-delay:210ms}
${apply(":is(:focus-visible,[data-active])")}
${selectors}${write}
@media (hover:hover){
${apply(":hover")}
${ink(preview + ":hover")}${write}
}`;
}
