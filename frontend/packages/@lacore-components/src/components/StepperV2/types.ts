export interface StepperProps<StepId extends string> {
  order: StepId[];
  initialStepId?: StepId;
}

export interface LinearStepperControll<StepId extends string> {
  goToStep: (stepId: StepId) => void;
  next: () => StepId | null;
  prev: () => StepId | null;
  activeStep: StepId;
}

export interface CircleStepperControll<StepId extends string> {
  next: () => StepId;
  prev: () => StepId;
  activeStep: StepId;
}

export type StepperControll<StepId extends string> =
  LinearStepperControll<StepId> | CircleStepperControll<StepId>;
