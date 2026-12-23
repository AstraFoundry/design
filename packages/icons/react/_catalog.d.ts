import type { SunbeamIcon } from "./runtime.js";
export interface Item {
  name: string;
  symbol: string;
  category: string;
  zh?: string;
  tags: string;
  base?: string;
  page: number;
}
export interface Drawing {
  name: string;
  svg: string;
  Icon: SunbeamIcon;
}
export declare const items: Item[];
export declare const categories: { id: string; en: string; zh: string }[];
export declare function filterIcons(
  entries: Item[],
  filters: { category?: string; query?: string; family?: string; kind?: string },
): Item[];
export declare function loadPage(i: number): Promise<Drawing[]>;
export declare function downloadSVG(
  entry: Drawing,
  size: number,
  weight: number,
  color: string,
): string;
