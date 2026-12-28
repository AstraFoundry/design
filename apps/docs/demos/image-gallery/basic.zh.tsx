"use client";

import { ImageGallery } from "@astrafoundry/design/ui";

export default function FieldTrip() {
  return (
    <ImageGallery
      label="野外相册"
      previousLabel="上一张"
      nextLabel="下一张"
      closeLabel="关闭相册"
      images={[
        {
          src: "/backdrops/field/wide-1200.webp",
          alt: "草地上的野花",
        },
        {
          src: "/backdrops/ocean-reed/wide-1200.webp",
          alt: "海边的芦苇",
        },
        {
          src: "/backdrops/gladiolus/wide-1200.webp",
          alt: "粉红色剑兰",
        },
        {
          src: "/backdrops/telo/wide-1200.webp",
          alt: "阳光下的树冠",
        },
      ]}
    />
  );
}
