import { renderSound, type Material, type SoundName } from "./render.js";

export * from "./render.js";
export { encodeWav } from "./wav.js";
export { bindSounds } from "./bind.js";

export interface SoundPlayerOptions {
  enabled?: boolean;
  volume?: number;
  material?: Material;
}

interface Voice {
  source: AudioBufferSourceNode;
  gain: AudioParam;
  start: number;
}

function clampVolume(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function hidden() {
  return typeof document !== "undefined" && document.hidden;
}

/** Share one player per app. Call play from a user gesture to unlock audio. */
export function createSoundPlayer({
  enabled = false,
  volume = 0.65,
  material = "flat",
}: SoundPlayerOptions = {}) {
  let level = clampVolume(volume);
  let output: { context: AudioContext; master: GainNode } | undefined;
  let disposed = false;
  let request = 0;
  let releaseEnd = 0;
  const buffers = new Map<string, AudioBuffer>();
  const voices = new Set<Voice>();
  const lastPlayed = new Map<SoundName, number>();

  function release(voice: Voice, context: AudioContext) {
    voices.delete(voice);
    const now = context.currentTime;
    if (context.state !== "running" || voice.start >= now) {
      voice.source.stop();
      return;
    }
    // Stop at zero gain. Replacements wait out the tail to preserve four-voice headroom.
    releaseEnd = now + 0.004;
    voice.gain.setValueAtTime(1, now);
    voice.gain.linearRampToValueAtTime(0, releaseEnd);
    voice.source.stop(releaseEnd);
  }

  /** Cancel active and pending sounds without changing preferences. */
  function stop() {
    request++;
    if (output) {
      for (const voice of voices) release(voice, output.context);
    }
    lastPlayed.clear();
  }

  function onVisibilityChange() {
    if (hidden()) stop();
  }

  function openOutput() {
    const context = new AudioContext({ latencyHint: "interactive" });
    try {
      const master = context.createGain();
      master.gain.value = level;
      master.connect(context.destination);
      context.onstatechange = () => {
        if (context.state !== "running") stop();
      };
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", onVisibilityChange);
      }
      return { context, master };
    } catch (error) {
      void context.close().catch(() => {});
      throw error;
    }
  }

  async function trigger(name: SoundName, surface: Material) {
    if (output?.context.state === "closed") {
      output.context.onstatechange = null;
      stop();
      buffers.clear();
      releaseEnd = 0;
      output = undefined;
    }
    const { context, master } = (output ??= openOutput());
    const id = ++request;
    if (context.state !== "running") {
      // Unlock inside the gesture. Never replay a queue of obsolete interactions.
      const started = performance.now();
      await context.resume();
      if (id !== request || performance.now() - started > 150 || hidden()) return;
    }
    if (context.state !== "running") return;

    const now = context.currentTime;
    const previous = lastPlayed.get(name);
    const interval = name === "tick" ? 0.05 : 0.035;
    if (previous !== undefined && now - previous < interval) return;
    const key = surface + "/" + name;
    let buffer = buffers.get(key);
    if (!buffer) {
      const samples = renderSound(name, surface, context.sampleRate);
      buffer = context.createBuffer(1, samples.length, context.sampleRate);
      buffer.getChannelData(0).set(samples);
      buffers.set(key, buffer);
    }

    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(master);
    if (voices.size >= 4) {
      const oldest = voices.values().next().value;
      if (oldest) release(oldest, context);
    }
    const voice = { source, gain: gain.gain, start: Math.max(now, releaseEnd) };
    source.onended = () => {
      voices.delete(voice);
      source.disconnect();
      gain.disconnect();
    };
    source.start(voice.start);
    voices.add(voice);
    lastPlayed.set(name, now);
  }

  return {
    play(name: SoundName, surface = material) {
      if (
        disposed ||
        !enabled ||
        !level ||
        typeof AudioContext === "undefined" ||
        hidden()
      )
        return;
      // Unsupported or blocked audio must never interrupt a UI action.
      void trigger(name, surface).catch(() => {});
    },
    stop,
    setEnabled(value: boolean) {
      enabled = value;
      if (!enabled) stop();
    },
    setVolume(value: number) {
      level = clampVolume(value);
      if (!level) stop();
      output?.master.gain.setTargetAtTime(level, output.context.currentTime, 0.005);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      buffers.clear();
      if (output) {
        const { context } = output;
        output = undefined;
        context.onstatechange = null;
        if (typeof document !== "undefined") {
          document.removeEventListener("visibilitychange", onVisibilityChange);
        }
        void context.close().catch(() => {});
      }
    },
  };
}
