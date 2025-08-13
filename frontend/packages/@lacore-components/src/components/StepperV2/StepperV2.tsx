import React, { PropsWithChildren, useMemo } from "react";

import { StepperControll } from "./types";

type StepProps<StepId> = {
    id: StepId;
}

export const Step = <StepId extends string>(props: PropsWithChildren<StepProps<StepId>>) => (
    <>
        { props.children }
    </>
);

type StepElement<StepId extends string> = React.ReactElement<StepProps<StepId>, typeof Step>;

type StepperProps<StepId extends string> = {
    children: StepElement<StepId>[];
    control: StepperControll<StepId>;
}

export const Stepper = <StepId extends string>({ children, control }: StepperProps<StepId>) => {
    const activeStep = useMemo(
        () => children.find((child) => child.props.id === control.activeStep) || null,
        [children, control.activeStep]
    );

    return activeStep;
};
