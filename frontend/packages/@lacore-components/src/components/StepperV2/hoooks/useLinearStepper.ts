"use client";

import { useCallback, useState } from "react";

import type { LinearStepperControll, StepperProps } from "../types";

export const useLinearStepper = <StepId extends string>({
  order,
  initialStepId,
}: StepperProps<StepId>): LinearStepperControll<StepId> => {
  const [activeStep, setStep] = useState(initialStepId || order[0]);

  const getIndexByStepId = useCallback(
    (step: StepId) => order.findIndex((el) => el === step),
    [order]
  );

  const stepExist = useCallback(
    (step: StepId) => {
      const isExist = getIndexByStepId(step);

      return isExist >= 0;
    },
    [getIndexByStepId]
  );

  const goToStep = useCallback(
    (nextStep: StepId) => {
      if (stepExist(nextStep)) {
        setStep(nextStep);
      }
    },
    [stepExist]
  );

  const next = useCallback(() => {
    const index = getIndexByStepId(activeStep);

    if (index === order.length - 1) {
      return null;
    }

    const nextStep = order[index + 1];

    setStep(nextStep);

    return nextStep;
  }, [activeStep, order, getIndexByStepId]);

  const prev = useCallback(() => {
    const index = getIndexByStepId(activeStep);

    if (index === 0) {
      return null;
    }

    const prevStep = order[index - 1];

    setStep(prevStep);

    return prevStep;
  }, [activeStep, order, getIndexByStepId]);

  return {
    goToStep,
    next,
    prev,
    activeStep,
  };
};
