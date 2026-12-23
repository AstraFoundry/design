// A single translucent paint pass keeps crossings at the same opacity as
// the rest of the secondary ink. Work on our generated SVG fragments only:
// definitions are never painted, and every visible node is a group or shape.
export function compositeTone(body, tone) {
  if (!tone) return body;
  const end = body.lastIndexOf("</defs>");
  const start = end < 0 ? 0 : end + 7;
  const art = body.slice(start);
  const marker = 'opacity="' + tone + '"';
  const first = art.indexOf(marker);
  if (first < 0 || first === art.lastIndexOf(marker)) return body;

  // Find the siblings at the first fork between detail paths. Keep each
  // whole branch, including its local transform, mask and animation hooks.
  const root = [];
  const stack = [root];
  for (const [tag] of art.matchAll(/<[^>]+>/g)) {
    if (tag === "</g>") {
      const children = stack.pop();
      const group = stack.at(-1).at(-1);
      group.text += combine(children) + tag;
      group.detail ||= children.length > 0 && children.every((child) => child.detail);
    } else {
      stack.at(-1).push({ text: tag, detail: tag.includes(marker) });
      if (!tag.endsWith("/>")) stack.push([]);
    }
  }
  if (stack.length !== 1) throw Error("Unbalanced SVG groups");
  return body.slice(0, start) + combine(root, true);

  function combine(nodes, outer = false) {
    const details = nodes.filter((n) => n.detail);
    const join = (parts) => parts.map((n) => n.text).join("");
    if (!details.length || (!outer && details.length === nodes.length))
      return join(nodes);
    const paths = join(details)
      .replaceAll(" stroke-" + marker, "")
      .replaceAll(" fill-" + marker, "")
      .replaceAll(" " + marker, "");
    const layer = "<g " + marker + ">" + paths + "</g>";
    // Every sibling uses currentColor, so interleaved detail paths can
    // share one layer without changing the color of the main strokes.
    return nodes.map((n) => (n === details[0] ? layer : n.detail ? "" : n.text)).join("");
  }
}

export function checkTone(svg, tone) {
  const ink = svg.split("</defs>").at(-1);
  const attr = 'opacity="' + tone + '"';
  // Unlike group opacity, inherited stroke/fill opacity is applied per child.
  const inherited = /<g\b[^>]* (?:stroke|fill)-opacity=/.test(ink);
  if (inherited || ink.indexOf(attr) !== ink.lastIndexOf(attr))
    throw Error(
      "tone / composite secondary strokes once, outside their masks and motion",
    );
}
