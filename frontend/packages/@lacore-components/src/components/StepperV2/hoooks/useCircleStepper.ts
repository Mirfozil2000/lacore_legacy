"use client";

import { useCallback, useState } from "react";

import type { CircleStepperControll, StepperProps } from "../types";

export const useCircleStepper = <StepId extends string>({
  order,
  initialStepId,
}: StepperProps<StepId>): CircleStepperControll<StepId> => {
  const [activeStep, setStep] = useState(initialStepId || order[0]);

  const getIndexByStepId = useCallback(
    (step: StepId) => order.findIndex((el) => el === step),
    [order]
  );

  const next = useCallback(() => {
    const index = getIndexByStepId(activeStep);

    if (index === order.length - 1) {
      const nextStep = order[0];
      setStep(nextStep);
      return nextStep;
    }

    const nextStep = order[index + 1];

    setStep(nextStep);

    return nextStep;
  }, [activeStep, order, getIndexByStepId]);

  const prev = useCallback(() => {
    const index = getIndexByStepId(activeStep);

    if (index === 0) {
      const prevStep = order[order.length - 1];
      setStep(prevStep);
      return prevStep;
    }

    const prevStep = order[index - 1];

    setStep(prevStep);

    return prevStep;
  }, [activeStep, order, getIndexByStepId]);

  return { next, prev, activeStep };
};
