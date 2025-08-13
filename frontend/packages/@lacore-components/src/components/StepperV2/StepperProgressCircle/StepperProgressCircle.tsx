import React, { PropsWithChildren } from "react";

import { cn } from "../../../utils";

const stylesBySize = {
  active: "text-[14px] leading-[14px] font-bold border-primary",
  notActive:
    "text-[8px] leading-[8px] font-semibold scale-50 bg-secondary border-primary",
};

const Circle: React.FC<PropsWithChildren<{ isActive: boolean }>> = ({
  children,
  isActive,
}) => (
  <div className={cn("flex items-center")}>
    <div
      className={cn(
        "border-2 rounded-[100px] w-[34px] h-[34px] flex justify-center items-center text-center transition-scale duration-300",
        stylesBySize[isActive ? "active" : "notActive"]
      )}
    >
      {children}
    </div>
  </div>
);

type StepperProgressCircleProps<StepId extends string> = {
  activeStep: StepId;
  order: StepId[];
  className?: string;
};

export const StepperProgressCircle = <StepId extends string>({
  order,
  activeStep,
  className,
}: StepperProgressCircleProps<StepId>) => (
  <div className={cn("flex justify-center", className)}>
    {order.map((stepId, index) => (
      <Circle key={stepId} isActive={stepId === activeStep}>
        {stepId === activeStep && index + 1}
      </Circle>
    ))}
  </div>
);
