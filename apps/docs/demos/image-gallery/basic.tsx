"use client";

import { ImageGallery } from "@astrafoundry/design/ui";

export default function FieldTrip() {
  return (
    <ImageGallery
      label="Field trip"
      previousLabel="Previous image"
      nextLabel="Next image"
      closeLabel="Close gallery"
      images={[
        {
          src: "/backdrops/field/wide-1200.webp",
          alt: "Wildflowers in the meadow",
        },
        {
          src: "/backdrops/ocean-reed/wide-1200.webp",
          alt: "Reeds beside the ocean",
        },
        {
          src: "/backdrops/gladiolus/wide-1200.webp",
          alt: "Pink gladiolus flowers",
        },
        {
          src: "/backdrops/telo/wide-1200.webp",
          alt: "Sunlit tree canopy",
        },
      ]}
    />
  );
}
