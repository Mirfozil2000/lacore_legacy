import { FC } from "react";

import { StepsDesktop } from "./Steps.desktop";
import { StepsMobile } from "./Steps.mobile";
import { StepsTablet } from "./Steps.tablet";

export const Steps: FC = () => (
  <>
    <StepsDesktop />
    <StepsTablet />
    <StepsMobile />
  </>
);
