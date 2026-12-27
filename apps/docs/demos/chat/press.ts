import { decode } from "../agent/proof";

export type Artwork = string | File;

export interface Layout {
  art: Artwork;
  title: string;
  centered: boolean;
}

async function paint(art: Artwork, width: number, height: number) {
  const url = typeof art === "string" ? art : URL.createObjectURL(art);
  try {
    const image = await decode(url);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const pen = canvas.getContext("2d");
    if (!pen) throw new Error("Missing canvas context");
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const w = image.naturalWidth * scale;
    const h = image.naturalHeight * scale;
    pen.fillStyle = "#f8f5ee";
    pen.fillRect(0, 0, width, height);
    pen.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
    return pen;
  } finally {
    if (typeof art !== "string") URL.revokeObjectURL(url);
  }
}

export async function palette(art: Artwork) {
  const pen = await paint(art, 48, 27);
  const { data } = pen.getImageData(0, 0, 48, 27);
  const pixels = [];
  for (let i = 0; i < data.length; i += 4) {
    pixels.push([data[i], data[i + 1], data[i + 2]]);
  }
  const light = ([r, g, b]: number[]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  pixels.sort((a, b) => light(a) - light(b));
  function average(sample: number[][]) {
    const channels = [0, 1, 2].map((i) => {
      const sum = sample.reduce((sum, pixel) => sum + pixel[i], 0);
      return Math.round(sum / sample.length)
        .toString(16)
        .padStart(2, "0");
    });
    return "#" + channels.join("").toUpperCase();
  }
  return [average(pixels.slice(0, 100)), average(pixels.slice(-100))];
}

// Typeset the cover at export size, so preview and download share the same pixels.
export async function printCover({ art, title, centered }: Layout) {
  const pen = await paint(art, 1440, 810);
  const shade = pen.createLinearGradient(0, 0, 0, 810);
  shade.addColorStop(0, "rgba(16, 21, 24, .32)");
  shade.addColorStop(0.35, centered ? "rgba(16, 21, 24, .36)" : "transparent");
  shade.addColorStop(1, "rgba(7, 16, 21, .62)");
  pen.fillStyle = shade;
  pen.fillRect(0, 0, 1440, 810);
  pen.fillStyle = "#fffdf6";
  pen.textBaseline = "middle";
  pen.font = "500 23px system-ui";
  pen.letterSpacing = "5px";
  pen.fillText("FIELD NOTES", 76, 76);
  pen.textAlign = "right";
  pen.fillText("VOL. 01", 1364, 76);
  pen.textAlign = centered ? "center" : "left";
  const x = centered ? 720 : 72;
  const y = centered ? 405 : 635;
  const family = '"Noto Serif CJK SC", "Songti SC", Georgia, serif';
  pen.letterSpacing = centered ? "7px" : "1px";
  pen.font = `160px ${family}`;
  const size = Math.min(160, Math.floor((160 * 1280) / pen.measureText(title).width));
  pen.font = `${size}px ${family}`;
  pen.fillText(title, x, y, 1280);
  return new Promise<Blob>((resolve, reject) => {
    pen.canvas.toBlob((blob) => (blob ? resolve(blob) : reject()), "image/png");
  });
}
