import { StepEntity } from "../step/step.entity";
import { StepEntityResponse } from "../step/step.types";
import { UsersPersonalPointsEntity } from "../users-personal-points/users-personal-points.entity";
import { UsresPersonalPointsResponse } from "../users-personal-points/users-personal-points.types";

export interface StepProgressEntityProps {
  id?: number;
  userId: number;
  currentStepId: number;
  nextStepId: number;
  userActivityId: number;
  usersPersonalPoints?: UsersPersonalPointsEntity;
  currentStep?: StepEntity | undefined;
  nextStep?: StepEntity | undefined;
  yearMonth: number;
  isStepDone?: boolean;
  isInProgram?: boolean;
  isStepBought?: boolean;
}

export interface StepProgressEntityResponse {
  id?: number;
  hasLeaves?: boolean;
  leavesPointsSumThisMonth?: number;
  leavesGoal?: number;
  currentStepId?: number;
  nextStepId?: number;
  currentStep?: StepEntityResponse;
  nextStep?: StepEntityResponse;
  usersActivityThisMonth?: UsresPersonalPointsResponse;
  yearMonth?: number;
  isStepDone?: boolean;
  isInProgram: boolean;
  isStepBought?: boolean;
}
