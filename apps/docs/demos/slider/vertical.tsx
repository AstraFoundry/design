"use client";

import { Slider } from "@astrafoundry/design/ui";
import { Sun } from "@astrafoundry/icons/sun";
import { Volume2 } from "@astrafoundry/icons/volume-2";

export default function SliderVertical() {
  return (
    <div className="flex items-center gap-4">
      <Slider orientation="vertical" aria-label="Balance" defaultValue={35} />
      <Slider
        orientation="vertical"
        aria-label="Volume"
        defaultValue={48}
        icon={<Volume2 />}
      />
      <Slider
        orientation="vertical"
        aria-label="Brightness"
        defaultValue={72}
        icon={<Sun />}
      />
    </div>
  );
}
