import React from "react";

import { cn } from "@/shared/utils";

interface StepCircleProps {
  index: number;
  totalSteps: number;
  isActive: boolean;
  title: string;
}

const stylesBySize = {
  active: "bg-white h-[80px] w-[80px] ",
  notActive: "bg-seconday h-[60px] w-[60px] m-[10px]",
};

const StepCircle: React.FC<StepCircleProps> = ({
  index,
  // totalSteps,
  isActive,
  title,
}) => (
  <React.Fragment>
    <div
      className={cn(
        "flex flex-col justify-center items-center",
        isActive ? "w-[80px]" : "w-[60px]"
      )}
    >
      <div className="flex items-center">
        <div
          className={cn(
            "flex items-center justify-center rounded-full border border-primary font-semibold text-[20px]",
            stylesBySize[isActive ? "active" : "notActive"]
          )}
        >
          {index + 1}
        </div>
      </div>

      <div className="text-[20px] font-semibold"> {title}</div>
    </div>
  </React.Fragment>
);

interface StepperProps {
  steps: string[];
  activeStep: string;
  title: string[];
}

export const CartStepCircle: React.FC<StepperProps> = ({
  steps,
  activeStep,
  title,
}) => (
  <div className="flex items-center justify-center gap-[12px] h-[120px]">
    {steps.map((step, index) => (
      <div key={index} className="flex gap-[12px]">
        <StepCircle
          key={index}
          index={index}
          totalSteps={steps.length}
          isActive={step === activeStep}
          title={title[index]}
        />
        {index < steps.length - 1 ? (
          <div className="flex items-center pb-[30px]">
            <div className="w-[112px] h-[2px] bg-[#736B68] " />
          </div>
        ) : (
          ""
        )}
      </div>
    ))}
  </div>
);
