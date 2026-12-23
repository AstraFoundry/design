// Evaluated inside Chromium by generate_go.py. Bake SVG presentation
// attributes from the browser's interpolated CSS, including path morphs.
() => {
  const hosts = [...document.querySelectorAll("[data-sunbeam]")];
  document.getAnimations();
  for (const host of hosts)
    if (!/^(mickey|michelin-bib-gourmand|pacman)$/.test(host.dataset.sunbeam))
      host.dataset.active = "";
  const round = (n) => +n.toFixed(4);
  return hosts.map((host) => {
    const svg = host.firstElementChild;
    const animations = host.getAnimations({ subtree: true });
    const duration = Math.round(
      Math.max(0, ...animations.map((a) => a.effect.getComputedTiming().endTime)),
    );
    const copy = svg.cloneNode(true);
    const nodes = [svg, ...svg.querySelectorAll("*")],
      clones = [copy, ...copy.querySelectorAll("*")];
    for (const el of clones)
      for (const key of el.getAttributeNames())
        if (key.startsWith("data-") || key === "style" || key === "pathLength")
          el.removeAttribute(key);
    const frames = [copy.outerHTML];
    const tracks = animations.map((anim) => {
      anim.pause();
      const el = anim.effect.target;
      const target = clones[nodes.indexOf(el)];
      const keys = new Set(
        anim.effect
          .getKeyframes()
          .flatMap(Object.keys)
          .filter(
            (k) =>
              !["offset", "computedOffset", "easing", "composite"].includes(k) &&
              !k.startsWith("--"),
          ),
      );
      if (keys.has("strokeDashoffset")) keys.add("strokeDasharray");
      return () => {
        const style = getComputedStyle(el);
        for (const key of keys) {
          let val = style[key];
          if (key === "transform" || key.startsWith("offset")) {
            const { a, b, c, d, e, f } = el.parentElement.getCTM
              ? el.parentElement.getCTM().inverse().multiply(el.getCTM())
              : new DOMMatrix(style.transform === "none" ? undefined : style.transform);
            val = "matrix(" + [a, b, c, d, e, f].map(round).join(" ") + ")";
          } else if (key === "d") val = val.slice(6, -2);
          else if (key.startsWith("strokeDash")) {
            const scale = el.hasAttribute("pathLength")
              ? el.getTotalLength() / el.pathLength.baseVal
              : 1;
            if (val !== "none")
              val = val
                .split(/[, ]+/)
                .map((x) => round(parseFloat(x) * scale))
                .join(" ");
          } else if (
            ["opacity", "strokeWidth", "strokeOpacity", "fillOpacity"].includes(key)
          )
            val = round(parseFloat(val.replace("calc(", "")));
          else if (key === "fill" || key === "stroke") {
            if (val === "rgb(0, 0, 0)") val = "currentColor";
          } else throw Error("Unexpected key " + key);
          target.setAttribute(
            (key.startsWith("offset") ? "transform" : key).replace(
              /[A-Z]/g,
              (k) => "-" + k.toLowerCase(),
            ),
            val,
          );
        }
      };
    });
    const count = Math.ceil((duration * 24) / 1000);
    for (let i = 0; i < count; i++) {
      for (const a of animations) a.currentTime = (duration * i) / count;
      for (const sample of tracks) sample();
      frames.push(copy.outerHTML);
    }
    if (duration && host.dataset.sunbeam === "folder") {
      for (const a of animations) a.currentTime = duration;
      for (const sample of tracks) sample();
      frames.push(copy.outerHTML);
    }
    return { duration, frames };
  });
};
