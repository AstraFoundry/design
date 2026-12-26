import { renderSound, type Material, type SoundName } from "./render.js";

export * from "./render.js";

export interface SoundPlayerOptions {
  enabled?: boolean;
  volume?: number;
  material?: Material;
}

function clampVolume(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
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
  const buffers = new Map<string, AudioBuffer>();
  const voices = new Set<AudioBufferSourceNode>();
  const lastPlayed = new Map<SoundName, number>();

  function silence() {
    request++;
    for (const voice of voices) voice.stop();
    voices.clear();
    lastPlayed.clear();
  }

  async function trigger(name: SoundName, surface: Material) {
    if (!output) {
      const context = new AudioContext({ latencyHint: "interactive" });
      const master = context.createGain();
      master.gain.value = level;
      master.connect(context.destination);
      output = { context, master };
    }
    const { context, master } = output;
    const id = ++request;
    if (context.state !== "running") {
      // Unlock inside the gesture. Never replay a queue of obsolete interactions.
      const started = performance.now();
      await context.resume();
      if (id !== request || performance.now() - started > 150) return;
    }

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

    if (voices.size >= 4) {
      const oldest = voices.values().next().value;
      if (oldest) {
        oldest.stop();
        voices.delete(oldest);
      }
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(master);
    source.onended = () => voices.delete(source);
    source.start();
    voices.add(source);
    lastPlayed.set(name, now);
  }

  return {
    play(name: SoundName, surface = material) {
      if (disposed || !enabled || !level || typeof AudioContext === "undefined") return;
      // Unsupported or blocked audio must never interrupt a UI action.
      void trigger(name, surface).catch(() => {});
    },
    setEnabled(value: boolean) {
      enabled = value;
      if (!enabled) silence();
    },
    setVolume(value: number) {
      level = clampVolume(value);
      if (!level) silence();
      output?.master.gain.setTargetAtTime(level, output.context.currentTime, 0.005);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      silence();
      buffers.clear();
      if (output) {
        void output.context.close().catch(() => {});
        output = undefined;
      }
    },
  };
}
