"use client";

import { useState } from "react";
import { Stepper } from "@astrafoundry/design/ui";

export default function StepperDemo() {
  const [step, setStep] = useState("review");
  return (
    <Stepper
      label="Publish"
      value={step}
      onValueChange={setStep}
      items={[
        { id: "draft", label: "Draft" },
        { id: "review", label: "Review" },
        { id: "publish", label: "Publish" },
      ]}
    />
  );
}
