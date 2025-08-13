import { FC } from "react";

import { Steps } from "./components/Steps/Steps";

export const StepsBlock: FC = () => (
  <>
    <h2 className="text-xl sPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold">
      Стартовая программа для новичков
    </h2>

    <Steps />
  </>
);
