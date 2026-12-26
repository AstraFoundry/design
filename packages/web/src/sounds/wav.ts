import { renderSound, type Material, type SoundName } from "./render.js";

/** Export the unscaled cue for asset pipelines, independent of playback preferences. */
export function encodeWav(name: SoundName, material: Material = "flat") {
  const rate = 48000;
  const pcm = renderSound(name, material, rate);
  const dataSize = pcm.length * 2;
  const bytes = new Uint8Array(44 + dataSize);
  const view = new DataView(bytes.buffer);
  const encoder = new TextEncoder();
  bytes.set(encoder.encode("RIFF"), 0);
  view.setUint32(4, 36 + dataSize, true);
  bytes.set(encoder.encode("WAVEfmt "), 8);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // Linear PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  bytes.set(encoder.encode("data"), 36);
  view.setUint32(40, dataSize, true);
  for (let i = 0; i < pcm.length; i++) {
    view.setInt16(44 + i * 2, Math.round(pcm[i] * 32767), true);
  }
  return bytes;
}
