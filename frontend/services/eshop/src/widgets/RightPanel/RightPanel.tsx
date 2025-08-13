"use client";

import { FC } from "react";

import { CartSteps } from "@/entities/cart";

import { SummaryBlock, AuthPanel, SkeletonBlock } from "./components";

export const RightPanel: FC<{
  nextStep: () => void;
  backToCart: () => void;
  activeStep: CartSteps;
  isAuth: boolean;
  isLoading: boolean;
  goToStep: (stepId: CartSteps) => void
}> = ({ nextStep, backToCart, activeStep, isAuth, isLoading, goToStep }) =>
  !isAuth ? (
    <AuthPanel />
  ) : isLoading ? (
    <SkeletonBlock />
  ) : (
    <SummaryBlock
      activeStep={activeStep}
      nextStep={nextStep}
      goToStep={goToStep}
      backToCart={backToCart}
    />
  );
