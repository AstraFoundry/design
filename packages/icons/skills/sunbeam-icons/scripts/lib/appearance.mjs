// Optical limits from comparing separate ink regions and counters at 96px.
// Entries only constrain the affected side of the default weight. Interpolate
// across the entire control travel so there is no dead zone at either end.
export const limits = { thin: {}, bold: {} };
for (const [edge, names] of [
  [0.9, "heatmap radio-off snowboarding stretching"],
  [1, "brain-ai home-link search-sparkle waterpolo"],
  [
    1.1,
    "a-arrow-down a-arrow-up gymnastics space-station truck-alert truck-check truck-clock truck-plus truck-search truck-x",
  ],
  [
    1.18,
    "battery-backup bluetooth-off book-stack book-stack-check book-stack-plus book-stack-star file-cv mars-rover soap",
  ],
  [
    1.24,
    "fall ring-light-bolt ring-light-check ring-light-off ring-light-x rotary-phone-clock rotary-phone-x scuba-diving",
  ],
  [
    1.26,
    "building-eiffel-tower file-zip fish-bone home-link island laurel-wreath square-half wristwatch-alert wristwatch-check wristwatch-x",
  ],
  [1.27, "blur car-turbine circuit-thermistor file-horizontal file-time file-type-html"],
  [
    1.29,
    "clapperboard currency-naira currency-won deer ease-in-control-point ease-out-control-point file-type-txt handheld-console music-library-check music-library-clock music-library-down music-library-heart music-library-lock music-library-plus music-library-search music-library-star music-library-sync music-library-up music-library-x sticker",
  ],
  [
    1.32,
    "acrobatic bee camera-exclamation dna file-3d file-ai file-analytics file-arrow-left file-arrow-right file-barcode file-bitcoin file-broken file-certificate file-cv file-delta file-description file-digit file-dislike file-dollar file-dots file-download file-euro file-excel file-export file-eye file-function file-import file-infinity file-invoice file-isr file-lambda file-like file-neutral file-orientation file-pdf file-pencil file-percent file-phone file-power file-report file-rss file-sad file-scissors file-settings file-shredder file-signal file-smile file-spark file-text-exclamation file-text-shield file-type-bmp file-type-css file-type-csv file-type-doc file-type-jpg file-type-js file-type-jsx file-type-php file-type-png file-type-ppt file-type-rs file-type-sql file-type-svg file-type-ts file-type-tsx file-type-vue file-type-xls file-type-xml file-type-zip file-typography file-unknown file-upload file-vector file-word folder-exclamation hand-coins message-exclamation old page-break robot-vacuum-bolt slideshow-check slideshow-plus sundial transaction-dollar yoga",
  ],
  [
    1.36,
    "automatic-gearbox ball-american-football brightness-half candy-jar-heart candy-jar-plus castle circle-fast-forward circle-rewind circuit-ammeter circuit-capacitor-variable control-unit heatmap-plus heatmap-search heatmap-sparkle heatmap-x lamp-ceiling-clock lamp-ceiling-cog lamp-ceiling-plus lantern message-circle-user molecule-sparkle mood-xd moped needle-thread noise-reduction octahedron-plus pencil-ruler play-handball receipt-dollar robot-vacuum-check robot-vacuum-clock robot-vacuum-x rollercoaster rotary-phone scan-qr-check scan-qr-search scan-qr-x scooter-check scooter-clock scooter-electric shopping-cart-copy snowflake-sun soap soccer-field vault-check vault-lock vault-x vhs-tape washing-machine-check washing-machine-clock washing-machine-cog world-www yarn-ball-heart",
  ],
  [
    1.42,
    "arrow-down-a-z arrow-down-z-a arrow-left-rhombus arrow-right-rhombus bagel basket-flame basket-search basket-share basket-star battery-backup blind bottle building-carousel camera-bitcoin car-lifter certificate-check certificate-lock certificate-search certificate-sparkle certificate-star certificate-x chart-infographic circle-phone circuit-galvanometer eye-bitcoin film-reel flower-heart game-console-check game-console-down game-console-plus game-console-star heart-bitcoin home-bitcoin layers-linked mail-bitcoin map-south mcp mood-bitcoin mood-sing photo-bitcoin play-volleyball printer-3d-check printer-3d-clock printer-3d-cog printer-3d-x run shadow shopping-cart-alert shopping-cart-clock shopping-cart-heart shopping-cart-x sticky-note-check sticky-note-clock sticky-note-heart sticky-note-plus sticky-note-star sticky-note-x swords truck-delivery-pin wand-sparkles watering-can",
  ],
  [
    1.48,
    "building-airport building-stadium digital-pet-heart digital-pet-plus file-pie-chart file-type-docx gymnastics jetpack logic-xnor logic-xor speakerphone sticker-heart sticker-plus sticker-star swimmer taxi-check taxi-clock taxi-plus taxi-x",
  ],
]) {
  const group = edge < 1.25 ? limits.thin : limits.bold;
  for (const name of names.split(" ")) group[name] = edge;
}

export function weightScale(name, weight) {
  const endpoint = weight < 1.25 ? 0.85 : 1.5;
  const group = weight < 1.25 ? limits.thin : limits.bold;
  const limit = Object.hasOwn(group, name) ? group[name] : endpoint;
  return +(1 + (((weight - 1.25) / (endpoint - 1.25)) * (limit - 1.25)) / 1.25).toFixed(
    6,
  );
}

// This function also runs in the offline browser. Always start with the
// canonical markup so repeated edits cannot accumulate rounding errors.
export function appearance(source, name, weight = 1.25, color = "", live = false) {
  if (!Number.isFinite(weight) || weight < 0.85 || weight > 1.5)
    throw Error("Stroke weight must be between 0.85 and 1.5");
  if (color !== "" && !/^#[0-9a-f]{6}$/i.test(color))
    throw Error("Expected a color such as #2864af");
  const ratio = weightScale(name, weight);
  const round = (x) => +x.toFixed(5);
  let svg = color ? source.replace("<svg ", '<svg color="' + color + '" ') : source;
  if (ratio === 1 && !live) return svg;
  // Clearance masks include an air gap as well as the stroke. Keep that
  // gap stable instead of shrinking it with the pen.
  let mask = false;
  svg = svg.replace(/<mask\b|<\/mask>|stroke-width="([\d.]+)"/g, (token, w) => {
    if (!w) {
      mask = token === "<mask";
      return token;
    }
    const width =
      mask && +w > 3 ? +w + (ratio - 1) * (+w === 3.82 ? 1.25 : 2) : +w * ratio;
    return 'stroke-width="' + round(width) + '"';
  });
  // These silhouettes have almost no spare space between teeth, ribs or
  // hatch lines. Use the outer margin to separate their centerlines while
  // keeping all of the moving parts in the same local coordinate system.
  const room = new Map([
    ["building-eiffel-tower", 0.08],
    ["file-zip", 0.06],
    ["fish-bone", 0.05],
    ["home-link", 0.04],
    ["island", 0.02],
    ["square-half", 0.06],
  ]).get(name);
  if (room && (live || weight > 1.25)) {
    const zoom = round(1 + (room * Math.max(0, weight - 1.25)) / 0.25);
    const shift = round(8 * (1 - zoom));
    const matrix = [zoom, 0, 0, zoom, shift, shift].join(" ");
    svg = svg.replace(
      /^(<svg [^>]*>)(.*)<\/svg>$/,
      '$1<g transform="matrix(' + matrix + ')">$2</g></svg>',
    );
  }
  // Filled-only designs have no stroke. Give each dot or bar a local
  // coordinate frame outside its moving path, preserving the animation pivot.
  if (
    /^(dial-pad|grip(-horizontal|-vertical)?|more(-horizontal|-vertical)?|signal(-zero|-low|-medium|-high)?)$/.test(
      name,
    )
  ) {
    const scale = round(Math.sqrt(ratio));
    svg = svg.replace(
      /<path d="M([\d.]+) ([\d.]+)([AC])([\d.]+)[^>]*\/>/g,
      (path, start, y, cmd, r) => {
        const x = +start + (cmd === "A" ? +r : 1.5);
        const sy = cmd === "C" && +y !== 20.5 ? 1 : scale;
        return (
          '<g transform="matrix(' +
          [scale, 0, 0, sy, round(x * (1 - scale)), round(y * (1 - sy))].join(" ") +
          ')">' +
          path +
          "</g>"
        );
      },
    );
  }
  return ratio === 1
    ? svg
    : svg.replace("<svg ", '<svg style="--sb-weight:' + ratio + '" ');
}
