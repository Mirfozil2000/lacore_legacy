import { createEvent, createStore } from "effector";

import { NextPrevFn } from "../types";

export const getStepperControls = () => {
  const $stepperControls = createStore<{
    next?: NextPrevFn;
    prev?: NextPrevFn;
  }>({});
  const setStepperControls = createEvent<{
    next: NextPrevFn;
    prev: NextPrevFn;
  }>();

  $stepperControls.on(setStepperControls, (_, params) => params);

  return {
    $stepperControls,
    setStepperControls,
  };
};
