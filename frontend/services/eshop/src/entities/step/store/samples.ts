import { sample } from "effector";

import {
  createNotification,
  CreateNotificationProps,
} from "@/features/Notification/stores";

import { getStepsFx } from "./effect";
import { $steps, $stepsIsLoading, loadSteps } from "./store";

sample({
  clock: loadSteps,
  target: getStepsFx,
});

sample({
  clock: getStepsFx.pending,
  fn: () => true,
  target: $stepsIsLoading,
});

sample({
  clock: getStepsFx.doneData,
  fn: (res) => res,
  target: $steps,
});

sample({
  clock: getStepsFx.fail,
  fn: ({ error }) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: getStepsFx.finally,
  fn: () => false,
  target: $stepsIsLoading,
});
