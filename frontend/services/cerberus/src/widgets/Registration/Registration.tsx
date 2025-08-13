"use client";

import { FC, FormEvent, useCallback, useEffect, useMemo } from "react";

import {
  useLinearStepper,
  Stepper,
  Step,
  StepperProgressCircle,
} from "@lacore/components";
// eslint-disable-next-line import/order
import { useUnit } from "effector-react";

import { useSearchParams } from "next/navigation";

import { LINKS } from "@/entities/routing";
import { $isAuth } from "@/entities/user/store";
import { Spinner } from "@/shared/components";

import { AgeGenderStep } from "./components/AgeGenderStep";
import { AntiRobotStep } from "./components/AntiRobotStep";
import { EmailStep } from "./components/EmailStep";
import { NameSurnameStep } from "./components/NameSurnameStep";
import { PasswordStep } from "./components/PasswordStep";
import { PhoneStep } from "./components/PhoneStep";
import { PhoneVerifyStep } from "./components/PhoneVerifyStep";
import { SponsorStep } from "./components/SponsorStep";
import { StepperControls } from "./components/StepperControls";
import { ORDER, RegistrationStepper } from "./const";
import {
  $isFormSubmittedStart,
  $isRegistrationFormValid,
  setStepperControls,
  submitForm,
} from "./store";

export const Registration: FC = () => {
  const searchParams = useSearchParams();
  const controls = useLinearStepper({
    initialStepId: ORDER[0],
    order: ORDER,
  });

  const isFirstStep = useMemo(
    () => controls.activeStep === ORDER[0],
    [controls]
  );
  const isFinalStep = useMemo(
    () => controls.activeStep === ORDER[ORDER.length - 1],
    [controls]
  );
  const [isFormSubmitted, isFormValid, authorizationCompleted] = useUnit([
    $isFormSubmittedStart,
    $isRegistrationFormValid,
    $isAuth,
  ]);

  useEffect(() => {
    setStepperControls({
      next: controls.next,
      prev: controls.prev,
    });
  }, [controls]);

  useEffect(() => {
    if (authorizationCompleted) {
      const url = new URL(LINKS.HOME, window.location.origin);
      if (searchParams.has("retpath")) {
        url.searchParams.set("retpath", searchParams.get("retpath") || "");
      }
      window.location.href = url.toString();
    }
  }, [authorizationCompleted, searchParams]);

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (isFinalStep && isFormValid) {
        submitForm();
      }
    },
    [isFinalStep, isFormValid]
  );

  return (
    <>
      {isFormSubmitted && <Spinner global />}
      <StepperProgressCircle
        activeStep={controls.activeStep}
        order={ORDER}
        className={"mb-2"}
      />
      <form
        onSubmit={onSubmit}
        className="flex flex-col justify-between flex-1"
      >
        <Stepper control={controls}>
          <Step id={RegistrationStepper.NAME_STEP}>
            <NameSurnameStep />
          </Step>
          <Step id={RegistrationStepper.AGE_STEP}>
            <AgeGenderStep />
          </Step>
          <Step id={RegistrationStepper.EMAIL_STEP}>
            <EmailStep />
          </Step>
          <Step id={RegistrationStepper.PASSWORD_STEP}>
            <PasswordStep />
          </Step>
          <Step id={RegistrationStepper.PHONE_STEP}>
            <PhoneStep />
          </Step>
          <Step id={RegistrationStepper.VERIFY_PHONE_STEP}>
            <PhoneVerifyStep />
          </Step>
          <Step id={RegistrationStepper.SPONSOR_STEP}>
            <SponsorStep />
          </Step>
          <Step id={RegistrationStepper.ANTI_ROBOT_STEP}>
            <AntiRobotStep />
          </Step>
        </Stepper>
        <StepperControls
          prev={controls.prev}
          isFirstStep={isFirstStep}
          activeStep={controls.activeStep}
        />
      </form>
    </>
  );
};
