import { FC, useCallback, useMemo } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";

import {
  $isDataLoading as $isAntiRobotLoading,
  $wasError as $wasErrorOnCaptcha,
} from "@/features/AntiRobot";

import { RegistrationStepper } from "../../const";
import {
  $isFormLoading,
  $isRegistrationFormValid,
  changeActiveRegistrationFormStep,
  changeFormStep,
  validateRegistrationForm,
} from "../../store";
import { NextPrevFn } from "../../types";

type StepperControlsProps = {
  prev: NextPrevFn;
  isFirstStep: boolean;
  activeStep: RegistrationStepper;
};

export const StepperControls: FC<StepperControlsProps> = ({
  prev,
  isFirstStep,
  activeStep,
}) => {
  const [isFormValid, isLoading, wasErrorOnCaptcha, isAntiRobotLoading] =
    useUnit([
      $isRegistrationFormValid,
      $isFormLoading,
      $wasErrorOnCaptcha,
      $isAntiRobotLoading,
      $isAntiRobotLoading,
    ]);

  const onPrev = useCallback(() => {
    changeActiveRegistrationFormStep(prev());
  }, [prev]);

  const onNext = useCallback(() => {
    validateRegistrationForm();

    setTimeout(() => isFormValid && changeFormStep({ step: activeStep }), 30);
  }, [isFormValid, activeStep]);

  const isButtonDisabled = useMemo(() => isLoading || isAntiRobotLoading, [isLoading, isAntiRobotLoading]);

  const isReadyForRegistration = useMemo(
    () =>
      !isAntiRobotLoading &&
      !wasErrorOnCaptcha &&
      activeStep === RegistrationStepper.ANTI_ROBOT_STEP,
    [isAntiRobotLoading, wasErrorOnCaptcha, activeStep]
  );

  return (
    <div className="flex justify-between items-center">
      {isFirstStep ? (
        <div />
      ) : (
        <Button
          disabled={isButtonDisabled}
          variant="outline"
          type="button"
          onClick={onPrev}
        >
          Назад
        </Button>
      )}

      <Button
        disabled={isButtonDisabled}
        variant="default"
        type="submit"
        onClick={onNext}
      >
        {isReadyForRegistration ? "Зарегистрироваться" : "Далее"}
      </Button>
    </div>
  );
};
