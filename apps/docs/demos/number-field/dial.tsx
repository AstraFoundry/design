"use client";

import { useState } from "react";
import { Dial, NumberField } from "@astrafoundry/design/ui";

export default function DialDemo() {
  const [temperature, setTemperature] = useState(48);
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Dial
        label="Target temperature"
        min={30}
        max={65}
        value={temperature}
        format={(value) => `${value}°C`}
        onValueChange={setTemperature}
      />
      <NumberField
        aria-label="Temperature (°C)"
        min={30}
        max={65}
        value={temperature}
        incrementLabel="Increase temperature"
        decrementLabel="Decrease temperature"
        onValueChange={(value) => {
          if (value !== null) setTemperature(value);
        }}
      />
    </div>
  );
}
