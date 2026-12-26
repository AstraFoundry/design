// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSoundPlayer } from "../src/sounds/index.js";

function audio() {
  const context = {
    state: "running",
    sampleRate: 48000,
    currentTime: 0,
    onstatechange: null as (() => void) | null,
    createGain: vi.fn(() => ({
      gain: {
        value: 1,
        setTargetAtTime: vi.fn(),
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      disconnect: vi.fn(),
    })),
    createBuffer: vi.fn((_: number, length: number) => ({
      getChannelData: () => new Float32Array(length),
    })),
    createBufferSource: vi.fn(() => ({
      connect: vi.fn(),
      disconnect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      onended: null as (() => void) | null,
    })),
    resume: vi.fn(async () => {}),
    close: vi.fn(async () => {}),
  };
  const constructor = vi.fn(() => context);
  vi.stubGlobal("AudioContext", constructor);
  return { context, constructor };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("sound player", () => {
  it("works without browser audio and waits for opt-in before allocating", () => {
    const player = createSoundPlayer();
    player.setEnabled(true);
    player.play("release");
    const { constructor, context } = audio();
    const muted = createSoundPlayer();
    muted.play("press");
    muted.setEnabled(true);
    muted.setVolume(0);
    muted.play("press");
    expect(constructor).not.toHaveBeenCalled();
    muted.setVolume(2);
    muted.play("press");
    const master = context.createGain.mock.results[0].value;
    expect(master.gain.value).toBe(1);
    muted.setVolume(0.25);
    expect(master.gain.setTargetAtTime).toHaveBeenCalledWith(0.25, 0, 0.005);
    muted.setVolume(NaN);
    muted.play("select");
    expect(master.gain.setTargetAtTime).toHaveBeenLastCalledWith(0, 0, 0.005);
    expect(context.createBufferSource).toHaveBeenCalledOnce();
    expect(context.createBufferSource.mock.results[0].value.stop).toHaveBeenCalledOnce();
  });

  it("throttles repeated events and caches each material independently", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    player.play("tick");
    player.play("press");
    context.currentTime = 0.04;
    player.play("tick");
    player.play("press");
    expect(context.createBufferSource).toHaveBeenCalledTimes(3);
    context.currentTime = 0.08;
    player.play("tick");
    expect(context.createBuffer).toHaveBeenCalledTimes(2);
    context.currentTime = 0.16;
    player.play("tick", "raised");
    expect(context.createBuffer).toHaveBeenCalledTimes(3);
    expect(context.createBufferSource).toHaveBeenCalledTimes(5);
  });

  it("fades the oldest voice before its replacement, skips ended sources and closes once", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    for (const name of ["open", "press", "release", "success"] as const) {
      player.play(name);
    }
    context.currentTime = 0.01;
    player.play("close");
    const [oldest, ended, playing, , replacement] =
      context.createBufferSource.mock.results;
    const { gain } = context.createGain.mock.results[1].value;
    expect(gain.setValueAtTime).toHaveBeenCalledWith(1, 0.01);
    expect(gain.linearRampToValueAtTime).toHaveBeenCalledWith(0, 0.014);
    expect(oldest.value.stop).toHaveBeenCalledWith(0.014);
    expect(replacement.value.start).toHaveBeenCalledWith(0.014);
    ended.value.onended();
    expect(ended.value.disconnect).toHaveBeenCalledOnce();
    expect(context.createGain.mock.results[2].value.disconnect).toHaveBeenCalledOnce();
    player.setEnabled(false);
    expect(ended.value.stop).not.toHaveBeenCalled();
    expect(playing.value.stop).toHaveBeenCalledOnce();
    expect(replacement.value.stop).toHaveBeenCalledWith();
    player.dispose();
    player.dispose();
    player.setEnabled(true);
    player.play("error");
    expect(context.close).toHaveBeenCalledOnce();
    expect(context.onstatechange).toBeNull();
    expect(context.createBufferSource).toHaveBeenCalledTimes(5);
  });

  it("stops active voices without disabling the player or losing cached samples", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    player.play("press");
    context.currentTime = 0.01;
    player.stop();
    player.stop();
    player.play("press");
    const [first, next] = context.createBufferSource.mock.results;
    expect(first.value.stop).toHaveBeenCalledOnce();
    expect(first.value.stop).toHaveBeenCalledWith(0.014);
    expect(next.value.start).toHaveBeenCalledWith(0.014);
    expect(context.createBuffer).toHaveBeenCalledOnce();
  });

  it("drops superseded, stopped and muted gestures while unlocking audio", async () => {
    const { context } = audio();
    context.state = "suspended";
    const player = createSoundPlayer({ enabled: true });
    player.play("press");
    player.play("release");
    context.state = "running";
    await Promise.resolve();
    expect(context.createBufferSource).toHaveBeenCalledOnce();
    context.state = "suspended";
    player.play("success");
    player.setEnabled(false);
    player.setEnabled(true);
    context.state = "running";
    await Promise.resolve();
    context.state = "suspended";
    player.play("success");
    player.stop();
    context.state = "running";
    await Promise.resolve();
    expect(context.createBufferSource).toHaveBeenCalledOnce();
  });

  it("discards stale and failed unlocks and retries on a later gesture", async () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    context.state = "suspended";
    context.resume.mockRejectedValueOnce(new Error("blocked"));
    player.play("press");
    await Promise.resolve();
    player.play("press");
    await Promise.resolve();
    const clock = vi.spyOn(performance, "now").mockReturnValue(0);
    player.play("press");
    context.state = "running";
    clock.mockReturnValue(151);
    await Promise.resolve();
    expect(context.createBufferSource).not.toHaveBeenCalled();
    player.play("press");
    expect(context.createBufferSource).toHaveBeenCalledOnce();
  });

  it("cleans up failed initialization and recreates buffers if the context closes", () => {
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    context.createGain.mockImplementationOnce(() => {
      throw new Error("no device");
    });
    player.play("press");
    expect(context.close).toHaveBeenCalledOnce();
    player.play("press");
    expect(context.createBuffer).toHaveBeenCalledOnce();
    context.state = "closed";
    const replacement = audio();
    player.play("press");
    expect(replacement.context.createBuffer).toHaveBeenCalledOnce();
  });

  it("stops on tab or device interruptions and unregisters on dispose", () => {
    const document = Object.assign(new EventTarget(), { hidden: false });
    const remove = vi.spyOn(document, "removeEventListener");
    vi.stubGlobal("document", document);
    const { context } = audio();
    const player = createSoundPlayer({ enabled: true });
    player.play("open");
    document.hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    player.play("select");
    expect(context.createBufferSource).toHaveBeenCalledOnce();
    expect(context.createBufferSource.mock.results[0].value.stop).toHaveBeenCalledOnce();
    document.hidden = false;
    player.play("open");
    context.state = "interrupted";
    context.onstatechange?.();
    expect(context.createBufferSource.mock.results[1].value.stop).toHaveBeenCalledOnce();
    player.dispose();
    expect(remove).toHaveBeenCalledWith("visibilitychange", expect.any(Function));
  });
});
