import { Fraunces, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";

// Pin to upright 400 only; Next.js disallows `axes` (such as `opsz`) when `weight` is fixed.
export const display = Fraunces({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-latin-display",
});
export const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-latin-sans",
});
export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: "normal",
  variable: "--font-latin-mono",
});
