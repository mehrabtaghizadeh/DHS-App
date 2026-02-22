import { useState } from "react";

export function useFormStep(totalSteps: number) {
  const [step, setStep] = useState(1);

  const next = () => {
    if (step < totalSteps) setStep((s) => s + 1);
  };

  const prev = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  return {
    step,
    next,
    prev,
    isFirst: step === 1,
    isLast: step === totalSteps,
  };
}
