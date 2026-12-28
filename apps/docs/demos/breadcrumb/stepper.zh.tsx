"use client";

import { useState } from "react";
import { Stepper } from "@astrafoundry/design/ui";

export default function StepperDemo() {
  const [step, setStep] = useState("review");
  return (
    <Stepper
      label="发布"
      value={step}
      onValueChange={setStep}
      items={[
        { id: "draft", label: "草稿" },
        { id: "review", label: "审核" },
        { id: "publish", label: "发布" },
      ]}
    />
  );
}
