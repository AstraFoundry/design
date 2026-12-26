// @vitest-environment node
import { expect, it } from "vitest";
import { renderSound, soundNames } from "../src/sounds/index.js";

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
