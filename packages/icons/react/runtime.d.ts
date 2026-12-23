import type { ComponentType, ReactNode, SVGProps } from "react";
export interface IconDefaults {
  size?: number | string;
  color?: string;
  /** Nominal weight on a 16-unit grid. Range 0.85–1.5. */
  strokeWidth?: number;
  animated?: boolean;
}
export interface IconProps
  extends
    IconDefaults,
    Omit<
      SVGProps<SVGSVGElement>,
      keyof IconDefaults | "children" | "dangerouslySetInnerHTML"
    > {
  title?: string;
  state?: "idle" | "pending" | "complete" | "error";
  active?: boolean;
  open?: boolean;
}
export type SunbeamIcon = ComponentType<IconProps>;
export declare function IconProvider(
  props: IconDefaults & { children?: ReactNode },
): ReactNode;
