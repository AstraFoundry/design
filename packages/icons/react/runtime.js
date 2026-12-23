"use client";

import {
  createContext,
  createElement as h,
  Fragment,
  useContext,
  useId,
  useMemo,
} from "react";
import { appearance, weightScale } from "./_appearance.js";
import { shared } from "./_motion.js";

const defaults = createContext({ size: 16, strokeWidth: 1.25, animated: true });
export function IconProvider({ children, ...settings }) {
  const parent = useContext(defaults);
  return h(defaults.Provider, { value: { ...parent, ...settings } }, children);
}

// React 19 hoists and deduplicates these sheets by href, including SSR.
// Keep the host separate so the same timelines work in standalone SVG demos.
function sheet(key, css) {
  return (
    css &&
    h("style", { href: "sunbeam-icons-0.3-" + key, precedence: "sunbeam-icons" }, css)
  );
}
export function createIcon(name, source, motion) {
  const mode = source.match(/data-motion="([^"]+)"/)?.[1];
  function SymbolIcon(props) {
    const config = useContext(defaults);
    const {
      size = config.size,
      strokeWidth = config.strokeWidth,
      animated = config.animated,
      color = config.color,
      state,
      active,
      open,
      style,
      children,
      title,
      ...svg
    } = props;
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "_");
    const weight = Number(strokeWidth);
    const scale = weightScale(name, weight);
    // Markup comes exclusively from the checked-in drawings. Never interpolate
    // labels, CSS colors or arbitrary props into it. Masks must be instance-local.
    const html = useMemo(() => {
      const markup = appearance(source, name, weight);
      return {
        __html: markup
          .slice(markup.indexOf(">") + 1, -6)
          .replaceAll('id="sb-', 'id="sb-' + uid + "-")
          .replaceAll("url(#sb-", "url(#sb-" + uid + "-"),
      };
    }, [weight, uid]);
    const label = svg["aria-label"] ?? title;
    return h(
      Fragment,
      null,
      animated && sheet("shared", shared),
      animated && sheet(name, motion),
      h(
        "span",
        {
          "data-sunbeam": name,
          "data-active": active ? "" : undefined,
          "data-state": state,
          "data-still": animated ? undefined : "",
          "aria-pressed": open,
          style: { display: "contents" },
        },
        h("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 16 16",
          width: size,
          height: size,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.25 * scale,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": label || svg["aria-labelledby"] ? undefined : true,
          "aria-label": label,
          role: label ? "img" : undefined,
          ...svg,
          color,
          "data-motion": mode,
          style: { ...style, "--sb-weight": scale },
          dangerouslySetInnerHTML: html,
        }),
      ),
    );
  }
  SymbolIcon.displayName = "Sunbeam(" + name + ")";
  return SymbolIcon;
}
