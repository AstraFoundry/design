import type { SoundName } from "./catalog.js";
import * as samples from "./contact.js";

export * from "./catalog.js";
export type Material = "flat" | "raised";

type Contact = keyof typeof samples;
type Strike = readonly [
  delayMs: number,
  contact: Contact,
  rate: number,
  pitchHz: number | readonly [from: number, to: number],
  decayMs: number,
  strength: number,
];

// Key travel is percussive. State changes have a destination. Only a moving
// sound gets a pitch curve, otherwise each resonance stays exactly in tune.
const cues = {
  press: [
    [0, "spring", 0.66, 514, 4, 0.48],
    [9, "key", 0.86, 456, 8, 1.09],
    [14, "dial", 0.71, 678, 4, 0.29],
  ],
  release: [
    [0, "spring", 1.04, 827, 7, 0.78],
    [9, "dial", 1.02, 964, 4, 0.23],
  ],
  tap: [[0, "wood", 1.08, 594, 6, 0.96]],
  select: [[0, "ceramic", 1, [850, 960], 15, 0.74]],
  tick: [[0, "dial", 1.05, 1281, 4, 0.61]],
  toggleOn: [
    [0, "key", 0.84, 475, 9, 0.94],
    [18, "dial", 0.76, 691, 5, 0.41],
    [44, "latch", 1.14, 908, 14, 1.01],
  ],
  toggleOff: [
    [0, "latch", 1, 864, 8, 0.63],
    [30, "key", 0.81, 428, 11, 1.04],
    [37, "dial", 0.7, 511, 5, 0.39],
  ],
  check: [
    [0, "dial", 0.84, 628, 5, 0.48],
    [21, "ceramic", 0.97, 1040, 11, 0.7],
  ],
  uncheck: [[0, "latch", 0.87, 603, 9, 0.83]],

  open: [
    [0, "wood", 0.94, 489, 12, 0.71],
    [7, "felt", 0.53, 0, 17, 0.13],
    [46, "ceramic", 1.05, [675, 821], 21, 0.64],
  ],
  close: [
    [0, "spring", 1.02, 808, 11, 0.55],
    [2, "felt", 0.67, 0, 15, 0.12],
    [36, "wood", 0.77, 420, 13, 0.86],
  ],
  expand: [
    [0, "latch", 0.77, [525, 693], 15, 0.69],
    [24, "felt", 0.85, 0, 12, 0.14],
    [61, "ceramic", 1.05, 1068, 11, 0.67],
  ],
  collapse: [
    [0, "ceramic", 1.1, 1024, 9, 0.56],
    [3, "felt", 0.85, 0, 12, 0.12],
    [43, "latch", 0.79, 528, 11, 0.84],
  ],
  forward: [
    [0, "glass", 0.87, [628, 1048], 21, 0.55],
    [3, "felt", 0.57, 0, 16, 0.17],
  ],
  back: [
    [0, "glass", 0.89, [972, 618], 18, 0.57],
    [3, "felt", 0.81, 0, 13, 0.13],
  ],

  grab: [
    [0, "key", 0.94, 520, 9, 0.84],
    [3, "felt", 0.95, 0, 10, 0.16],
    [25, "spring", 1.03, 972, 10, 0.63],
  ],
  drop: [
    [0, "wood", 0.84, 396, 16, 1],
    [5, "key", 0.77, 457, 7, 0.37],
    [46, "wood", 1.04, 592, 7, 0.37],
  ],
  snap: [
    [0, "spring", 1.02, 861, 5, 0.66],
    [12, "latch", 1.1, 861, 7, 0.97],
  ],
  remove: [
    [0, "latch", 0.93, 727, 8, 0.53],
    [2, "felt", 0.61, 0, 18, 0.18],
    [55, "key", 0.7, 385, 9, 0.69],
  ],
  undo: [
    [0, "wood", 0.78, 431, 10, 0.56],
    [26, "latch", 0.91, 658, 10, 0.59],
    [58, "spring", 1.1, 973, 14, 0.76],
  ],

  success: [
    [0, "ceramic", 0.89, 705, 27, 0.67],
    [78, "glass", 1.14, 1057, 36, 0.73],
    [85, "ceramic", 1.04, 1584, 24, 0.22],
  ],
  error: [
    [0, "latch", 0.85, 610, 17, 0.95],
    [84, "wood", 0.88, 442, 21, 0.92],
  ],
  warning: [
    [0, "latch", 0.87, 733, 16, 0.76],
    [91, "latch", 0.87, 733, 17, 0.79],
  ],
  info: [
    [0, "ceramic", 0.98, 963, 31, 0.72],
    [5, "glass", 0.88, 1445, 22, 0.2],
  ],
  confirm: [
    [0, "dial", 0.92, 638, 7, 0.6],
    [29, "ceramic", 1.04, 952, 19, 0.7],
  ],
  cancel: [
    [0, "key", 0.86, 536, 11, 0.83],
    [12, "felt", 0.96, 0, 11, 0.11],
  ],

  start: [
    [0, "dial", 0.84, 572, 7, 0.66],
    [42, "glass", 0.95, [712, 860], 24, 0.73],
  ],
  finish: [
    [0, "wood", 0.9, 720, 13, 0.68],
    [66, "ceramic", 1.13, 959, 26, 0.75],
  ],
  send: [
    [0, "spring", 0.93, 567, 8, 0.61],
    [4, "felt", 0.53, 0, 18, 0.17],
    [36, "glass", 1.07, [816, 1240], 23, 0.52],
  ],
  receive: [
    [0, "glass", 1.1, 1049, 16, 0.51],
    [69, "ceramic", 0.92, 834, 24, 0.67],
  ],
  copy: [
    [0, "dial", 0.91, 758, 7, 0.8],
    [54, "dial", 0.91, 758, 7, 0.9],
  ],
  refresh: [
    [0, "key", 0.86, 545, 8, 0.63],
    [7, "felt", 0.6, 0, 15, 0.15],
    [42, "dial", 0.99, 724, 8, 0.57],
    [87, "latch", 1.1, 1010, 14, 0.75],
  ],
} as const satisfies Record<SoundName, readonly Strike[]>;

// Body level and two shorter, inharmonic resonances (frequency ratios and gains).
const modes = {
  key: [0.33, 2.78, 0.79, 4.34, 0.52],
  spring: [0.26, 2.68, 0.6, 3.86, 0.45],
  dial: [0.23, 2.34, 0.65, 2.81, 0.47],
  latch: [0.43, 1.91, 0.51, 3.63, 0.39],
  wood: [0.57, 2.24, 0.58, 4.16, 0.41],
  glass: [0.65, 2.012, 0.43, 3.08, 0.23],
  ceramic: [0.54, 2.64, 0.47, 3.28, 0.29],
  felt: [0, 0, 0, 0, 0],
} as const satisfies Record<Contact, readonly [number, number, number, number, number]>;

const sourceRate = 48000;
const framesPerMs = sourceRate / 1000;
const decoded = new Map<Contact, Float32Array>();
function decode(contact: Contact) {
  let pcm = decoded.get(contact);
  if (!pcm) {
    const bytes = Uint8Array.from(atob(samples[contact]), (c) => c.charCodeAt(0));
    const data = new DataView(bytes.buffer);
    pcm = new Float32Array(bytes.length / 2);
    for (let i = 0; i < pcm.length; i++) {
      pcm[i] = data.getInt16(i * 2, true) / 32768;
    }
    decoded.set(contact, pcm);
  }
  return pcm;
}

// Windowed sinc interpolation keeps the leading edge of a click intact. When
// playing faster or downsampling, widen the filter to reject aliased treble.
const radius = 8;
const steps = 512;
let kernel: Float32Array | undefined;

function filter() {
  if (!kernel) {
    kernel = new Float32Array(radius * steps + 1);
    kernel[0] = 1;
    for (let i = 1; i < kernel.length; i++) {
      const x = (Math.PI * i) / steps;
      kernel[i] = (Math.sin(x) / x) * (0.5 + 0.5 * Math.cos(x / radius));
    }
  }
  return kernel;
}

function read(pcm: Float32Array, position: number, scale: number) {
  const weights = filter();
  const width = radius / scale;
  const start = Math.max(0, Math.ceil(position - width));
  const end = Math.min(pcm.length - 1, Math.floor(position + width));
  let value = 0;
  for (let k = start; k <= end; k++) {
    value += pcm[k] * weights[Math.round(Math.abs(position - k) * scale * steps)];
  }
  return value * scale;
}

function strike(
  pcm: Float32Array,
  [delay, contact, speed, pitch, decay, strength]: Strike,
  raised: boolean,
  damping: number,
) {
  const attack = decode(contact);
  const start = Math.round(delay * framesPerMs);
  const scale = Math.min(1, 1 / speed);
  const tau = decay * damping;
  const [level, ratio, rim, highRatio, high] = modes[contact];
  const [from, to] = typeof pitch === "number" ? [pitch, pitch] : pitch;
  const travel = decay * 1.45;
  for (let i = start; i < pcm.length; i++) {
    const t = (i - start) / framesPerMs;
    if (t >= 6 * tau) break;
    const pos = (i - start) * speed;
    const impact = pos < attack.length ? read(attack, pos, scale) : 0;
    const edge = Math.min(1, t / 0.15, 6 - t / tau);

    // Integrate the linear pitch ramp, holding its endpoint through the decay.
    // Surface depth changes the damping, never the direction of a gesture.
    const u = Math.min(t, travel);
    const phase =
      ((2 * Math.PI) / 1000) * (to * t + (from - to) * u * (1 - u / (2 * travel)));
    const envelope = Math.exp(-t / tau);
    const body =
      Math.sin(phase) +
      envelope *
        (rim * Math.sin(phase * ratio) + high * Math.sin(phase * highRatio) * envelope);
    const ring = level * (raised ? 1 : 0.7) * Math.min(1, t / 1.3) * envelope * body;
    pcm[i] += (raised ? 0.157 : 0.143) * strength * edge * (impact + ring);
  }
}

/** Render a deterministic mono buffer without requiring a browser or audio device. */
export function renderSound(
  name: SoundName,
  material: Material = "flat",
  sampleRate = sourceRate,
) {
  if (!Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 192000)
    throw new RangeError("Expected a sample rate from 8000 to 192000 Hz");
  if (!Object.hasOwn(cues, name)) throw new RangeError("Unknown interaction sound");
  if (material !== "flat" && material !== "raised")
    throw new RangeError("Unknown sound material");

  const raised = material === "raised";
  const damping = raised ? 1 : 0.72;
  const strikes: readonly Strike[] = cues[name];
  const duration = Math.max(
    ...strikes.map(([delay, , , , decay]) => delay + decay * damping * 6),
  );
  const pcm = new Float32Array(Math.ceil(duration * framesPerMs));
  for (const layer of strikes) strike(pcm, layer, raised, damping);
  pcm[pcm.length - 1] = 0;
  if (sampleRate === sourceRate) return pcm;

  const output = new Float32Array(Math.ceil((duration * sampleRate) / 1000));
  const ratio = sourceRate / sampleRate;
  const scale = Math.min(1, 1 / ratio);
  for (let i = 1; i < output.length - 1; i++) {
    output[i] = read(pcm, i * ratio, scale);
  }
  return output;
}
