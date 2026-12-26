import type { SoundName } from "./catalog.js";
import * as samples from "./contact.js";

export * from "./catalog.js";
export type Material = "flat" | "raised";

type Contact = keyof typeof samples;
type Strike = readonly [
  delayMs: number,
  contact: Contact,
  rate: number,
  resonanceHz: number,
  decayMs: number,
  strength: number,
];

// A felt stroke bridges two positions. Other contacts excite the body of the control.
const cues = {
  press: [[0, "down", 0.89, 335, 10, 0.82]],
  release: [[0, "up", 1.16, 495, 7, 0.52]],
  tap: [[0, "wood", 1.45, 416, 8, 0.59]],
  select: [[0, "up", 0.96, 625, 10, 0.66]],
  tick: [[0, "up", 1.38, 840, 4, 0.45]],
  toggleOn: [
    [0, "down", 0.98, 360, 7, 0.48],
    [22, "up", 1.08, 565, 13, 0.86],
  ],
  toggleOff: [
    [0, "up", 1.02, 470, 7, 0.46],
    [20, "down", 0.82, 308, 11, 0.8],
  ],
  check: [
    [0, "latch", 1.09, 510, 6, 0.54],
    [13, "wood", 1.31, 675, 8, 0.44],
  ],
  uncheck: [
    [0, "latch", 0.84, 404, 8, 0.52],
    [10, "wood", 1.13, 309, 7, 0.4],
  ],

  open: [
    [0, "down", 0.72, 285, 14, 0.52],
    [36, "up", 0.87, 427, 19, 0.58],
  ],
  close: [
    [0, "up", 0.8, 395, 12, 0.4],
    [31, "down", 0.69, 258, 14, 0.68],
  ],
  expand: [
    [0, "wood", 1.14, 302, 11, 0.45],
    [5, "felt", 0.77, 0, 17, 0.27],
    [59, "latch", 0.96, 484, 9, 0.39],
  ],
  collapse: [
    [0, "latch", 0.82, 384, 7, 0.39],
    [1, "felt", 1.04, 0, 13, 0.25],
    [43, "wood", 0.93, 261, 10, 0.53],
  ],
  forward: [
    [0, "felt", 1.07, 0, 12, 0.38],
    [27, "glass", 1.28, 650, 10, 0.48],
  ],
  back: [
    [0, "glass", 0.85, 445, 9, 0.49],
    [8, "felt", 0.91, 0, 14, 0.39],
  ],

  grab: [
    [0, "wood", 1.01, 319, 9, 0.58],
    [16, "up", 0.91, 553, 9, 0.43],
  ],
  drop: [
    [0, "wood", 0.85, 220, 16, 0.69],
    [43, "wood", 0.94, 271, 8, 0.29],
  ],
  snap: [
    [0, "up", 1.27, 685, 4, 0.36],
    [10, "latch", 0.91, 365, 9, 0.76],
  ],
  remove: [
    [0, "latch", 0.92, 410, 6, 0.48],
    [5, "felt", 0.82, 0, 16, 0.29],
    [49, "wood", 0.73, 212, 12, 0.57],
  ],
  undo: [
    [0, "wood", 0.81, 246, 10, 0.52],
    [26, "down", 1.1, 391, 9, 0.45],
    [52, "latch", 1.12, 522, 11, 0.42],
  ],

  success: [
    [0, "up", 1, 588, 24, 0.63],
    [74, "up", 1.18, 882, 33, 0.72],
  ],
  error: [
    [0, "down", 0.87, 324, 15, 0.61],
    [66, "down", 0.74, 272, 20, 0.59],
  ],
  warning: [
    [0, "wood", 1.27, 446, 16, 0.62],
    [85, "wood", 1.27, 446, 17, 0.57],
  ],
  info: [[0, "glass", 1.19, 627, 29, 0.59]],
  confirm: [
    [0, "latch", 1.02, 440, 7, 0.49],
    [24, "glass", 1.25, 661, 18, 0.51],
  ],
  cancel: [
    [0, "down", 0.77, 377, 8, 0.52],
    [19, "wood", 1.01, 255, 9, 0.43],
  ],

  start: [
    [0, "latch", 0.77, 345, 8, 0.46],
    [38, "glass", 0.98, 518, 24, 0.55],
  ],
  finish: [
    [0, "glass", 1.3, 686, 16, 0.53],
    [52, "wood", 1.12, 346, 22, 0.57],
  ],
  send: [
    [0, "up", 0.92, 427, 8, 0.43],
    [4, "felt", 0.68, 0, 19, 0.36],
    [46, "glass", 1.47, 780, 17, 0.42],
  ],
  receive: [
    [0, "glass", 1.42, 749, 15, 0.5],
    [58, "glass", 1.09, 573, 23, 0.54],
  ],
  copy: [
    [0, "latch", 1.18, 514, 6, 0.52],
    [44, "latch", 1.24, 544, 8, 0.47],
  ],
  refresh: [
    [0, "felt", 1.18, 0, 11, 0.31],
    [23, "latch", 0.87, 380, 6, 0.46],
    [56, "felt", 1.28, 0, 11, 0.27],
    [82, "up", 1.14, 545, 11, 0.53],
  ],
} as const satisfies Record<SoundName, readonly Strike[]>;

const decoded = new Map<Contact, Int8Array>();

function decode(contact: Contact) {
  let bytes = decoded.get(contact);
  if (!bytes) {
    bytes = Int8Array.from(atob(samples[contact]), (c) => c.charCodeAt(0));
    decoded.set(contact, bytes);
  }
  return bytes;
}

/** Render a deterministic mono buffer without requiring a browser or audio device. */
export function renderSound(
  name: SoundName,
  material: Material = "flat",
  sampleRate = 48000,
) {
  if (!Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 192000)
    throw new RangeError("Expected a sample rate from 8000 to 192000 Hz");
  if (!Object.hasOwn(cues, name)) throw new RangeError("Unknown interaction sound");
  if (material !== "flat" && material !== "raised")
    throw new RangeError("Unknown sound material");

  const raised = material === "raised";
  const damp = raised ? 1 : 0.72;
  const strikes: readonly Strike[] = cues[name];
  const duration = Math.max(
    ...strikes.map(([delay, , , , decay]) => delay + decay * damp * 6),
  );
  const pcm = new Float32Array(Math.ceil((duration * sampleRate) / 1000));

  for (const [delay, contact, speed, hz, decay, strength] of strikes) {
    const bytes = decode(contact);
    const start = Math.round((delay * sampleRate) / 1000);
    const tau = (decay * damp) / 1000;
    const frequency = hz * (raised ? 1 : 1.055);
    for (let i = start; i < pcm.length; i++) {
      const t = (i - start) / sampleRate;
      if (t >= 6 * tau) break;
      const pos = t * speed * 16000;
      const k = Math.floor(pos);
      const a = bytes[k] ?? 0;
      const impact = (a + ((bytes[k + 1] ?? 0) - a) * (pos - k)) / 128;
      const edge = Math.min(1, t / 0.0007, 6 - t / tau);
      if (contact === "felt") {
        pcm[i] += strength * edge * impact * (raised ? 0.19 : 0.13);
        continue;
      }
      // A quick pitch drop as the cap settles, plus a shorter inharmonic rim mode.
      const phase = 2 * Math.PI * frequency * (t + 0.00054 * (1 - Math.exp(-t / 0.003)));
      const body =
        Math.sin(phase) +
        (raised ? 0.32 : 0.15) * Math.sin(phase * 2.41) * Math.exp((-2 * t) / tau);
      pcm[i] +=
        strength *
        edge *
        (0.225 * impact * Math.exp(-t / (tau * 1.6)) +
          (raised ? 0.14 : 0.105) * body * Math.exp(-t / tau));
    }
  }
  pcm[pcm.length - 1] = 0;
  return pcm;
}
