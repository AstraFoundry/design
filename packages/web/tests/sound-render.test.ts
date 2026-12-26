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
