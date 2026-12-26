// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSoundPlayer } from "../src/sounds/index.js";

function audio() {
  const master = {
    gain: { value: 0, setTargetAtTime: vi.fn() },
    connect: vi.fn(),
  };
  const context = {
    state: "running",
    sampleRate: 48000,
    currentTime: 0,
    createGain: () => master,
    createBuffer: vi.fn((_: number, length: number) => ({
      getChannelData: () => new Float32Array(length),
    })),
    createBufferSource: vi.fn(() => ({
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      onended: null as (() => void) | null,
    })),
    resume: vi.fn(async () => {}),
    close: vi.fn(async () => {}),
  };
  const constructor = vi.fn(() => context);
  vi.stubGlobal("AudioContext", constructor);
  return { context, constructor, master };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("sound player", () => {
  it("works without browser audio and waits for opt-in before allocating", () => {
    const player = createSoundPlayer();
    player.setEnabled(true);
    player.play("release");
    const { constructor, master } = audio();
    const muted = createSoundPlayer();
    muted.play("press");
    muted.setEnabled(true);
    muted.setVolume(0);
    muted.play("press");
    expect(constructor).not.toHaveBeenCalled();
    muted.setVolume(2);
    muted.play("press");
    expect(master.gain.value).toBe(1);
    muted.setVolume(0.25);
    expect(master.gain.setTargetAtTime).toHaveBeenCalledWith(0.25, 0, 0.005);
  });

  it("throttles repeated events and caches each material independently", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    player.play("tick");
    context.currentTime = 0.04;
    player.play("tick");
    player.play("press");
    expect(context.createBufferSource).toHaveBeenCalledTimes(2);
    context.currentTime = 0.08;
    player.play("tick");
    expect(context.createBuffer).toHaveBeenCalledTimes(2);
    context.currentTime = 0.16;
    player.play("tick", "raised");
    expect(context.createBuffer).toHaveBeenCalledTimes(3);
    expect(context.createBufferSource).toHaveBeenCalledTimes(4);
  });

  it("bounds concurrent voices, drops ended sources and closes once", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    for (const name of ["open", "press", "release", "success", "close"] as const) {
      player.play(name);
    }
    const [oldest, ended, playing] = context.createBufferSource.mock.results;
    expect(oldest.value.stop).toHaveBeenCalledOnce();
    ended.value.onended();
    player.setEnabled(false);
    expect(ended.value.stop).not.toHaveBeenCalled();
    expect(playing.value.stop).toHaveBeenCalledOnce();
    player.dispose();
    player.dispose();
    player.setEnabled(true);
    player.play("error");
    expect(context.close).toHaveBeenCalledOnce();
    expect(context.createBufferSource).toHaveBeenCalledTimes(5);
  });

  it("drops stale and muted gestures while unlocking audio", async () => {
    const { context } = audio();
    context.state = "suspended";
    const player = createSoundPlayer({ enabled: true });
    player.play("press");
    player.play("release");
    await Promise.resolve();
    expect(context.createBufferSource).toHaveBeenCalledOnce();
    player.play("success");
    player.setEnabled(false);
    player.setEnabled(true);
    await Promise.resolve();
    expect(context.createBufferSource).toHaveBeenCalledOnce();
  });
});
