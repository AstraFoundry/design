"use client";

import { useState } from "react";
import { Dial, NumberField } from "@astrafoundry/design/ui";

export default function DialDemo() {
  const [temperature, setTemperature] = useState(48);
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Dial
        label="目标温度"
        min={30}
        max={65}
        value={temperature}
        format={(value) => `${value}°C`}
        onValueChange={setTemperature}
      />
      <NumberField
        aria-label="温度（摄氏度）"
        min={30}
        max={65}
        value={temperature}
        incrementLabel="升高温度"
        decrementLabel="降低温度"
        onValueChange={(value) => {
          if (value !== null) setTemperature(value);
        }}
      />
    </div>
  );
}
