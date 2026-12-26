import { down, up } from "./contact.js";

export type Material = "flat" | "raised";

// Delay (ms), contact, playback rate, body resonance (Hz), decay (ms), strength.
type Strike = readonly [number, string, number, number, number, number];
const cues = {
  press: [[0, down, 0.89, 335, 10, 0.82]],
  release: [[0, up, 1.16, 495, 7, 0.52]],
  toggleOn: [
    [0, down, 0.98, 360, 7, 0.48],
    [22, up, 1.08, 565, 13, 0.86],
  ],
  toggleOff: [
    [0, up, 1.02, 470, 7, 0.46],
    [20, down, 0.82, 308, 11, 0.8],
  ],
  select: [[0, up, 0.96, 625, 10, 0.66]],
  tick: [[0, up, 1.38, 840, 4, 0.35]],
  open: [
    [0, down, 0.72, 285, 14, 0.52],
    [36, up, 0.87, 427, 19, 0.58],
  ],
  close: [
    [0, up, 0.8, 395, 12, 0.4],
    [31, down, 0.69, 258, 14, 0.68],
  ],
  success: [
    [0, up, 1, 588, 24, 0.63],
    [74, up, 1.18, 882, 33, 0.72],
  ],
  error: [
    [0, down, 0.87, 324, 15, 0.77],
    [66, down, 0.74, 272, 20, 0.74],
  ],
} as const satisfies Record<string, readonly Strike[]>;

export type SoundName = keyof typeof cues;
export const soundNames = Object.freeze(Object.keys(cues) as SoundName[]);

/** Render a deterministic mono buffer without requiring a browser or audio device. */
export function renderSound(
  name: SoundName,
  material: Material = "flat",
  sampleRate = 48000,
) {
  if (!Number.isInteger(sampleRate) || sampleRate < 8000 || sampleRate > 192000)
    throw new RangeError("Expected a sample rate from 8000 to 192000 Hz");

  const raised = material === "raised";
  const damp = raised ? 1 : 0.72;
  const strikes: readonly Strike[] = cues[name];
  const duration = Math.max(
    ...strikes.map(([delay, , , , decay]) => delay + decay * damp * 6),
  );
  const samples = new Float32Array(Math.ceil((duration * sampleRate) / 1000));

  for (const [delay, contact, speed, hz, decay, strength] of strikes) {
    const bytes = Int8Array.from(atob(contact), (c) => c.charCodeAt(0));
    const start = Math.round((delay * sampleRate) / 1000);
    const tau = (decay * damp) / 1000;
    const frequency = hz * (raised ? 1 : 1.055);
    for (let i = start; i < samples.length; i++) {
      const t = (i - start) / sampleRate;
      if (t >= 6 * tau) break;
      const pos = t * speed * 16000;
      const k = Math.floor(pos);
      const a = bytes[k] ?? 0;
      const impact = (a + ((bytes[k + 1] ?? 0) - a) * (pos - k)) / 128;
      // A quick pitch drop as the cap settles, plus a shorter inharmonic rim mode.
      const phase = 2 * Math.PI * frequency * (t + 0.00054 * (1 - Math.exp(-t / 0.003)));
      const body =
        Math.sin(phase) +
        (raised ? 0.32 : 0.15) * Math.sin(phase * 2.41) * Math.exp((-2 * t) / tau);
      const edge = Math.min(1, t / 0.0007, 6 - t / tau);
      samples[i] +=
        strength *
        edge *
        (0.225 * impact * Math.exp(-t / (tau * 1.6)) +
          (raised ? 0.14 : 0.105) * body * Math.exp(-t / tau));
    }
  }
  samples[samples.length - 1] = 0;
  return samples;
}
