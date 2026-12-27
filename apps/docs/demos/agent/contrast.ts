import { decode } from "./proof";

function linear(channel: number) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Estimate the lowest contrast against white in the upper-left title area. */
export async function measure(src: string, ink: string) {
  const image = await decode(src);
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 36;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) throw new Error("Missing canvas context");
  pen.drawImage(image, 0, 0, 64, 36);
  function ratio() {
    const { data } = pen!.getImageData(0, 0, 32, 12);
    let brightest = 0;
    for (let i = 0; i < data.length; i += 4) {
      const luminance =
        0.2126 * linear(data[i]) +
        0.7152 * linear(data[i + 1]) +
        0.0722 * linear(data[i + 2]);
      brightest = Math.max(brightest, luminance);
    }
    return 1.05 / (brightest + 0.05);
  }
  const plain = ratio();
  pen.fillStyle = ink;
  pen.globalAlpha = 0.55;
  pen.fillRect(0, 0, 32, 12);
  return { plain, shaded: ratio() };
}
