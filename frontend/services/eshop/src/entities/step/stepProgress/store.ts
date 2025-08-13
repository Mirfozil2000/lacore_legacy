import { createEvent, createStore } from "effector";

import { Step } from "../types";

export type StepProgress = {
  currentStep?: Step;
  currentStepId?: number;
  id?: number;
  isInProgram: boolean;
  isStepBought?: boolean;
  isStepDone?: boolean;
  nextStepId?: number;
  yearMonth?: number;
  usersActivityThisMonth?: {
    createdAt: Date;
    id: number;
    personalPoints: number;
    regionId: number;
    regionSlug: string;
    userId: number;
    yearMonth: number;
  };
  hasLeaves?: boolean;
  leavesPointsSumThisMonth?: number;
  leavesGoal?: number;
};

export const $stepProgress = createStore<StepProgress | null>(null);
export const setStepProgress = createEvent<StepProgress>();

$stepProgress.on(
  setStepProgress,
  (_, newStepProgressValue) => newStepProgressValue
);
