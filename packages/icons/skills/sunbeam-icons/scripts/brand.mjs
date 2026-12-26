// The two halves of Sunbeam's mark share a contour and a half-turn.
export const slice = "M84 4H50C27 4 12 18 12 39C12 47 15 54 20 61L62 37C78 28 84 19 84 4Z";

export const mark = `<svg aria-hidden="true" viewBox="0 0 100 100" fill="currentColor" width="26" height="26">
  <path d="${slice}"/>
  <path d="${slice}" transform="rotate(180 50 50)"/>
</svg>`;

// At tab size the two halves move apart to keep the diagonal gap open.
export const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#14110f">
  <style>
    @media (prefers-color-scheme: dark) {
      svg { fill: #faf8f5; }
    }
  </style>
  <path d="${slice}" transform="translate(-0.7 -1.3)"/>
  <path d="${slice}" transform="rotate(180 50 50) translate(-0.7 -1.3)"/>
</svg>`;

export const faviconLink = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(favicon)}">`;
