// @vitest-environment node
import { expect, it } from "vitest";
import { renderSound, soundNames, soundCatalog, encodeWav } from "../src/sounds/index.js";

it.each(soundNames)("keeps %s short, distinct and within four-voice headroom", (name) => {
  for (const rate of [8000, 44100, 48000, 96000, 192000]) {
    const flat = renderSound(name, "flat", rate);
    const raised = renderSound(name, "raised", rate);
    expect(flat.length).toBeLessThan(raised.length);
    for (const pcm of [flat, raised]) {
      expect(pcm.length).toBeLessThan(rate * 0.3);
      expect(pcm[0]).toBe(0);
      expect(pcm.at(-1)).toBe(0);
      expect(pcm.some((v) => Math.abs(v) > 0.01)).toBe(true);
      expect(pcm.every((v) => Math.abs(v) <= 0.25)).toBe(true);
    }
  }
});

it("rejects invalid rates before allocating a buffer", () => {
  expect(() => renderSound("tick", "flat", Infinity)).toThrow(RangeError);
});

it("rejects unknown values passed by untyped clients", () => {
  // @ts-expect-error Probe a prototype key from plain JavaScript.
  expect(() => renderSound("constructor")).toThrow(RangeError);
  // @ts-expect-error A theme name is not a material.
  expect(() => renderSound("press", "dark")).toThrow(RangeError);
});

it("renders every action with localized labels, a prompt onset and a quiet tail", () => {
  const clips = new Set<string>();
  for (const name of soundNames) {
    const { en, zh } = soundCatalog[name];
    expect(en.length).toBeGreaterThan(0);
    expect(zh.length).toBeGreaterThan(0);
    for (const material of ["flat", "raised"] as const) {
      const pcm = renderSound(name, material);
      expect(pcm.slice(0, 144).some((sample) => Math.abs(sample) > 0.004)).toBe(true);
      expect(pcm.slice(-24).every((sample) => Math.abs(sample) < 0.005)).toBe(true);
      const wav = encodeWav(name, material);
      clips.add(Buffer.from(wav).toString("base64"));
    }
  }
  expect(clips.size).toBe(64);
});

it.each(soundNames)("exports %s as frame-accurate 48 kHz mono PCM16", (name) => {
  for (const material of ["flat", "raised"] as const) {
    const wav = Buffer.from(encodeWav(name, material));
    const pcm = renderSound(name, material);
    expect(wav.toString("ascii", 0, 4)).toBe("RIFF");
    expect(wav.readUInt32LE(4)).toBe(wav.length - 8);
    expect(wav.toString("ascii", 8, 16)).toBe("WAVEfmt ");
    expect(wav.readUInt32LE(16)).toBe(16);
    expect(wav.readUInt16LE(20)).toBe(1);
    expect(wav.readUInt16LE(22)).toBe(1);
    expect(wav.readUInt32LE(24)).toBe(48000);
    expect(wav.readUInt32LE(28)).toBe(96000);
    expect(wav.readUInt16LE(32)).toBe(2);
    expect(wav.readUInt16LE(34)).toBe(16);
    expect(wav.toString("ascii", 36, 40)).toBe("data");
    expect(wav.readUInt32LE(40)).toBe(pcm.length * 2);
    expect(
      pcm.every((v, i) => wav.readInt16LE(44 + i * 2) === Math.round(v * 32767)),
    ).toBe(true);
  }
});

// Find the strongest body resonance in a 12 ms window, ignoring the click above it.
function peakHz(samples: Float32Array, startMs: number) {
  const window = samples.slice(startMs * 48, (startMs + 12) * 48);
  const tapered = window.map(
    (v, i) => v * Math.sin((Math.PI * i) / (window.length - 1)) ** 2,
  );
  let best = 0;
  let peak = 0;
  for (let hz = 280; hz <= 1600; hz += 10) {
    let re = 0;
    let im = 0;
    const step = (2 * Math.PI * hz) / 48000;
    for (let i = 0; i < tapered.length; i++) {
      re += tapered[i] * Math.cos(step * i);
      im += tapered[i] * Math.sin(step * i);
    }
    const power = re * re + im * im;
    if (power > best) {
      best = power;
      peak = hz;
    }
  }
  return peak;
}

it.each(["flat", "raised"] as const)(
  "keeps distinct pitch directions on %s controls",
  (material) => {
    function ratio(name: keyof typeof soundCatalog, start: number, end: number) {
      const pcm = renderSound(name, material);
      return peakHz(pcm, end) / peakHz(pcm, start);
    }
    expect(ratio("toggleOn", 5, 51)).toBeGreaterThan(1.5);
    expect(ratio("toggleOff", 5, 36)).toBeLessThan(0.7);
    expect(ratio("forward", 3, 30)).toBeGreaterThan(1.2);
    expect(ratio("back", 2, 26)).toBeLessThan(0.85);
    expect(ratio("success", 8, 99)).toBeGreaterThan(1.3);
    expect(ratio("warning", 4, 95)).toBeCloseTo(1, 1);
  },
);

it("changes damping without retuning the contact on the raised surface", () => {
  for (const name of ["info", "success", "open", "toggleOn"] as const) {
    const flat = renderSound(name, "flat");
    const raised = renderSound(name, "raised");
    expect(Math.abs(peakHz(flat, 6) - peakHz(raised, 6))).toBeLessThan(20);
  }
});
