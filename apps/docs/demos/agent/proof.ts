import { useEffect, useMemo, useState } from "react";
import meadow from "../../../../packages/web/assets/backdrops-ascii/source/wildflower-meadow.jpg";
import waves from "../../../../packages/web/assets/backdrops-ascii/source/ocean-reed.jpg";

export interface Cover {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export async function decode(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  if (!image.naturalWidth || !image.naturalHeight) throw new Error("Missing dimensions");
  return image;
}

export function samples(zh: boolean) {
  return [
    { ...meadow, alt: zh ? "野花草甸" : "Wildflower meadow" },
    { ...waves, alt: zh ? "海浪" : "Waves" },
  ];
}

export function useCovers(zh: boolean) {
  const examples = useMemo(() => samples(zh), [zh]);
  const [files, setFiles] = useState<File[]>();
  const [covers, setCovers] = useState<Cover[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!files || files.length !== 2) return;
    let current = true;
    const urls = files.map((file) => URL.createObjectURL(file));
    Promise.all(
      urls.map(async (src, i) => {
        const image = await decode(src);
        return {
          src,
          alt: files[i].name,
          width: image.naturalWidth,
          height: image.naturalHeight,
        };
      }),
    ).then(
      (pair) => {
        if (current) setCovers(pair);
      },
      () => {
        if (current) setFailed(true);
      },
    );
    return () => {
      current = false;
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  return {
    covers: files ? covers : examples,
    failed: failed || (files && files.length !== 2),
    choose(next?: File[]) {
      setCovers(undefined);
      setFailed(false);
      setFiles(next);
    },
  };
}

export function layout(covers: Cover[]) {
  const ratios = covers.map(({ width, height }) => width / height);
  // Give both originals a common height, without enlarging either one.
  const height = Math.max(
    1,
    Math.floor(
      Math.min(
        ...covers.map((cover) => cover.height),
        1080,
        1920 / (ratios[0] + ratios[1]),
      ),
    ),
  );
  const widths = ratios.map((ratio) => Math.max(1, Math.round(ratio * height)));
  return { width: widths[0] + widths[1], height, widths };
}

export async function exportProof(covers: Cover[]) {
  const { width, height, widths } = layout(covers);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d");
  if (!pen) throw new Error("Missing canvas context");
  const [first, second] = await Promise.all(covers.map(({ src }) => decode(src)));
  pen.drawImage(first, 0, 0, widths[0], height);
  pen.drawImage(second, widths[0], 0, widths[1], height);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject()), "image/png");
  });
}
