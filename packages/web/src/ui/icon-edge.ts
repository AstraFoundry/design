import { Children, type ReactNode } from "react";

/**
 * Marks whether a control's first/last meaningful child is plain text or a
 * number so CSS can apply asymmetric icon padding only on the edge that
 * actually holds an icon (CSS :first-child / :last-child ignore text nodes).
 */
export function iconEdgeProps(children: ReactNode): {
  "data-text-start"?: "";
  "data-text-end"?: "";
} {
  const nodes = Children.toArray(children).filter(
    (n) =>
      n !== null &&
      n !== undefined &&
      typeof n !== "boolean" &&
      !(typeof n === "string" && n.trim() === ""),
  );
  if (nodes.length === 0) return {};
  const isText = (n: ReactNode) => typeof n === "string" || typeof n === "number";
  const props: { "data-text-start"?: ""; "data-text-end"?: "" } = {};
  if (isText(nodes[0])) props["data-text-start"] = "";
  if (isText(nodes[nodes.length - 1])) props["data-text-end"] = "";
  return props;
}
